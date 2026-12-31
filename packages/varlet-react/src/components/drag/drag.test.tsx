import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Drag } from './index'
import type { DragHandle } from './index'

function mockRect(el: Element, left: number, top: number, width: number, height: number): void {
  vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
    left,
    top,
    right: left + width,
    bottom: top + height,
    width,
    height,
    x: left,
    y: top,
    toJSON: () => ({}),
  })
}

describe('Drag', () => {
  it('drags via pointer events, clamps to boundary, and resets via ref', () => {
    const ref = createRef<DragHandle>()
    const onStart = vi.fn()
    const onMove = vi.fn()
    const onEnd = vi.fn()

    render(
      <div data-testid="container">
        <Drag
          ref={ref}
          data-testid="drag"
          boundary={{ top: 0, right: 0, bottom: 0, left: 0 }}
          onStart={onStart}
          onMove={onMove}
          onEnd={onEnd}
        >
          Handle
        </Drag>
      </div>,
    )

    const container = screen.getByTestId('container')
    const dragEl = screen.getByTestId('drag')
    mockRect(container, 0, 0, 300, 200)
    mockRect(dragEl, 20, 20, 60, 40)

    fireEvent.pointerDown(dragEl, { pointerId: 1, clientX: 50, clientY: 40, button: 0 })
    expect(onStart).toHaveBeenCalledTimes(1)

    fireEvent.pointerMove(dragEl, { pointerId: 1, clientX: 400, clientY: 300 })
    expect(onMove).toHaveBeenCalled()
    expect(dragEl.style.transform).toBe('translate3d(220px, 140px, 0)')

    fireEvent.pointerUp(dragEl, { pointerId: 1, clientX: 400, clientY: 300 })
    expect(onEnd).toHaveBeenCalledTimes(1)

    act(() => {
      ref.current?.reset()
    })
    expect(dragEl.style.transform).toBe('translate3d(0px, 0px, 0)')
  })

  it('snaps to nearest horizontal edge when attraction="x" and respects direction', () => {
    const onEnd = vi.fn()

    render(
      <div data-testid="container">
        <Drag
          data-testid="drag"
          direction="x"
          attraction="x"
          boundary={{ left: 10, right: 10 }}
          onEnd={onEnd}
        >
          Chip
        </Drag>
      </div>,
    )

    const container = screen.getByTestId('container')
    const dragEl = screen.getByTestId('drag')
    mockRect(container, 0, 0, 200, 100)
    mockRect(dragEl, 10, 10, 40, 40)

    fireEvent.pointerDown(dragEl, { pointerId: 1, clientX: 30, clientY: 30, button: 0 })
    fireEvent.pointerMove(dragEl, { pointerId: 1, clientX: 140, clientY: 90 })
    expect(dragEl.style.transform).toBe('translate3d(110px, 0px, 0)')

    fireEvent.pointerUp(dragEl, { pointerId: 1, clientX: 140, clientY: 90 })
    expect(onEnd).toHaveBeenCalledWith({ x: 140, y: 0 }, expect.anything())
    expect(dragEl.style.transform).toBe('translate3d(140px, 0px, 0)')
  })

  it('does not move when disabled', () => {
    const onStart = vi.fn()
    render(
      <Drag data-testid="drag" disabled onStart={onStart}>
        Locked
      </Drag>,
    )

    const dragEl = screen.getByTestId('drag')
    fireEvent.pointerDown(dragEl, { pointerId: 1, clientX: 10, clientY: 10, button: 0 })
    fireEvent.pointerMove(dragEl, { pointerId: 1, clientX: 100, clientY: 100 })
    expect(onStart).not.toHaveBeenCalled()
    expect(dragEl.style.transform).toBe('translate3d(0px, 0px, 0)')
  })

  it('supports direction="xy" and attraction="xy" as well as backward-compatible "both"', () => {
    const onEnd = vi.fn()
    const { rerender } = render(
      <div data-testid="container">
        <Drag data-testid="drag" direction="xy" attraction="xy" onEnd={onEnd}>
          Orb
        </Drag>
      </div>,
    )

    const container = screen.getByTestId('container')
    const dragEl = screen.getByTestId('drag')
    mockRect(container, 0, 0, 200, 200)
    mockRect(dragEl, 20, 20, 40, 40)

    expect(dragEl).toHaveAttribute('data-direction', 'xy')
    expect(dragEl).toHaveAttribute('data-attraction', 'xy')

    fireEvent.pointerDown(dragEl, { pointerId: 1, clientX: 40, clientY: 40, button: 0 })
    fireEvent.pointerMove(dragEl, { pointerId: 1, clientX: 150, clientY: 160 })
    expect(dragEl.style.transform).toBe('translate3d(110px, 120px, 0)')

    fireEvent.pointerUp(dragEl, { pointerId: 1, clientX: 150, clientY: 160 })
    expect(onEnd).toHaveBeenCalledWith({ x: 140, y: 140 }, expect.anything())
    expect(dragEl.style.transform).toBe('translate3d(140px, 140px, 0)')

    rerender(
      <div data-testid="container">
        <Drag data-testid="drag" direction="both" attraction="both" onEnd={onEnd}>
          Orb
        </Drag>
      </div>,
    )
    expect(screen.getByTestId('drag')).toHaveAttribute('data-direction', 'both')
    expect(screen.getByTestId('drag')).toHaveAttribute('data-attraction', 'both')
  })

  it('does not pin top-0/left-0 when fixed and allows child button clicks without capturing on pointerdown', () => {
    const onChildClick = vi.fn()
    render(
      <Drag data-testid="fixed-drag" fixed>
        <button type="button" onClick={onChildClick}>
          Tap me
        </button>
      </Drag>,
    )

    const dragEl = screen.getByTestId('fixed-drag')
    expect(dragEl).toHaveClass('fixed')
    expect(dragEl).not.toHaveClass('top-0')
    expect(dragEl).not.toHaveClass('left-0')

    const captureSpy = vi.fn()
    Object.defineProperty(dragEl, 'setPointerCapture', { configurable: true, value: captureSpy })

    const button = screen.getByRole('button', { name: 'Tap me' })
    fireEvent.pointerDown(button, { pointerId: 1, clientX: 10, clientY: 10, button: 0 })
    expect(captureSpy).not.toHaveBeenCalled()
    fireEvent.pointerUp(button, { pointerId: 1, clientX: 10, clientY: 10, button: 0 })
    fireEvent.click(button)
    expect(onChildClick).toHaveBeenCalledTimes(1)
  })
})
