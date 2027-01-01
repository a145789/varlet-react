import { act, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { Icon } from './index'

describe('Icon', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders a font icon with default var-icon classes', () => {
    const { container } = render(<Icon name="check" />)
    const icon = container.querySelector('i')

    expect(icon).toBeInTheDocument()
    expect(icon).toHaveClass('var-icon', 'var-icon--set', 'var-icon-check', 'text-xl')
    expect(icon).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders an img element automatically when name is a URL', () => {
    const url = 'https://example.com/logo.png'
    render(<Icon name={url} size={24} alt="Logo" />)

    const img = screen.getByRole('img', { name: 'Logo' })
    expect(img.tagName).toBe('IMG')
    expect(img).toHaveAttribute('src', url)
    expect(img).toHaveClass('size-5')
    expect(img).toHaveStyle({ width: '24px', height: '24px', fontSize: '24px' })
  })

  it('applies size and color styling', () => {
    const { container } = render(<Icon name="heart" size="2rem" color="rgb(255, 0, 0)" />)
    const icon = container.querySelector('i')

    expect(icon?.style.fontSize).toBe('2rem')
    expect(icon).toHaveStyle({ color: 'rgb(255, 0, 0)' })
  })

  it('supports custom namespace', () => {
    const { container } = render(<Icon name="home" namespace="my-icon" />)
    const icon = container.querySelector('i')

    expect(icon).toHaveClass('my-icon', 'my-icon--set', 'my-icon-home')
  })

  it('forwards ref directly via React 19 ref prop', () => {
    const ref = createRef<HTMLElement>()
    render(<Icon ref={ref} name="star" />)

    expect(ref.current).toBeInstanceOf(HTMLElement)
    expect(ref.current?.tagName).toBe('I')
  })

  it('performs shrink-swap transition when name changes and transition > 0', () => {
    vi.useFakeTimers()
    const { container, rerender } = render(<Icon name="check" transition={200} />)
    const icon = container.querySelector('i')!

    expect(icon).toHaveClass('var-icon-check')

    rerender(<Icon name="close" transition={200} />)
    act(() => {
      vi.advanceTimersByTime(10)
    })
    expect(icon).toHaveClass('var-icon-shrinking')
    expect(icon).toHaveClass('var-icon-check')

    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(icon).not.toHaveClass('var-icon-shrinking')
    expect(icon).toHaveClass('var-icon-close')
  })

  it('keeps transition property enabled and clears shrinking when toggling back rapidly', () => {
    vi.useFakeTimers()
    try {
      const { container, rerender } = render(<Icon name="check" transition={300} />)
      const icon = container.querySelector('i')!
      expect(icon).toHaveClass('transition-[transform,opacity]')

      rerender(<Icon name="close" transition={300} />)
      act(() => {
        vi.advanceTimersByTime(10)
      })
      expect(icon).toHaveClass('var-icon-shrinking')

      // Toggle back to original name before swapTimer completes
      rerender(<Icon name="check" transition={300} />)
      expect(icon).not.toHaveClass('var-icon-shrinking')
      expect(icon).toHaveClass('var-icon-check')
    } finally {
      vi.useRealTimers()
    }
  })
})
