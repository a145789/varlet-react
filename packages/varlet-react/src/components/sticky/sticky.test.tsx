import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Sticky } from './index'

describe('Sticky', () => {
  it('supports cssMode with offsetTop and zIndex', () => {
    const rootRef = createRef<HTMLDivElement>()
    render(
      <Sticky ref={rootRef} cssMode offsetTop={24} zIndex={50}>
        <div>CSS Sticky</div>
      </Sticky>,
    )

    expect(rootRef.current).toHaveClass('sticky')
    expect(rootRef.current).toHaveStyle({ top: '24px', zIndex: '50' })
    expect(screen.getByText('CSS Sticky')).toBeInTheDocument()
  })

  it('supports cssMode with position bottom', () => {
    const rootRef = createRef<HTMLDivElement>()
    render(
      <Sticky ref={rootRef} cssMode position="bottom" offsetBottom={16}>
        <div>Bottom Sticky</div>
      </Sticky>,
    )

    expect(rootRef.current).toHaveClass('sticky')
    expect(rootRef.current).toHaveStyle({ bottom: '16px' })
  })

  it('toggles fixed state on scroll and invokes onChange and onScroll', () => {
    const onChange = vi.fn()
    const onScroll = vi.fn()
    const rootRef = createRef<HTMLDivElement>()

    render(
      <Sticky ref={rootRef} offsetTop={20} onChange={onChange} onScroll={onScroll}>
        <div>JS Sticky</div>
      </Sticky>,
    )

    const rootEl = rootRef.current!
    vi.spyOn(rootEl, 'getBoundingClientRect').mockReturnValue({
      top: 10,
      bottom: 50,
      left: 12,
      right: 312,
      width: 300,
      height: 40,
      x: 12,
      y: 10,
      toJSON: () => ({}),
    })

    fireEvent.scroll(window)

    expect(rootEl).toHaveAttribute('data-sticky-fixed', '')
    expect(onChange).toHaveBeenCalledWith(true)
    expect(onScroll).toHaveBeenCalledWith(10, true)

    vi.spyOn(rootEl, 'getBoundingClientRect').mockReturnValue({
      top: 60,
      bottom: 100,
      left: 12,
      right: 312,
      width: 300,
      height: 40,
      x: 12,
      y: 60,
      toJSON: () => ({}),
    })

    fireEvent.scroll(window)

    expect(rootEl).not.toHaveAttribute('data-sticky-fixed')
    expect(onChange).toHaveBeenLastCalledWith(false)
  })

  it('disables sticky behavior when disabled is true', () => {
    const rootRef = createRef<HTMLDivElement>()
    render(
      <Sticky ref={rootRef} disabled cssMode offsetTop={20}>
        <div>Disabled Sticky</div>
      </Sticky>,
    )

    expect(rootRef.current).not.toHaveClass('sticky')
    expect(rootRef.current).not.toHaveAttribute('data-sticky-fixed')
  })
})
