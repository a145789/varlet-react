import { act, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { LoadingBar, LoadingBarHost, loadingBar } from './index'

afterEach(() => {
  act(() => {
    loadingBar.resetConfig()
    loadingBar.clear()
  })
  vi.useRealTimers()
})

describe('LoadingBar', () => {
  it('renders declarative progress bar with scaleX transform and aria attributes', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <LoadingBar
        ref={ref}
        progress={60}
        status="loading"
        color="#10afef"
        height={5}
        top="54px"
        className="custom-loading-bar"
      />,
    )

    const root = screen.getByRole('progressbar')
    expect(ref.current).toBe(root)
    expect(root).toHaveClass('custom-loading-bar')
    expect(root).toHaveClass('h-0.75')
    expect(root).toHaveAttribute('aria-valuenow', '60')
    expect(root).toHaveAttribute('data-status', 'loading')
    expect(root).toHaveStyle({ height: '5px', top: '54px' })

    const inner = screen.getByTestId('var-loading-bar-inner')
    expect(inner).toHaveClass('bg-primary')
    expect(inner).toHaveStyle({ transform: 'scaleX(0.6)', backgroundColor: '#10afef' })
  })

  it('supports error color when status is error', () => {
    render(<LoadingBar progress={100} status="error" errorColor="#ff8800" />)

    const root = screen.getByRole('progressbar')
    expect(root).toHaveAttribute('data-status', 'error')
    const inner = screen.getByTestId('var-loading-bar-inner')
    expect(inner).toHaveClass('bg-danger')
    expect(inner).toHaveStyle({ backgroundColor: '#ff8800' })
  })

  it('supports imperative start, finish, error, and setConfig with LoadingBarHost', () => {
    vi.useFakeTimers()
    render(<LoadingBarHost />)

    act(() => {
      loadingBar.setConfig({ color: '#009688', errorColor: '#e53935', height: 4 })
      loadingBar.start()
    })

    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('data-status', 'loading')
    expect(bar).toHaveStyle({ height: '4px' })
    expect(screen.getByTestId('var-loading-bar-inner')).toHaveStyle({
      backgroundColor: '#009688',
    })

    act(() => {
      vi.advanceTimersByTime(600)
    })
    expect(Number(bar.getAttribute('aria-valuenow'))).toBeGreaterThan(12)

    act(() => {
      loadingBar.error()
    })
    expect(bar).toHaveAttribute('data-status', 'error')
    expect(bar).toHaveAttribute('aria-valuenow', '100')
    expect(screen.getByTestId('var-loading-bar-inner')).toHaveStyle({
      backgroundColor: '#e53935',
    })

    act(() => {
      vi.advanceTimersByTime(600)
    })
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })

  it('auto-mounts a fallback host when no LoadingBarHost is rendered', () => {
    vi.useFakeTimers()
    act(() => {
      loadingBar.start()
    })

    expect(screen.getByRole('progressbar')).toBeInTheDocument()

    act(() => {
      loadingBar.finish()
      vi.advanceTimersByTime(900)
    })

    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })

  it('applies opacity and transitionDuration styles', () => {
    render(
      <LoadingBar
        status="loading"
        progress={40}
        opacity={0.5}
        transitionDuration={500}
        data-testid="lb-rest"
        id="custom-lb"
      />,
    )
    const bar = screen.getByTestId('lb-rest')
    expect(bar).toHaveAttribute('id', 'custom-lb')
    expect(bar.style.opacity).toBe('0.5')
    expect(bar.style.transitionDuration).toBe('500ms')
  })

  it('honors finishDelay, opacity, transitionDuration and setDefaultOptions/resetDefaultOptions', () => {
    vi.useFakeTimers()
    render(<LoadingBarHost />)

    act(() => {
      loadingBar.setDefaultOptions({
        finishDelay: 400,
        opacity: 0.7,
        transitionDuration: 350,
      })
      loadingBar.start()
    })

    const bar = screen.getByRole('progressbar')
    expect(bar.style.opacity).toBe('0.7')
    expect(bar.style.transitionDuration).toBe('350ms')

    act(() => {
      loadingBar.finish()
      vi.advanceTimersByTime(399)
    })
    expect(bar).toHaveAttribute('data-status', 'loading')

    act(() => {
      vi.advanceTimersByTime(1)
    })
    expect(bar).toHaveAttribute('data-status', 'success')
    expect(bar).toHaveAttribute('aria-valuenow', '100')

    act(() => {
      vi.advanceTimersByTime(600)
      loadingBar.resetDefaultOptions()
      loadingBar.start()
    })
    const resetBar = screen.getByRole('progressbar')
    expect(resetBar.style.opacity).toBe('1')
    expect(resetBar.style.transitionDuration).toBe('')
  })

  it('sets opacity to 0 when visible is false even if opacity prop is set', () => {
    render(<LoadingBar visible={false} opacity={0.8} data-testid="hidden-lb" />)
    expect(screen.getByTestId('hidden-lb').style.opacity).toBe('0')
  })
})
