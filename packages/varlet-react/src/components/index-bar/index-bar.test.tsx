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
    expect(items[0]).toHaveTextContent('A')
    expect(items[1]).toHaveTextContent('B')
    expect(items[2]).toHaveTextContent('C')
    expect(items[0]).toHaveAttribute('data-active', '')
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
})
