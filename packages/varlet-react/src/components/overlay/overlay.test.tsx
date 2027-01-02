import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { VarletProvider } from '../../provider'
import { Overlay } from './index'

describe('Overlay', () => {
  afterEach(() => {
    document.body.style.overflow = ''
  })

  it('renders via portal into document.body only when open', () => {
    const { container, rerender } = render(
      <Overlay open={false}>
        <div>Hidden</div>
      </Overlay>,
    )

    expect(container.firstChild).toBeNull()
    expect(screen.queryByText('Hidden')).not.toBeInTheDocument()

    rerender(
      <Overlay open zIndex={1500} data-testid="backdrop">
        <div>Visible</div>
      </Overlay>,
    )

    const backdrop = screen.getByTestId('backdrop')
    expect(backdrop.parentElement).toBe(document.body)
    expect(backdrop).toHaveAttribute('data-open', '')
    expect(backdrop).toHaveClass('bg-scrim')
    expect(backdrop).toHaveStyle({ zIndex: '1500' })
    expect(screen.getByText('Visible')).toBeInTheDocument()
  })

  it('closes on backdrop click, plays exit transition, and stops propagation for children', () => {
    vi.useFakeTimers()
    const onOpenChange = vi.fn()
    render(
      <Overlay defaultOpen onOpenChange={onOpenChange} data-testid="backdrop">
        <button type="button">Inner action</button>
      </Overlay>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Inner action' }))
    expect(onOpenChange).not.toHaveBeenCalled()
    expect(screen.getByTestId('backdrop')).toBeInTheDocument()

    fireEvent.click(screen.getByTestId('backdrop'))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(screen.getByTestId('backdrop')).toHaveAttribute('data-ending-style', '')

    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(screen.queryByTestId('backdrop')).not.toBeInTheDocument()
    vi.useRealTimers()
  })

  it('respects closeOnClick={false}', () => {
    const onOpenChange = vi.fn()
    render(
      <Overlay open closeOnClick={false} onOpenChange={onOpenChange} data-testid="backdrop">
        <div>Content</div>
      </Overlay>,
    )

    fireEvent.click(screen.getByTestId('backdrop'))
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  it('locks and restores document.body scroll cleanly including concurrent overlays', () => {
    document.body.style.overflow = 'auto'

    const { unmount: unmountFirst } = render(<Overlay open lockScroll />)
    expect(document.body.style.overflow).toBe('hidden')

    const { unmount: unmountSecond } = render(<Overlay open lockScroll />)
    expect(document.body.style.overflow).toBe('hidden')

    unmountFirst()
    expect(document.body.style.overflow).toBe('hidden')

    unmountSecond()
    expect(document.body.style.overflow).toBe('auto')
  })

  it('does not lock scroll when lockScroll is false and forwards ref', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Overlay open lockScroll={false} ref={ref} />)

    expect(document.body.style.overflow).toBe('')
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })

  it('handles Escape key via closeOnKeyEscape and onKeyEscape', () => {
    const onOpenChange = vi.fn()
    const onKeyEscape = vi.fn()
    const { rerender } = render(
      <Overlay open onOpenChange={onOpenChange} onKeyEscape={onKeyEscape} data-testid="backdrop" />,
    )

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onKeyEscape).toHaveBeenCalledTimes(1)
    expect(onOpenChange).toHaveBeenCalledWith(false)

    onOpenChange.mockClear()
    onKeyEscape.mockClear()

    rerender(
      <Overlay
        open
        closeOnKeyEscape={false}
        onOpenChange={onOpenChange}
        onKeyEscape={onKeyEscape}
        data-testid="backdrop"
      />,
    )
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onKeyEscape).toHaveBeenCalledTimes(1)
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  it('portals inside VarletProvider theme wrapper when mounted inside a provider', () => {
    render(
      <VarletProvider theme="dark">
        <Overlay open data-testid="themed-backdrop">
          <div>Themed content</div>
        </Overlay>
      </VarletProvider>,
    )

    const backdrop = screen.getByTestId('themed-backdrop')
    expect(backdrop.closest('[data-theme]')).toHaveAttribute('data-theme', 'dark')
  })
})
