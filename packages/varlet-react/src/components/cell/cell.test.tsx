import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Cell } from './index'

describe('Cell', () => {
  it('renders title, description, icon, extra, and children', () => {
    render(
      <Cell
        title="Notifications"
        description="Manage push preferences"
        icon={<span data-testid="cell-icon">bell</span>}
        extra={<span data-testid="cell-extra">On</span>}
      >
        <span data-testid="cell-child">Details</span>
      </Cell>,
    )

    expect(screen.getByText('Notifications')).toBeInTheDocument()
    expect(screen.getByText('Manage push preferences')).toBeInTheDocument()
    expect(screen.getByTestId('cell-icon')).toBeInTheDocument()
    expect(screen.getByTestId('cell-extra')).toBeInTheDocument()
    expect(screen.getByTestId('cell-child')).toBeInTheDocument()
  })

  it('supports border and borderOffset props', () => {
    const { container } = render(<Cell title="Row" border borderOffset={24} />)
    const el = container.firstElementChild as HTMLDivElement

    expect(el).toHaveAttribute('data-border', '')
    expect(el.style.getPropertyValue('--var-cell-border-offset')).toBe('24px')
  })

  it('supports clickable and handles onClick', () => {
    const onClick = vi.fn()
    const { container } = render(<Cell title="Clickable" clickable onClick={onClick} />)
    const el = container.firstElementChild as HTMLDivElement

    expect(el).toHaveAttribute('data-clickable', '')
    expect(el).toHaveClass('cursor-pointer')
    fireEvent.click(el)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('blocks onClick and applies disabled styles when disabled', () => {
    const onClick = vi.fn()
    const { container } = render(
      <Cell title="Disabled" clickable disabled ripple onClick={onClick} />,
    )
    const el = container.firstElementChild as HTMLDivElement

    expect(el).toHaveAttribute('data-disabled', '')
    expect(el).toHaveAttribute('aria-disabled', 'true')
    expect(el).not.toHaveAttribute('data-clickable')
    expect(el).toHaveClass('pointer-events-none', 'opacity-60')

    fireEvent.click(el)
    expect(onClick).not.toHaveBeenCalled()

    fireEvent.pointerDown(el, { button: 0, pointerType: 'mouse' })
    expect(el.querySelector('.var-ripple-wave')).not.toBeInTheDocument()
  })

  it('attaches ripple wave on pointerdown when ripple is enabled', () => {
    const { container } = render(<Cell title="Ripple" ripple />)
    const el = container.firstElementChild as HTMLDivElement

    fireEvent.pointerDown(el, { button: 0, pointerType: 'mouse', clientX: 10, clientY: 10 })
    expect(el.querySelector('.var-ripple-wave')).toBeInTheDocument()
  })

  it('supports slot classNames and merges root className', () => {
    const { container } = render(
      <Cell
        title="Styled"
        description="Sub"
        icon={<span>I</span>}
        extra={<span>E</span>}
        className="px-6"
        classNames={{
          root: 'custom-root',
          icon: 'custom-icon',
          content: 'custom-content',
          title: 'custom-title',
          description: 'custom-desc',
          extra: 'custom-extra',
        }}
      />,
    )
    const el = container.firstElementChild as HTMLDivElement

    expect(el).toHaveClass('custom-root', 'px-6')
    expect(el).not.toHaveClass('px-3')
    expect(el.querySelector('.custom-icon')).toBeInTheDocument()
    expect(el.querySelector('.custom-content')).toBeInTheDocument()
    expect(el.querySelector('.custom-title')).toBeInTheDocument()
    expect(el.querySelector('.custom-desc')).toBeInTheDocument()
    expect(el.querySelector('.custom-extra')).toBeInTheDocument()
  })

  it('supports React 19 native ref prop', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Cell ref={ref} title="Ref" />)

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
