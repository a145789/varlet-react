import { fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Slider } from './index'

describe('Slider', () => {
  it('renders a single-thumb slider with default min/max/step', () => {
    const onValueChange = vi.fn()
    render(<Slider defaultValue={30} onValueChange={onValueChange} aria-label="Volume" />)

    const input = screen.getByRole('slider', { name: 'Volume' })
    expect(input).toHaveAttribute('min', '0')
    expect(input).toHaveAttribute('max', '100')
    expect(input).toHaveAttribute('step', '1')
    expect(input).toHaveValue('30')

    fireEvent.keyDown(input, { key: 'ArrowRight' })
    expect(onValueChange).toHaveBeenCalledWith(31)
    expect(input).toHaveValue('31')
  })

  it('supports range slider with multiple thumbs', () => {
    const onValueChange = vi.fn()
    render(<Slider defaultValue={[20, 80]} onValueChange={onValueChange} />)

    const inputs = screen.getAllByRole('slider')
    expect(inputs).toHaveLength(2)
    expect(inputs[0]).toHaveValue('20')
    expect(inputs[1]).toHaveValue('80')

    fireEvent.keyDown(inputs[0], { key: 'ArrowRight' })
    expect(onValueChange).toHaveBeenCalledWith([21, 80])
  })

  it('supports controlled value and semantic colors', () => {
    function Controlled(): ReactNode {
      const [val, setVal] = useState<number | readonly number[]>(50)
      return <Slider value={val} onValueChange={setVal} color="danger" labelVisible="always" />
    }

    const { container } = render(<Controlled />)
    const input = screen.getByRole('slider')
    expect(input).toHaveValue('50')
    expect(screen.getByText('50')).toHaveClass('bg-danger', 'text-on-danger')
    expect(container.querySelector('.bg-danger')).toBeInTheDocument()

    fireEvent.keyDown(input, { key: 'ArrowLeft' })
    expect(input).toHaveValue('49')
    expect(screen.getByText('49')).toBeInTheDocument()
  })

  it('controls floating label visibility for never, normal, and always modes', () => {
    const { rerender } = render(
      <Slider defaultValue={40} labelVisible="never" formatLabel={(v) => `${v}%`} />,
    )
    expect(screen.queryByText('40%')).not.toBeInTheDocument()

    rerender(<Slider defaultValue={40} labelVisible="normal" formatLabel={(v) => `${v}%`} />)
    const input = screen.getByRole('slider')
    expect(screen.queryByText('40%')).not.toBeInTheDocument()

    fireEvent.focus(input)
    expect(screen.getByText('40%')).toHaveAttribute('data-visible', '')

    fireEvent.blur(input)
    expect(screen.queryByText('40%')).not.toBeInTheDocument()

    const thumb = input.parentElement as HTMLElement
    fireEvent.mouseEnter(thumb)
    expect(screen.getByText('40%')).toBeInTheDocument()

    fireEvent.mouseLeave(thumb)
    expect(screen.queryByText('40%')).not.toBeInTheDocument()

    rerender(<Slider defaultValue={40} labelVisible="always" formatLabel={(v) => `${v}%`} />)
    expect(screen.getByText('40%')).toHaveAttribute('data-visible', '')
  })

  it('respects disabled and readOnly states', () => {
    const onValueChange = vi.fn()
    const { rerender } = render(<Slider defaultValue={25} disabled onValueChange={onValueChange} />)

    const disabledInput = screen.getByRole('slider')
    expect(disabledInput).toBeDisabled()
    fireEvent.keyDown(disabledInput, { key: 'ArrowRight' })
    expect(onValueChange).not.toHaveBeenCalled()

    const ref = createRef<HTMLDivElement>()
    rerender(<Slider ref={ref} defaultValue={25} readOnly onValueChange={onValueChange} />)

    expect(ref.current).toHaveAttribute('data-readonly', '')
    expect(ref.current).toHaveAttribute('aria-readonly', 'true')
    const readonlyInput = screen.getByRole('slider')
    fireEvent.keyDown(readonlyInput, { key: 'ArrowRight' })
    expect(onValueChange).not.toHaveBeenCalled()
    expect(readonlyInput).toHaveValue('25')
  })

  it('supports React 19 native ref prop and classNames slots', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <Slider
        ref={ref}
        defaultValue={60}
        labelVisible="always"
        className="outer-class"
        classNames={{
          root: 'custom-root',
          control: 'custom-control',
          track: 'custom-track',
          indicator: 'custom-indicator',
          thumb: 'custom-thumb',
          label: 'custom-label',
        }}
      />,
    )

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(ref.current).toHaveClass('custom-root', 'outer-class')
    expect(ref.current?.querySelector('.custom-control')).toBeInTheDocument()
    expect(ref.current?.querySelector('.custom-track')).toBeInTheDocument()
    expect(ref.current?.querySelector('.custom-indicator')).toBeInTheDocument()
    expect(ref.current?.querySelector('.custom-thumb')).toBeInTheDocument()
    expect(ref.current?.querySelector('.custom-label')).toBeInTheDocument()
  })

  it('supports vertical direction with Base UI orientation and vertical styles', () => {
    const onValueChange = vi.fn()
    const ref = createRef<HTMLDivElement>()
    render(
      <Slider
        ref={ref}
        direction="vertical"
        defaultValue={40}
        labelVisible="always"
        onValueChange={onValueChange}
        aria-label="Vertical volume"
      />,
    )

    expect(ref.current).toHaveAttribute('data-direction', 'vertical')
    expect(ref.current).toHaveAttribute('data-orientation', 'vertical')

    const input = screen.getByRole('slider', { name: 'Vertical volume' })
    expect(input).toHaveAttribute('aria-orientation', 'vertical')

    fireEvent.keyDown(input, { key: 'ArrowUp' })
    expect(onValueChange).toHaveBeenCalledWith(41)
    expect(screen.getByText('41')).toHaveClass('left-full')
  })

  it('fires onStart on pointer down when interactive and forwards rest props', () => {
    const onStart = vi.fn()
    const { rerender } = render(
      <Slider data-testid="slider-root" defaultValue={30} onStart={onStart} aria-label="Start" />,
    )

    const root = screen.getByTestId('slider-root')
    const control = root.firstElementChild as HTMLElement
    fireEvent.pointerDown(control, { button: 0 })
    expect(onStart).toHaveBeenCalledTimes(1)

    onStart.mockClear()
    rerender(
      <Slider
        data-testid="slider-root"
        defaultValue={30}
        disabled
        onStart={onStart}
        aria-label="Start"
      />,
    )
    fireEvent.pointerDown(root.firstElementChild as HTMLElement, { button: 0 })
    expect(onStart).not.toHaveBeenCalled()
  })
})
