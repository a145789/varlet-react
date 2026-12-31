import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { Swipe, SwipeItem } from './index'
import type { SwipeHandle } from './index'

describe('Swipe', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders slides and default indicator dots', () => {
    render(
      <Swipe>
        <SwipeItem>Slide 1</SwipeItem>
        <SwipeItem>Slide 2</SwipeItem>
        <SwipeItem>Slide 3</SwipeItem>
      </Swipe>,
    )

    expect(screen.getByText('Slide 1')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to slide 1' })).toHaveAttribute(
      'aria-current',
      'true',
    )
    expect(screen.getAllByRole('button')).toHaveLength(3)
  })

  it('navigates via indicator clicks and fires onChange', () => {
    const onChange = vi.fn()
    render(
      <Swipe onChange={onChange}>
        <SwipeItem>A</SwipeItem>
        <SwipeItem>B</SwipeItem>
        <SwipeItem>C</SwipeItem>
      </Swipe>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Go to slide 2' }))
    expect(onChange).toHaveBeenCalledWith(1)
    expect(screen.getByRole('button', { name: 'Go to slide 2' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  it('supports imperative ref handle prev/next/to and loop option', () => {
    const ref = createRef<SwipeHandle>()
    const onChange = vi.fn()
    render(
      <Swipe ref={ref} loop={false} onChange={onChange}>
        <SwipeItem>1</SwipeItem>
        <SwipeItem>2</SwipeItem>
        <SwipeItem>3</SwipeItem>
      </Swipe>,
    )

    act(() => {
      ref.current?.prev()
    })
    expect(onChange).not.toHaveBeenCalled()

    act(() => {
      ref.current?.next()
    })
    expect(onChange).toHaveBeenLastCalledWith(1)

    act(() => {
      ref.current?.to(2, { event: false })
    })
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: 'Go to slide 3' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  it('supports autoplay and pauses/advances with loop', () => {
    vi.useFakeTimers()
    const onChange = vi.fn()
    render(
      <Swipe autoplay={1000} loop onChange={onChange}>
        <SwipeItem>1</SwipeItem>
        <SwipeItem>2</SwipeItem>
      </Swipe>,
    )

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onChange).toHaveBeenLastCalledWith(1)

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onChange).toHaveBeenLastCalledWith(0)
  })

  it('supports custom indicator render prop and pointer drag', () => {
    const onChange = vi.fn()
    const { container } = render(
      <Swipe
        onChange={onChange}
        indicator={({ index, length }) => (
          <span data-testid="custom-ind">
            {index + 1}/{length}
          </span>
        )}
      >
        <SwipeItem>One</SwipeItem>
        <SwipeItem>Two</SwipeItem>
      </Swipe>,
    )

    expect(screen.getByTestId('custom-ind')).toHaveTextContent('1/2')

    const root = container.querySelector('[role="region"]')!
    fireEvent.pointerDown(root, { pointerId: 1, clientX: 200, clientY: 50, button: 0 })
    fireEvent.pointerMove(root, { pointerId: 1, clientX: 50, clientY: 50 })
    fireEvent.pointerUp(root, { pointerId: 1, clientX: 50, clientY: 50 })

    expect(onChange).toHaveBeenCalledWith(1)
    expect(screen.getByTestId('custom-ind')).toHaveTextContent('2/2')
  })

  it('renders prev/next navigation arrow buttons when navigation is true and respects loop', () => {
    const onChange = vi.fn()
    render(
      <Swipe navigation loop={false} onChange={onChange} classNames={{ navigation: 'custom-nav' }}>
        <SwipeItem>Slide 1</SwipeItem>
        <SwipeItem>Slide 2</SwipeItem>
        <SwipeItem>Slide 3</SwipeItem>
      </Swipe>,
    )

    const prevBtn = screen.getByRole('button', { name: 'Previous slide' })
    const nextBtn = screen.getByRole('button', { name: 'Next slide' })

    expect(prevBtn).toBeDisabled()
    expect(nextBtn).not.toBeDisabled()
    expect(prevBtn).toHaveClass('custom-nav')
    expect(prevBtn).toHaveAttribute('data-navigation', 'always')
    expect(prevBtn.querySelector('svg')).toBeInTheDocument()

    fireEvent.click(nextBtn)
    expect(onChange).toHaveBeenLastCalledWith(1)
    expect(prevBtn).not.toBeDisabled()

    fireEvent.click(nextBtn)
    expect(onChange).toHaveBeenLastCalledWith(2)
    expect(nextBtn).toBeDisabled()

    fireEvent.click(prevBtn)
    expect(onChange).toHaveBeenLastCalledWith(1)
  })

  it('applies hover-only visibility classes when navigation is hover', () => {
    render(
      <Swipe navigation="hover" indicator={false}>
        <SwipeItem>Slide 1</SwipeItem>
        <SwipeItem>Slide 2</SwipeItem>
      </Swipe>,
    )

    const prevBtn = screen.getByRole('button', { name: 'Previous slide' })
    const nextBtn = screen.getByRole('button', { name: 'Next slide' })

    expect(prevBtn).toHaveAttribute('data-navigation', 'hover')
    expect(prevBtn).toHaveClass('opacity-0', 'group-hover/swipe:opacity-100')
    expect(nextBtn).toHaveAttribute('data-navigation', 'hover')
  })

  it('makes custom indicator interactive and does not reset autoplay when onChange identity changes', () => {
    vi.useFakeTimers()
    try {
      const onChange1 = vi.fn()
      const onChange2 = vi.fn()
      const { rerender } = render(
        <Swipe
          autoplay={1000}
          onChange={onChange1}
          indicator={({ to, length }) => (
            <div>
              {Array.from({ length }, (_, idx) => (
                <button key={idx} type="button" onClick={() => to(idx)}>
                  {`Tab ${idx + 1}`}
                </button>
              ))}
            </div>
          )}
        >
          <SwipeItem>Slide 1</SwipeItem>
          <SwipeItem>Slide 2</SwipeItem>
          <SwipeItem>Slide 3</SwipeItem>
        </Swipe>,
      )

      const customBtn = screen.getByRole('button', { name: 'Tab 3' })
      expect(customBtn.closest('.pointer-events-auto')).not.toBeNull()
      fireEvent.click(customBtn)
      expect(onChange1).toHaveBeenLastCalledWith(2)

      act(() => {
        vi.advanceTimersByTime(500)
      })
      rerender(
        <Swipe autoplay={1000} onChange={onChange2}>
          <SwipeItem>Slide 1</SwipeItem>
          <SwipeItem>Slide 2</SwipeItem>
          <SwipeItem>Slide 3</SwipeItem>
        </Swipe>,
      )
      act(() => {
        vi.advanceTimersByTime(500)
      })
      expect(onChange2).toHaveBeenCalledTimes(1)
      expect(onChange2).toHaveBeenCalledWith(0)
    } finally {
      vi.useRealTimers()
    }
  })
})
