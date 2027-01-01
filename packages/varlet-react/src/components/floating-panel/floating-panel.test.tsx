import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { FloatingPanel } from './index'

describe('FloatingPanel', () => {
  it('renders at defaultAnchor and snaps to nearest anchor after dragging', () => {
    const ref = createRef<HTMLDivElement>()
    const onAnchorChange = vi.fn()

    render(
      <FloatingPanel
        ref={ref}
        anchors={[100, 240, 400]}
        defaultAnchor={100}
        onAnchorChange={onAnchorChange}
      >
        <div>Sheet body</div>
      </FloatingPanel>,
    )

    const panel = ref.current as HTMLDivElement
    expect(panel).toHaveAttribute('data-anchor', '100')
    expect(panel).toHaveClass('shadow-elevation-3')
    expect(panel).toHaveClass(
      'bg-surface-container-low',
      'rounded-none',
      'z-999',
      'ease-snappy',
      '[border-top:none]',
    )
    expect(panel.style.height).toBe('400px')
    expect(panel.style.transform).toBe('translate3d(0, calc(100% - 100px), 0)')
    expect(panel.firstElementChild).toHaveClass('h-9')
    expect(panel.querySelector('[aria-hidden="true"]')).toHaveClass(
      'w-8',
      'h-1',
      'rounded-[10px]',
      'bg-floating-panel-toolbar',
    )

    fireEvent.pointerDown(panel, { pointerId: 1, clientY: 500, button: 0 })
    fireEvent.pointerMove(panel, { pointerId: 1, clientY: 330 })
    fireEvent.pointerUp(panel, { pointerId: 1, clientY: 330 })

    expect(onAnchorChange).toHaveBeenCalledWith(240)
    expect(panel).toHaveAttribute('data-anchor', '240')
  })

  it('prevents dragging from content when contentDraggable is false', () => {
    const ref = createRef<HTMLDivElement>()
    const onAnchorChange = vi.fn()

    render(
      <FloatingPanel
        ref={ref}
        anchors={[100, 300]}
        contentDraggable={false}
        onAnchorChange={onAnchorChange}
      >
        <div data-testid="body">Scrollable content</div>
      </FloatingPanel>,
    )

    const body = screen.getByTestId('body')
    fireEvent.pointerDown(body, { pointerId: 1, clientY: 400, button: 0 })
    fireEvent.pointerMove(body, { pointerId: 1, clientY: 150 })
    fireEvent.pointerUp(body, { pointerId: 1, clientY: 150 })

    expect(onAnchorChange).not.toHaveBeenCalled()
    expect(ref.current).toHaveAttribute('data-anchor', '100')
  })

  it('supports controlled anchor, custom header, fixed=false, and safeArea', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <FloatingPanel
        ref={ref}
        fixed={false}
        safeArea
        anchors={[80, 260]}
        anchor={260}
        header={<div>Custom Handle</div>}
      >
        <div>Content</div>
      </FloatingPanel>,
    )

    expect(screen.getByText('Custom Handle')).toBeInTheDocument()
    expect(ref.current).toHaveClass('absolute')
    expect(ref.current).toHaveAttribute('data-anchor', '260')
  })

  it('maps elevation true to level 3 and supports explicit levels and false', () => {
    const { rerender } = render(
      <FloatingPanel data-testid="floating-panel" elevation={false}>
        <div>Content</div>
      </FloatingPanel>,
    )

    expect(screen.getByTestId('floating-panel')).not.toHaveClass('shadow-elevation-3')

    rerender(
      <FloatingPanel data-testid="floating-panel" elevation>
        <div>Content</div>
      </FloatingPanel>,
    )
    expect(screen.getByTestId('floating-panel')).toHaveClass('shadow-elevation-3')

    rerender(
      <FloatingPanel data-testid="floating-panel" elevation={5}>
        <div>Content</div>
      </FloatingPanel>,
    )
    expect(screen.getByTestId('floating-panel')).toHaveClass('shadow-elevation-5')
  })
})
