import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { VarletProvider } from '../../provider/varlet-provider'
import { Watermark } from './index'
import type { WatermarkHandle } from './index'

function mockCanvasContext() {
  const fillText = vi.fn()
  const rotate = vi.fn()
  const translate = vi.fn()
  const scale = vi.fn()
  const ctx = {
    fillText,
    rotate,
    translate,
    scale,
    drawImage: vi.fn(),
    font: '',
    fillStyle: '',
    textAlign: '',
    textBaseline: '',
  } as unknown as CanvasRenderingContext2D

  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx)
  vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png;base64,MOCK')

  return { fillText, rotate, ctx }
}

describe('Watermark', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders canvas-based repeating watermark overlay over children', () => {
    const { fillText } = mockCanvasContext()
    const rootRef = createRef<HTMLDivElement>()

    const { container } = render(
      <Watermark
        ref={rootRef}
        content={['Varlet', 'React']}
        gap={[20, 10]}
        offset={[8, 12]}
        zIndex={30}
        opacity={0.4}
      >
        <div>Protected Content</div>
      </Watermark>,
    )

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement)
    expect(screen.getByText('Protected Content')).toBeInTheDocument()
    expect(fillText).toHaveBeenCalledTimes(2)
    expect(fillText).toHaveBeenNthCalledWith(1, 'Varlet', 0, expect.any(Number))
    expect(fillText).toHaveBeenNthCalledWith(2, 'React', 0, expect.any(Number))

    const layer = container.querySelector('[data-watermark-layer]') as HTMLDivElement
    expect(layer).toHaveClass('absolute', 'pointer-events-none', 'text-on-surface-variant')
    expect(layer).toHaveStyle({
      zIndex: '30',
      opacity: '0.4',
      backgroundSize: '140px 74px',
      backgroundPosition: '8px 12px',
    })
  })

  it('adapts text color automatically to dark mode and supports fullscreen', () => {
    const { ctx } = mockCanvasContext()
    const { container } = render(
      <VarletProvider theme="dark">
        <Watermark content="Dark Mode" fullscreen />
      </VarletProvider>,
    )

    expect(ctx.fillStyle).toBe('rgba(255, 255, 255, 0.25)')
    const layer = container.querySelector('[data-watermark-layer]') as HTMLDivElement
    expect(layer).toHaveClass('fixed', 'text-on-surface-variant')
    expect(layer).toHaveAttribute('data-watermark-theme', 'dark')
  })

  it('supports custom font color overriding theme default', () => {
    const { ctx } = mockCanvasContext()
    render(
      <VarletProvider theme="light">
        <Watermark content="Custom" font={{ color: 'rgba(100, 0, 200, 0.3)', fontSize: 18 }} />
      </VarletProvider>,
    )

    expect(ctx.fillStyle).toBe('rgba(100, 0, 200, 0.3)')
    expect(ctx.font).toContain('18px')
  })

  it('forwards HTML attributes and redraws via actionsRef.resize()', () => {
    const { fillText } = mockCanvasContext()
    const rootRef = createRef<HTMLDivElement>()
    const actionsRef = createRef<WatermarkHandle>()
    const onClick = vi.fn()

    render(
      <Watermark
        ref={rootRef}
        actionsRef={actionsRef}
        content="Redraw"
        id="watermark-box"
        data-testid="watermark-root"
        aria-label="Watermarked area"
        onClick={onClick}
      >
        <div>Body</div>
      </Watermark>,
    )

    const root = screen.getByTestId('watermark-root')
    expect(rootRef.current).toBe(root)
    expect(root).toHaveAttribute('id', 'watermark-box')
    expect(root).toHaveAttribute('aria-label', 'Watermarked area')

    fireEvent.click(root)
    expect(onClick).toHaveBeenCalledTimes(1)

    fillText.mockClear()
    actionsRef.current?.resize()
    expect(fillText).toHaveBeenCalledTimes(1)
    expect(fillText).toHaveBeenCalledWith('Redraw', 0, expect.any(Number))
  })
})
