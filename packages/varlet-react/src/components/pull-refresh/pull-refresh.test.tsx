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
    expect(root.querySelector('.var-loading-circle')).toBeInTheDocument()
    expect(root.querySelector('.var-loading-circular')).toBeInTheDocument()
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
})
