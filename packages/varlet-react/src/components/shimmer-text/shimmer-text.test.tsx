import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vite-plus/test'
import { ShimmerText } from './index'

describe('ShimmerText', () => {
  it('renders animated shimmer gradient text with defaults', () => {
    const ref = createRef<HTMLSpanElement>()
    render(<ShimmerText ref={ref}>Loading response...</ShimmerText>)

    const el = screen.getByText('Loading response...')
    expect(ref.current).toBe(el)
    expect(el).toHaveClass('var-shimmer-text', 'bg-clip-text', 'text-transparent')
    expect(el.style.animation).toContain('var-shimmer-text')
    expect(el.style.animation).toContain('1.4s')
    expect(el.style.getPropertyValue('--shimmer-text-highlight-color')).toBe('')
  })

  it('supports semantic color, custom CSS color, custom shimmerColor, and custom duration', () => {
    const { rerender } = render(
      <ShimmerText color="primary" duration="1500ms">
        Thinking
      </ShimmerText>,
    )

    const el = screen.getByText('Thinking')
    expect(el.style.getPropertyValue('--shimmer-base')).toBe('var(--color-primary)')
    expect(el.style.getPropertyValue('--shimmer-text-color')).toBe('var(--color-primary)')
    expect(el.style.getPropertyValue('--shimmer-text-highlight-color')).toBe('')
    expect(el.style.animation).toContain('1500ms')

    rerender(
      <ShimmerText color="#ff5722" shimmerColor="#ffe0b2" duration={3.5}>
        Thinking
      </ShimmerText>,
    )
    expect(el.style.getPropertyValue('--shimmer-base')).toBe('#ff5722')
    expect(el.style.getPropertyValue('--shimmer-text-highlight-color')).toBe('#ffe0b2')
    expect(el.style.animation).toContain('3.5s')
  })

  it('disables animation and renders solid text when disabled', () => {
    render(
      <ShimmerText color="success" disabled>
        Complete
      </ShimmerText>,
    )

    const el = screen.getByText('Complete')
    expect(el).toHaveAttribute('data-disabled', '')
    expect(el.style.animation).toBe('')
    expect(el).not.toHaveClass('text-transparent')
  })
})
