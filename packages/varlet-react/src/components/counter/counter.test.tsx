import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createRef, useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Counter } from './index'

describe('Counter', () => {
  it('renders a unified solid primary pill and increments/decrements with SVG buttons', () => {
    const onValueChange = vi.fn()
    const { container } = render(<Counter defaultValue={5} onValueChange={onValueChange} />)

    const input = screen.getByRole('textbox')
    const decrement = screen.getByRole('button', { name: 'Decrement' })
    const increment = screen.getByRole('button', { name: 'Increment' })
    const pill = decrement.parentElement

    expect(container.firstChild).toHaveClass('inline-flex', 'w-fit')
    expect(pill).toHaveClass('rounded-full', 'bg-primary', 'text-[var(--counter-font-color)]')
    expect(decrement).toHaveClass('text-[var(--counter-button-text-color)]')
    expect(increment).toHaveClass('text-[var(--counter-button-text-color)]')
    expect(input).toHaveClass('text-[var(--counter-font-color)]')
    expect(input).toHaveValue('5')
    expect(decrement.querySelector('svg')).toBeInTheDocument()
    expect(increment.querySelector('svg')).toBeInTheDocument()

    fireEvent.click(increment)
    expect(input).toHaveValue('6')
    expect(onValueChange).toHaveBeenCalledWith(6)

    fireEvent.click(decrement)
    expect(input).toHaveValue('5')
    expect(onValueChange).toHaveBeenCalledWith(5)
  })

  it('respects min, max, and step bounds', () => {
    const onValueChange = vi.fn()
    render(<Counter defaultValue={2} min={0} max={4} step={2} onValueChange={onValueChange} />)

    const input = screen.getByRole('textbox')
    const decrement = screen.getByRole('button', { name: 'Decrement' })
    const increment = screen.getByRole('button', { name: 'Increment' })

    fireEvent.click(increment)
    expect(input).toHaveValue('4')
    expect(increment).toBeDisabled()

    fireEvent.click(decrement)
    fireEvent.click(decrement)
    expect(input).toHaveValue('0')
    expect(decrement).toBeDisabled()
  })

  it('supports controlled value, colors on the whole pill, and sizes', () => {
    function Controlled(): ReactNode {
      const [count, setCount] = useState<number | null>(1)
      return <Counter value={count} onValueChange={setCount} color="success" size="large" />
    }

    render(<Controlled />)
    const increment = screen.getByRole('button', { name: 'Increment' })
    expect(increment.parentElement).toHaveClass('bg-success', 'text-[var(--counter-font-color)]')
    expect(increment).toHaveClass('h-9', 'w-9')

    fireEvent.click(increment)
    expect(screen.getByRole('textbox')).toHaveValue('2')
  })

  it('supports decimalLength formatting and custom dimensions', () => {
    const onValueChange = vi.fn()
    render(
      <Counter
        defaultValue={0}
        step={0.1}
        decimalLength={1}
        buttonSize={36}
        inputWidth="50px"
        inputTextSize={18}
        onValueChange={onValueChange}
      />,
    )

    const input = screen.getByRole('textbox')
    const increment = screen.getByRole('button', { name: 'Increment' })
    expect(input).toHaveValue('0.0')
    expect(increment.style.width).toBe('36px')
    expect(increment.style.height).toBe('36px')
    expect(input.style.width).toBe('50px')
    expect(input.style.fontSize).toBe('18px')

    fireEvent.click(increment)
    expect(input).toHaveValue('0.1')
    expect(onValueChange).toHaveBeenCalledWith(0.1)
  })

  it('supports errorMessage turning the pill danger and beforeChange guard', async () => {
    const onValueChange = vi.fn()
    let resolveGuard: ((val: boolean) => void) | undefined
    render(
      <Counter
        defaultValue={2}
        errorMessage="Must be > 5"
        beforeChange={() =>
          new Promise<boolean>((resolve) => {
            resolveGuard = resolve
          })
        }
        onValueChange={onValueChange}
      />,
    )

    const increment = screen.getByRole('button', { name: 'Increment' })
    expect(increment.parentElement).toHaveClass('bg-danger', 'text-[var(--counter-font-color)]')
    expect(screen.getByRole('alert')).toHaveTextContent('Must be > 5')

    fireEvent.click(increment)
    expect(screen.getByRole('textbox')).toHaveValue('2')

    await act(async () => {
      resolveGuard?.(true)
    })

    await waitFor(() => {
      expect(screen.getByRole('textbox')).toHaveValue('3')
      expect(onValueChange).toHaveBeenCalledWith(3)
    })
  })

  it('supports disabled, readOnly, disableDecrement, disableIncrement, and allowInput=false', () => {
    const { rerender } = render(<Counter defaultValue={3} disabled />)
    expect(screen.getByRole('textbox')).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Decrement' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Increment' })).toBeDisabled()

    rerender(<Counter defaultValue={3} readOnly />)
    expect(screen.getByRole('textbox')).toHaveAttribute('readonly')
    fireEvent.click(screen.getByRole('button', { name: 'Increment' }))
    expect(screen.getByRole('textbox')).toHaveValue('3')

    rerender(<Counter defaultValue={3} disableDecrement disableIncrement />)
    expect(screen.getByRole('button', { name: 'Decrement' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Increment' })).toBeDisabled()

    rerender(<Counter defaultValue={3} allowInput={false} />)
    expect(screen.getByRole('textbox')).toHaveAttribute('readonly')
    fireEvent.click(screen.getByRole('button', { name: 'Increment' }))
    expect(screen.getByRole('textbox')).toHaveValue('4')
  })

  it('supports React 19 native ref prop and classNames slots', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <Counter
        ref={ref}
        defaultValue={0}
        errorMessage="Err"
        className="outer-class"
        classNames={{
          root: 'custom-root',
          pill: 'custom-pill',
          decrement: 'custom-decrement',
          input: 'custom-input',
          increment: 'custom-increment',
          message: 'custom-message',
        }}
      />,
    )

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(ref.current).toHaveClass('custom-root', 'outer-class')
    expect(ref.current?.querySelector('.custom-pill')).toBeInTheDocument()
    expect(ref.current?.querySelector('.custom-decrement')).toBeInTheDocument()
    expect(ref.current?.querySelector('.custom-input')).toBeInTheDocument()
    expect(ref.current?.querySelector('.custom-increment')).toBeInTheDocument()
    expect(ref.current?.querySelector('.custom-message')).toBeInTheDocument()
  })

  it('supports incrementButton, decrementButton, elevation, callbacks, and rest forwarding', () => {
    const onIncrement = vi.fn()
    const onDecrement = vi.fn()
    const { rerender } = render(
      <Counter
        data-testid="counter-root"
        defaultValue={5}
        elevation={4}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
      />,
    )

    expect(screen.getByTestId('counter-root')).toBeInTheDocument()
    const increment = screen.getByRole('button', { name: 'Increment' })
    const decrement = screen.getByRole('button', { name: 'Decrement' })
    expect(increment.parentElement).toHaveClass('shadow-elevation-4')

    fireEvent.click(increment)
    expect(onIncrement).toHaveBeenCalledWith(6)
    fireEvent.click(decrement)
    expect(onDecrement).toHaveBeenCalledWith(5)

    rerender(<Counter defaultValue={5} incrementButton={false} decrementButton={false} />)
    expect(screen.queryByRole('button', { name: 'Increment' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Decrement' })).not.toBeInTheDocument()
  })

  it('defaults to elevation level 2, allows disabling elevation, and keeps w-full overrides', () => {
    const { container, rerender } = render(<Counter defaultValue={0} />)

    expect(screen.getByRole('textbox').parentElement).toHaveClass('shadow-elevation-2')

    rerender(<Counter defaultValue={0} elevation={false} />)
    expect(screen.getByRole('textbox').parentElement).not.toHaveClass('shadow-elevation-2')

    rerender(<Counter defaultValue={0} className="w-full" />)
    expect(container.firstChild).toHaveClass('w-full')
    expect(container.firstChild).not.toHaveClass('w-fit')
  })

  it('supports pointer long-press repeat with cleanup and press=false', () => {
    vi.useFakeTimers()
    try {
      const onValueChange = vi.fn()
      const { unmount } = render(<Counter defaultValue={1} onValueChange={onValueChange} />)

      const increment = screen.getByRole('button', { name: 'Increment' })
      fireEvent.pointerDown(increment, { button: 0 })

      act(() => {
        vi.advanceTimersByTime(600)
      })
      expect(onValueChange).toHaveBeenLastCalledWith(2)

      act(() => {
        vi.advanceTimersByTime(200)
      })
      expect(onValueChange).toHaveBeenLastCalledWith(4)

      fireEvent.pointerUp(increment)
      onValueChange.mockClear()
      act(() => {
        vi.advanceTimersByTime(500)
      })
      expect(onValueChange).not.toHaveBeenCalled()

      // Cleanup on unmount
      fireEvent.pointerDown(increment, { button: 0 })
      unmount()
      act(() => {
        vi.advanceTimersByTime(1000)
      })
      expect(onValueChange).not.toHaveBeenCalled()

      // press=false disables repeat
      const onNoRepeat = vi.fn()
      render(<Counter defaultValue={1} press={false} onValueChange={onNoRepeat} />)
      fireEvent.pointerDown(screen.getByRole('button', { name: 'Increment' }), { button: 0 })
      act(() => {
        vi.advanceTimersByTime(1000)
      })
      expect(onNoRepeat).not.toHaveBeenCalled()
    } finally {
      vi.useRealTimers()
    }
  })

  it('supports lazyChange committing typed values on Enter or blur', () => {
    const onValueChange = vi.fn()
    render(<Counter defaultValue={1} lazyChange onValueChange={onValueChange} />)

    const input = screen.getByRole('textbox')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: '12' } })
    expect(onValueChange).not.toHaveBeenCalled()

    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onValueChange).toHaveBeenCalledWith(12)

    onValueChange.mockClear()
    fireEvent.change(input, { target: { value: '25' } })
    expect(onValueChange).not.toHaveBeenCalled()
    fireEvent.blur(input)
    expect(onValueChange).toHaveBeenCalledWith(25)
  })

  it('stops long-press repeat interval cleanly when reaching max boundary', () => {
    vi.useFakeTimers()
    try {
      const onValueChange = vi.fn()
      render(<Counter defaultValue={1} max={3} onValueChange={onValueChange} />)

      const increment = screen.getByRole('button', { name: 'Increment' })
      fireEvent.pointerDown(increment, { button: 0 })

      act(() => {
        vi.advanceTimersByTime(1500)
      })
      expect(onValueChange).toHaveBeenLastCalledWith(3)
      expect(increment).toBeDisabled()

      const callsAtMax = onValueChange.mock.calls.length
      // Click decrement to move away from max — no zombie interval should push it back up
      fireEvent.click(screen.getByRole('button', { name: 'Decrement' }))
      expect(onValueChange).toHaveBeenLastCalledWith(2)
      act(() => {
        vi.advanceTimersByTime(500)
      })
      expect(onValueChange.mock.calls.length).toBe(callsAtMax + 1)
    } finally {
      vi.useRealTimers()
    }
  })
})
