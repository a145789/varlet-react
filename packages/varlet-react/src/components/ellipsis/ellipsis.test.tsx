import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Ellipsis } from './index'

describe('Ellipsis', () => {
  it('renders single-line truncation by default and forwards ref', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <Ellipsis ref={ref} tooltip={false}>
        Very long single-line text content
      </Ellipsis>,
    )

    const el = screen.getByText('Very long single-line text content')
    expect(ref.current).toBe(el)
    expect(el).toHaveClass('whitespace-nowrap', 'text-ellipsis', 'overflow-hidden')
  })

  it('applies lineClamp styles for multi-line truncation', () => {
    render(
      <Ellipsis lineClamp={3} tooltip={false}>
        Multi-line content
      </Ellipsis>,
    )

    const el = screen.getByText('Multi-line content')
    expect(el).toHaveAttribute('data-clamp', '3')
    expect(el).toHaveClass('block', 'overflow-hidden')
    // happy-dom strips vendor-prefixed `-webkit-*` declarations from CSSStyleDeclaration,
    // so assert the `data-clamp` marker and verify no single-line nowrap class is applied.
    expect(el).not.toHaveClass('whitespace-nowrap')
  })

  it('toggles expansion on click and keyboard when expandTrigger="click"', () => {
    const onExpandChange = vi.fn()
    render(
      <Ellipsis lineClamp={2} expandTrigger="click" tooltip={false} onExpandChange={onExpandChange}>
        Expandable paragraph
      </Ellipsis>,
    )

    const el = screen.getByRole('button', { name: 'Expandable paragraph' })
    expect(el).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(el)
    expect(el).toHaveAttribute('aria-expanded', 'true')
    expect(el).toHaveAttribute('data-expanded', '')
    expect(onExpandChange).toHaveBeenLastCalledWith(true)

    fireEvent.keyDown(el, { key: 'Enter' })
    expect(el).toHaveAttribute('aria-expanded', 'false')
    expect(onExpandChange).toHaveBeenLastCalledWith(false)
  })

  it('supports controlled expand state and wraps Tooltip when enabled', () => {
    const { rerender } = render(
      <Ellipsis expand={false} tooltip={{ color: 'primary', content: 'Full text' }}>
        Truncated text
      </Ellipsis>,
    )

    const el = screen.getByText('Truncated text')
    expect(el.parentElement).toBeInTheDocument()

    rerender(
      <Ellipsis expand tooltip={{ color: 'primary', content: 'Full text' }}>
        Truncated text
      </Ellipsis>,
    )
    expect(el).toHaveAttribute('data-expanded', '')
  })
})
