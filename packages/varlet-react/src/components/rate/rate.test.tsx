import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Rate } from './index'

describe('Rate', () => {
  it('selects whole stars on click and supports clearable', () => {
    const onValueChange = vi.fn()
    render(<Rate count={5} defaultValue={0} clearable onValueChange={onValueChange} />)

    const slider = screen.getByRole('slider', { name: 'Rate' })
    const items = slider.querySelectorAll('[data-state]')
    expect(items).toHaveLength(5)
    expect(slider).toHaveClass('w-fit')

    fireEvent.click(items[2])
    expect(onValueChange).toHaveBeenLastCalledWith(3)
    expect(slider).toHaveAttribute('aria-valuenow', '3')

    fireEvent.click(items[2])
    expect(onValueChange).toHaveBeenLastCalledWith(0)
    expect(slider).toHaveAttribute('aria-valuenow', '0')
  })

  it('supports half-star selection based on pointer X offset', () => {
    const onValueChange = vi.fn()
    render(<Rate count={5} half onValueChange={onValueChange} />)

    const slider = screen.getByRole('slider', { name: 'Rate' })
    const items = slider.querySelectorAll('[data-state]')

    vi.spyOn(items[1], 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      right: 40,
      bottom: 40,
      width: 40,
      height: 40,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    })

    fireEvent.click(items[1], { clientX: 10 })
    expect(onValueChange).toHaveBeenLastCalledWith(1.5)
    expect(items[1]).toHaveAttribute('data-state', 'half')

    fireEvent.click(items[1], { clientX: 35 })
    expect(onValueChange).toHaveBeenLastCalledWith(2)
    expect(items[1]).toHaveAttribute('data-state', 'full')

    vi.restoreAllMocks()
  })

  it('supports keyboard navigation and blocks edits when disabled or readOnly', () => {
    const onValueChange = vi.fn()
    const { rerender } = render(<Rate defaultValue={2} half onValueChange={onValueChange} />)

    const slider = screen.getByRole('slider', { name: 'Rate' })
    fireEvent.keyDown(slider, { key: 'ArrowRight' })
    expect(onValueChange).toHaveBeenLastCalledWith(2.5)

    fireEvent.keyDown(slider, { key: 'ArrowLeft' })
    expect(onValueChange).toHaveBeenLastCalledWith(2)

    fireEvent.keyDown(slider, { key: 'End' })
    expect(onValueChange).toHaveBeenLastCalledWith(5)

    fireEvent.keyDown(slider, { key: 'Home' })
    expect(onValueChange).toHaveBeenLastCalledWith(0)

    onValueChange.mockClear()
    rerender(<Rate defaultValue={3} readOnly onValueChange={onValueChange} />)
    fireEvent.keyDown(slider, { key: 'ArrowRight' })
    expect(onValueChange).not.toHaveBeenCalled()

    rerender(<Rate defaultValue={3} disabled onValueChange={onValueChange} />)
    expect(slider).toHaveAttribute('aria-disabled', 'true')
    fireEvent.keyDown(slider, { key: 'ArrowRight' })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('applies disabledColor to all icons when disabled', () => {
    render(<Rate defaultValue={2} disabled disabledColor="#00aa00" />)
    const slider = screen.getByRole('slider')
    const icons = slider.querySelectorAll('svg')
    expect(icons[0].parentElement?.style.color).toBe('#00aa00')
    expect(icons[2].parentElement?.style.color).toBe('#00aa00')
  })

  it('renders custom halfIcon without clipped overlay and forwards rest props', () => {
    const onFocus = vi.fn()
    render(
      <Rate
        data-testid="rate-root"
        defaultValue={1.5}
        half
        halfIcon={<span data-testid="custom-half">H</span>}
        onFocus={onFocus}
      />,
    )

    const root = screen.getByTestId('rate-root')
    fireEvent.focus(root)
    expect(onFocus).toHaveBeenCalledTimes(1)
    expect(screen.getByTestId('custom-half')).toHaveTextContent('H')
  })
})
