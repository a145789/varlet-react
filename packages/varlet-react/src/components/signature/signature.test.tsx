import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Signature } from './index'
import type { SignatureRef } from './index'

function createMockContext(): CanvasRenderingContext2D {
  return {
    save: vi.fn(),
    restore: vi.fn(),
    fillRect: vi.fn(),
    clearRect: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    drawImage: vi.fn(),
    setTransform: vi.fn(),
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
  } as unknown as CanvasRenderingContext2D
}

describe('Signature', () => {
  it('draws strokes on pointer interaction and fires lifecycle callbacks', () => {
    const ctx = createMockContext()
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx)

    const onStart = vi.fn()
    const onSigning = vi.fn()
    const onEnd = vi.fn()

    render(
      <Signature
        strokeColor="#ff0000"
        lineWidth={4}
        onStart={onStart}
        onSigning={onSigning}
        onEnd={onEnd}
      />,
    )

    const canvas = screen.getByRole('img', { name: 'Signature pad' })
    expect(canvas).toHaveClass('text-[var(--signature-stroke-color)]')
    fireEvent.pointerDown(canvas, { pointerId: 1, clientX: 10, clientY: 20, button: 0 })
    fireEvent.pointerMove(canvas, { pointerId: 1, clientX: 40, clientY: 50 })
    fireEvent.pointerUp(canvas, { pointerId: 1, clientX: 40, clientY: 50 })

    expect(onStart).toHaveBeenCalledTimes(1)
    expect(onSigning).toHaveBeenCalledTimes(1)
    expect(onEnd).toHaveBeenCalledTimes(1)
    expect(ctx.beginPath).toHaveBeenCalled()
    expect(ctx.stroke).toHaveBeenCalled()
    expect(ctx.strokeStyle).toBe('#ff0000')
    expect(ctx.lineWidth).toBe(4)

    vi.restoreAllMocks()
  })

  it('ignores pointer interactions when disabled', () => {
    const ctx = createMockContext()
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx)

    const onStart = vi.fn()
    render(<Signature disabled onStart={onStart} />)

    const canvas = screen.getByRole('img', { name: 'Signature pad' })
    fireEvent.pointerDown(canvas, { pointerId: 1, clientX: 10, clientY: 20, button: 0 })
    expect(onStart).not.toHaveBeenCalled()
    expect(canvas).toHaveAttribute('aria-disabled', 'true')

    vi.restoreAllMocks()
  })

  it('exposes confirm, reset, getDataURL, and isEmpty via imperative ref', () => {
    const ctx = createMockContext()
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx)
    vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png;base64,abc')

    const ref = createRef<SignatureRef>()
    const onConfirm = vi.fn()
    const onReset = vi.fn()

    render(
      <Signature ref={ref} backgroundColor="#ffffff" onConfirm={onConfirm} onReset={onReset} />,
    )

    expect(ref.current?.isEmpty()).toBe(true)

    const canvas = screen.getByRole('img', { name: 'Signature pad' })
    fireEvent.pointerDown(canvas, { pointerId: 1, clientX: 5, clientY: 5, button: 0 })
    fireEvent.pointerUp(canvas, { pointerId: 1, clientX: 15, clientY: 15 })

    expect(ref.current?.isEmpty()).toBe(false)
    expect(ref.current?.getDataURL()).toBe('data:image/png;base64,abc')
    expect(ref.current?.confirm()).toBe('data:image/png;base64,abc')
    expect(onConfirm).toHaveBeenCalledWith('data:image/png;base64,abc')

    ref.current?.reset()
    expect(onReset).toHaveBeenCalledTimes(1)
    expect(ref.current?.isEmpty()).toBe(true)
    expect(ctx.clearRect).toHaveBeenCalled()

    vi.restoreAllMocks()
  })

  it('forwards HTML attributes and event handlers to the root container', () => {
    const onClick = vi.fn()
    render(
      <Signature
        id="sig-pad"
        data-testid="signature-root"
        aria-label="Custom canvas label"
        onClick={onClick}
      />,
    )

    const root = screen.getByTestId('signature-root')
    expect(root).toHaveAttribute('id', 'sig-pad')
    expect(screen.getByRole('img', { name: 'Custom canvas label' })).toBeInTheDocument()

    fireEvent.click(root)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('resolves the default stroke color from computed color and CSS variables', () => {
    const ctx = createMockContext()
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx)

    render(<Signature />)
    const canvas = screen.getByRole('img', { name: 'Signature pad' })
    const computedStyleSpy = vi.spyOn(window, 'getComputedStyle')

    computedStyleSpy.mockReturnValue({
      color: 'rgb(18, 52, 86)',
      getPropertyValue: () => '',
    } as unknown as CSSStyleDeclaration)

    fireEvent.pointerDown(canvas, { pointerId: 1, clientX: 10, clientY: 20, button: 0 })
    fireEvent.pointerUp(canvas, { pointerId: 1, clientX: 10, clientY: 20 })
    expect(ctx.strokeStyle).toBe('rgb(18, 52, 86)')

    computedStyleSpy.mockReturnValue({
      color: '',
      getPropertyValue: (name: string) => (name === '--signature-stroke-color' ? '#123456' : ''),
    } as unknown as CSSStyleDeclaration)

    fireEvent.pointerDown(canvas, { pointerId: 2, clientX: 20, clientY: 30, button: 0 })
    fireEvent.pointerUp(canvas, { pointerId: 2, clientX: 20, clientY: 30 })
    expect(ctx.strokeStyle).toBe('#123456')

    computedStyleSpy.mockReturnValue({
      color: '',
      getPropertyValue: () => '',
    } as unknown as CSSStyleDeclaration)

    fireEvent.pointerDown(canvas, { pointerId: 3, clientX: 30, clientY: 40, button: 0 })
    fireEvent.pointerUp(canvas, { pointerId: 3, clientX: 30, clientY: 40 })
    expect(ctx.strokeStyle).toBe('CanvasText')
    expect(ctx.strokeStyle).not.toBe('#1d1b20')

    vi.restoreAllMocks()
  })

  it('resolves CSS var(...) strokeColor and repaints backgroundColor when prop changes without resizing', () => {
    const ctx = {
      lineCap: 'butt',
      lineJoin: 'miter',
      lineWidth: 1,
      strokeStyle: '',
      fillStyle: '',
      save: vi.fn(),
      restore: vi.fn(),
      fillRect: vi.fn(),
      clearRect: vi.fn(),
      beginPath: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      stroke: vi.fn(),
      setTransform: vi.fn(),
      drawImage: vi.fn(),
    }
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      ctx as unknown as CanvasRenderingContext2D,
    )
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      color: 'rgb(103, 80, 164)',
      getPropertyValue: () => '',
    } as unknown as CSSStyleDeclaration)

    const { rerender } = render(
      <Signature strokeColor="var(--color-primary)" backgroundColor="rgb(255, 255, 255)" />,
    )
    const canvas = screen.getByRole('img')

    fireEvent.pointerDown(canvas, { pointerId: 1, clientX: 10, clientY: 20, button: 0 })
    fireEvent.pointerUp(canvas, { pointerId: 1, clientX: 10, clientY: 20 })
    expect(ctx.strokeStyle).toBe('rgb(103, 80, 164)')

    ctx.fillRect.mockClear()
    rerender(<Signature strokeColor="var(--color-primary)" backgroundColor="rgb(240, 240, 240)" />)
    expect(ctx.fillStyle).toBe('rgb(240, 240, 240)')
    expect(ctx.fillRect).toHaveBeenCalled()

    vi.restoreAllMocks()
  })
})
