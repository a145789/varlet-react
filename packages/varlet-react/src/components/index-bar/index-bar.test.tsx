import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { IndexAnchor, IndexBar } from './index'
import type { IndexBarHandle } from './index'

describe('IndexBar', () => {
  it('renders anchors and right-side index rail in order', () => {
    render(
      <IndexBar>
        <IndexAnchor index="A">Section A</IndexAnchor>
        <div>Apple</div>
        <IndexAnchor index="B">Section B</IndexAnchor>
        <div>Banana</div>
        <IndexAnchor index="C">Section C</IndexAnchor>
        <div>Cherry</div>
      </IndexBar>,
    )

    expect(screen.getByText('Section A')).toBeInTheDocument()
    expect(screen.getByText('Section B')).toBeInTheDocument()
    expect(screen.getByText('Section C')).toBeInTheDocument()

    const rail = screen.getByLabelText('Index bar')
    const items = rail.querySelectorAll('[data-index-item]')
    expect(items).toHaveLength(3)
    expect(rail).toHaveClass(
      'fixed',
      'right-0',
      'top-1/2',
      'left-auto',
      'bottom-auto',
      'transform-[translate(0,-50%)]',
      'list-none',
      'p-0',
      'm-0',
    )
    expect(items[0]).toHaveTextContent('A')
    expect(items[1]).toHaveTextContent('B')
    expect(items[2]).toHaveTextContent('C')
    expect(items[0]).toHaveAttribute('data-active', '')
    expect(items[0]).toHaveClass(
      'h-3.5',
      'px-2.5',
      'py-0',
      'text-2xs',
      'leading-[inherit]',
      'cursor-pointer',
      'text-danger',
    )
    expect(items[0]).not.toHaveClass('text-primary')
    expect(items[1]).toHaveClass(
      'h-3.5',
      'px-2.5',
      'py-0',
      'text-2xs',
      'leading-[inherit]',
      'cursor-pointer',
      'text-primary',
    )
  })

  it('calls onClick and onChange when clicking or scrubbing the index rail', () => {
    const onChange = vi.fn()
    const onClick = vi.fn()

    render(
      <div style={{ height: 200, overflowY: 'auto' }}>
        <IndexBar onChange={onChange} onClick={onClick} listPosition="absolute">
          <IndexAnchor index="A">A</IndexAnchor>
          <IndexAnchor index="B">B</IndexAnchor>
        </IndexBar>
      </div>,
    )

    const rail = screen.getByLabelText('Index bar')
    const items = rail.querySelectorAll('[data-index-item]')
    vi.spyOn(items[0], 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 20,
      left: 0,
      right: 20,
      width: 20,
      height: 20,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    })
    vi.spyOn(items[1], 'getBoundingClientRect').mockReturnValue({
      top: 20,
      bottom: 40,
      left: 0,
      right: 20,
      width: 20,
      height: 20,
      x: 0,
      y: 20,
      toJSON: () => ({}),
    })

    fireEvent.pointerDown(rail, { clientY: 30, pointerId: 1 })
    expect(onClick).toHaveBeenCalledWith('B')
    expect(onChange).toHaveBeenCalledWith('B')
    expect(items[1]).toHaveAttribute('data-active', '')
    expect(items[1]).toHaveClass('text-danger')

    fireEvent.pointerMove(rail, { clientY: 10, pointerId: 1 })
    expect(onChange).toHaveBeenCalledWith('A')
    fireEvent.pointerUp(rail, { pointerId: 1 })
  })

  it('hides the index rail when hideList is true and exposes scrollTo via ref', () => {
    const ref = createRef<IndexBarHandle>()
    const onChange = vi.fn()

    render(
      <IndexBar ref={ref} hideList stickyOffsetTop={16} onChange={onChange}>
        <IndexAnchor index="A">Alpha</IndexAnchor>
        <IndexAnchor index="B">Beta</IndexAnchor>
      </IndexBar>,
    )

    expect(screen.queryByLabelText('Index bar')).not.toBeInTheDocument()
    const header = screen.getByText('Alpha')
    expect(header).toHaveStyle({ top: '16px' })

    act(() => {
      ref.current?.scrollTo('B')
    })
    expect(onChange).toHaveBeenCalledWith('B')
  })

  it('supports stickyCssMode=true (native CSS sticky) and default JS fixed mode', () => {
    const { rerender, container } = render(
      <div style={{ height: 200, overflowY: 'auto' }} data-testid="scroller">
        <IndexBar stickyOffsetTop={12}>
          <IndexAnchor index="A">Alpha</IndexAnchor>
          <IndexAnchor index="B">Beta</IndexAnchor>
        </IndexBar>
      </div>,
    )

    const root = container.querySelector('[data-sticky-mode]') as HTMLElement
    const headerA = screen.getByText('Alpha')
    expect(root).toHaveAttribute('data-sticky-mode', 'fixed')
    expect(headerA).toHaveAttribute('data-sticky-mode', 'fixed')
    expect(headerA).toHaveClass('relative')
    expect(headerA).not.toHaveClass('sticky')

    const scroller = screen.getByTestId('scroller')
    const anchorA = container.querySelector('[data-index-anchor="A"]') as HTMLElement
    const anchorB = container.querySelector('[data-index-anchor="B"]') as HTMLElement
    vi.spyOn(scroller, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 200,
      left: 0,
      right: 300,
      width: 300,
      height: 200,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    })
    vi.spyOn(anchorA, 'getBoundingClientRect').mockReturnValue({
      top: -20,
      bottom: 180,
      left: 0,
      right: 300,
      width: 300,
      height: 200,
      x: 0,
      y: -20,
      toJSON: () => ({}),
    })
    vi.spyOn(anchorB, 'getBoundingClientRect').mockReturnValue({
      top: 180,
      bottom: 380,
      left: 0,
      right: 300,
      width: 300,
      height: 200,
      x: 0,
      y: 180,
      toJSON: () => ({}),
    })

    fireEvent.scroll(scroller)
    expect(headerA.style.position).toBe('fixed')
    expect(headerA.style.top).toBe('12px')
    expect(headerA).toHaveAttribute('data-sticky-fixed', '')

    rerender(
      <div style={{ height: 200, overflowY: 'auto' }} data-testid="scroller">
        <IndexBar stickyCssMode stickyOffsetTop={12}>
          <IndexAnchor index="A">Alpha</IndexAnchor>
          <IndexAnchor index="B">Beta</IndexAnchor>
        </IndexBar>
      </div>,
    )

    expect(headerA).toHaveAttribute('data-sticky-mode', 'css')
    expect(headerA).toHaveClass('sticky')
    expect(headerA).toHaveStyle({ top: '12px' })

    fireEvent.scroll(scroller)
    expect(headerA.style.position).toBe('')
    expect(headerA).not.toHaveAttribute('data-sticky-fixed')
  })
})
