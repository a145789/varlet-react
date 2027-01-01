import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { PullRefresh } from './index'

describe('PullRefresh', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('transitions through pulling -> loosing -> loading on pull past threshold', () => {
    const onRefresh = vi.fn()

    const { container } = render(
      <PullRefresh headHeight={50} pullDistance={50} onRefresh={onRefresh}>
        <div>Feed items</div>
      </PullRefresh>,
    )

    const root = container.firstChild as HTMLDivElement
    expect(root).toHaveAttribute('data-status', 'idle')

    fireEvent.pointerDown(root, { pointerId: 1, clientY: 0, button: 0 })
    fireEvent.pointerMove(root, { pointerId: 1, clientY: 40 })
    expect(root).toHaveAttribute('data-status', 'pulling')
    expect(screen.getByText('Pull down to refresh')).toBeInTheDocument()

    fireEvent.pointerMove(root, { pointerId: 1, clientY: 160 })
    expect(root).toHaveAttribute('data-status', 'loosing')
    expect(screen.getByText('Release to refresh')).toBeInTheDocument()

    fireEvent.pointerUp(root, { pointerId: 1, clientY: 160 })
    expect(onRefresh).toHaveBeenCalledTimes(1)
    expect(root).toHaveAttribute('data-status', 'loading')
    expect(screen.getByText('Refreshing...')).toBeInTheDocument()
    expect(root.querySelector('.animate-var-loading-circle')).toBeInTheDocument()
    expect(root.querySelector('.animate-var-loading-circular')).toBeInTheDocument()
    expect(root.querySelector('.animate-spin')).not.toBeInTheDocument()
  })

  it('shows successText briefly when refreshing switches from true to false', () => {
    vi.useFakeTimers()

    const { container, rerender } = render(
      <PullRefresh refreshing successDuration={400} loadingText="Loading..." successText="Done!">
        <div>Items</div>
      </PullRefresh>,
    )

    const root = container.firstChild as HTMLDivElement
    expect(root).toHaveAttribute('data-status', 'loading')
    expect(screen.getByText('Loading...')).toBeInTheDocument()

    rerender(
      <PullRefresh
        refreshing={false}
        successDuration={400}
        loadingText="Loading..."
        successText="Done!"
      >
        <div>Items</div>
      </PullRefresh>,
    )

    expect(root).toHaveAttribute('data-status', 'success')
    expect(screen.getByText('Done!')).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(400)
    })

    expect(root).toHaveAttribute('data-status', 'idle')
  })

  it('ignores gestures when disabled', () => {
    const onRefresh = vi.fn()
    const { container } = render(
      <PullRefresh disabled onRefresh={onRefresh}>
        <div>Items</div>
      </PullRefresh>,
    )

    const root = container.firstChild as HTMLDivElement
    fireEvent.pointerDown(root, { pointerId: 1, clientY: 0, button: 0 })
    fireEvent.pointerMove(root, { pointerId: 1, clientY: 200 })
    fireEvent.pointerUp(root, { pointerId: 1, clientY: 200 })

    expect(onRefresh).not.toHaveBeenCalled()
    expect(root).toHaveAttribute('data-status', 'idle')
  })

  it('respects custom target selector, element, and getter scrollTop', () => {
    const scroller = document.createElement('div')
    scroller.id = 'custom-scroller'
    Object.defineProperty(scroller, 'scrollTop', { value: 50, configurable: true, writable: true })
    document.body.appendChild(scroller)

    try {
      const { container, rerender } = render(
        <PullRefresh target="#custom-scroller" headHeight={50}>
          <div>Items</div>
        </PullRefresh>,
      )

      const root = container.firstChild as HTMLDivElement
      fireEvent.pointerDown(root, { pointerId: 1, clientY: 0, button: 0 })
      fireEvent.pointerMove(root, { pointerId: 1, clientY: 120 })
      expect(root).toHaveAttribute('data-status', 'idle')

      Object.defineProperty(scroller, 'scrollTop', { value: 0, configurable: true, writable: true })
      rerender(
        <PullRefresh target={() => scroller} headHeight={50}>
          <div>Items</div>
        </PullRefresh>,
      )
      fireEvent.pointerDown(root, { pointerId: 2, clientY: 0, button: 0 })
      fireEvent.pointerMove(root, { pointerId: 2, clientY: 40 })
      expect(root).toHaveAttribute('data-status', 'pulling')
      fireEvent.pointerUp(root, { pointerId: 2, clientY: 40 })

      Object.defineProperty(scroller, 'scrollTop', {
        value: 20,
        configurable: true,
        writable: true,
      })
      rerender(
        <PullRefresh target={scroller} headHeight={50}>
          <div>Items</div>
        </PullRefresh>,
      )
      fireEvent.pointerDown(root, { pointerId: 3, clientY: 0, button: 0 })
      fireEvent.pointerMove(root, { pointerId: 3, clientY: 120 })
      expect(root).toHaveAttribute('data-status', 'idle')
    } finally {
      scroller.remove()
    }
  })

  it('applies animationDuration to the track transition when releasing', () => {
    const { container } = render(
      <PullRefresh headHeight={50} animationDuration={450}>
        <div>Items</div>
      </PullRefresh>,
    )

    const root = container.firstChild as HTMLDivElement
    const track = root.firstElementChild as HTMLDivElement

    fireEvent.pointerDown(root, { pointerId: 1, clientY: 0, button: 0 })
    fireEvent.pointerMove(root, { pointerId: 1, clientY: 30 })
    fireEvent.pointerUp(root, { pointerId: 1, clientY: 30 })

    expect(track.style.transitionDuration).toBe('450ms')
  })
})
