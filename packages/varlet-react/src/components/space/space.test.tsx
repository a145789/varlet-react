import { render } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vite-plus/test'
import { Space } from './index'

describe('Space', () => {
  it('renders with default row, wrap, and normal preset spacing classes', () => {
    const { container } = render(
      <Space>
        <span>A</span>
        <span>B</span>
      </Space>,
    )
    const el = container.firstElementChild as HTMLDivElement

    expect(el).toHaveClass('flex', 'flex-row', 'flex-wrap', 'gap-x-3', 'gap-y-2')
    expect(el).toHaveAttribute('data-direction', 'row')
    expect(el).not.toHaveAttribute('data-inline')
  })

  it('supports direction, inline, wrap, align, and justify props', () => {
    const { container } = render(
      <Space
        direction="column"
        inline
        wrap={false}
        align="center"
        justify="space-between"
        size="large"
      >
        <span>One</span>
        <span>Two</span>
      </Space>,
    )
    const el = container.firstElementChild as HTMLDivElement

    expect(el).toHaveClass(
      'inline-flex',
      'flex-col',
      'flex-nowrap',
      'items-center',
      'justify-between',
      'gap-x-5',
      'gap-y-3',
    )
    expect(el).toHaveAttribute('data-direction', 'column')
    expect(el).toHaveAttribute('data-inline', '')
  })

  it('supports all preset sizes', () => {
    const { container, rerender } = render(<Space size="mini" />)
    expect(container.firstElementChild).toHaveClass('gap-1')

    rerender(<Space size="small" />)
    expect(container.firstElementChild).toHaveClass('gap-1.5')

    rerender(<Space size="normal" />)
    expect(container.firstElementChild).toHaveClass('gap-x-3', 'gap-y-2')

    rerender(<Space size="large" />)
    expect(container.firstElementChild).toHaveClass('gap-x-5', 'gap-y-3')
  })

  it('applies custom numeric, string, and tuple size styles', () => {
    const { container, rerender } = render(<Space size={16} />)
    let el = container.firstElementChild as HTMLDivElement
    expect(el.style.gap).toBe('16px')

    rerender(<Space size="1.5rem" />)
    el = container.firstElementChild as HTMLDivElement
    expect(el.style.gap).toBe('1.5rem')

    rerender(<Space size={[8, '2rem']} />)
    el = container.firstElementChild as HTMLDivElement
    expect(el.style.rowGap).toBe('8px')
    expect(el.style.columnGap).toBe('2rem')
  })

  it('merges className conflicts and style overrides', () => {
    const { container } = render(
      <Space size={12} className="flex-nowrap gap-8" style={{ gap: '24px', width: '100%' }} />,
    )
    const el = container.firstElementChild as HTMLDivElement

    expect(el).toHaveClass('flex-nowrap', 'gap-8')
    expect(el).not.toHaveClass('flex-wrap')
    expect(el.style.gap).toBe('24px')
    expect(el.style.width).toBe('100%')
  })

  it('supports React 19 native ref prop', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Space ref={ref}>Content</Space>)

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(ref.current?.textContent).toBe('Content')
  })
})
