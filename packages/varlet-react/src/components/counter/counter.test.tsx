import { fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Counter } from './index'

describe('Counter', () => {
  it('increments and decrements with circular SVG buttons', () => {
    const onValueChange = vi.fn()
    render(<Counter defaultValue={5} onValueChange={onValueChange} />)

    const input = screen.getByRole('textbox')
    const decrement = screen.getByRole('button', { name: 'Decrement' })
    const increment = screen.getByRole('button', { name: 'Increment' })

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

  it('supports controlled value, colors, and sizes', () => {
    function Controlled(): ReactNode {
      const [count, setCount] = useState<number | null>(1)
      return <Counter value={count} onValueChange={setCount} color="success" size="large" />
    }

    render(<Controlled />)
    const increment = screen.getByRole('button', { name: 'Increment' })
    expect(increment).toHaveClass('h-10', 'w-10', 'bg-success', 'text-on-success')

    fireEvent.click(increment)
    expect(screen.getByRole('textbox')).toHaveValue('2')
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
        className="outer-class"
        classNames={{
          root: 'custom-root',
          decrement: 'custom-decrement',
          input: 'custom-input',
          increment: 'custom-increment',
        }}
      />,
    )

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(ref.current).toHaveClass('custom-root', 'outer-class')
    expect(ref.current?.querySelector('.custom-decrement')).toBeInTheDocument()
    expect(ref.current?.querySelector('.custom-input')).toBeInTheDocument()
    expect(ref.current?.querySelector('.custom-increment')).toBeInTheDocument()
  })
})
