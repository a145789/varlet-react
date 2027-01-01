import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { TimePicker } from './index'

describe('TimePicker', () => {
  it('selects hour, minute, and toggles AM/PM in ampm mode', () => {
    const onValueChange = vi.fn()
    render(<TimePicker defaultValue="09:15" onValueChange={onValueChange} />)

    fireEvent.click(screen.getByRole('button', { name: '3' }))
    expect(onValueChange).toHaveBeenLastCalledWith('03:15')

    // Automatically advances to minute mode after picking hour
    fireEvent.click(screen.getByRole('button', { name: '30' }))
    expect(onValueChange).toHaveBeenLastCalledWith('03:30')

    fireEvent.click(screen.getByRole('button', { name: 'PM' }))
    expect(onValueChange).toHaveBeenLastCalledWith('15:30')
  })

  it('supports 24hr mode with seconds and inner ring hours', () => {
    const onValueChange = vi.fn()
    render(
      <TimePicker format="24hr" useSeconds defaultValue="14:20:05" onValueChange={onValueChange} />,
    )

    fireEvent.click(screen.getByRole('button', { name: '18' }))
    expect(onValueChange).toHaveBeenLastCalledWith('18:20:05')

    fireEvent.click(screen.getByRole('button', { name: 'Select second' }))
    fireEvent.click(screen.getByRole('button', { name: '45' }))
    expect(onValueChange).toHaveBeenLastCalledWith('18:20:45')
  })

  it('disables hours outside min/max and allowedTime', () => {
    render(
      <TimePicker
        format="24hr"
        defaultValue="10:00"
        min="08:00"
        max="16:00"
        allowedTime={{ hours: (h) => h % 2 === 0 }}
      />,
    )

    const disabledHour = screen.getByRole('button', { name: '7' })
    expect(disabledHour).toBeDisabled()
    expect(disabledHour).toHaveClass(
      'data-[disabled]:bg-[var(--time-picker-clock-item-disable-background)]',
      'data-[disabled]:text-[var(--time-picker-clock-item-disable-color)]',
    )
    expect(screen.getByRole('button', { name: '18' })).toBeDisabled()
    expect(screen.getByRole('button', { name: '9' })).toBeDisabled()
    expect(screen.getByRole('button', { name: '12' })).not.toBeDisabled()
  })

  it('renders custom hint text', () => {
    render(<TimePicker hint="Select time" />)
    const hint = screen.getByText('Select time')
    expect(hint).toBeInTheDocument()
    expect(hint.parentElement).toHaveClass('text-[var(--time-picker-title-color)]')
    expect(screen.getByRole('button', { name: 'Select hour' })).toHaveClass(
      'text-[var(--time-picker-title-color)]',
    )
    expect(screen.getByRole('button', { name: '3' })).toHaveClass(
      'text-[var(--time-picker-clock-item-text-color)]',
    )
  })

  it('forwards native HTML attributes to root element', () => {
    const onClick = vi.fn()
    render(
      <TimePicker
        id="tp-root"
        data-testid="time-picker-root"
        aria-label="Pick meeting time"
        tabIndex={0}
        onClick={onClick}
      />,
    )

    const root = screen.getByTestId('time-picker-root')
    expect(root).toHaveAttribute('id', 'tp-root')
    expect(root).toHaveAttribute('aria-label', 'Pick meeting time')
    expect(root).toHaveAttribute('tabindex', '0')
    expect(root).not.toHaveClass('shadow-elevation-2')
    fireEvent.click(root)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('maps elevation true to level 2 and supports explicit levels', () => {
    const { rerender } = render(<TimePicker data-testid="time-picker-root" elevation />)
    expect(screen.getByTestId('time-picker-root')).toHaveClass('shadow-elevation-2')

    rerender(<TimePicker data-testid="time-picker-root" elevation={4} />)
    expect(screen.getByTestId('time-picker-root')).toHaveClass('shadow-elevation-4')
  })

  it('clamps minutes and seconds into [min, max] when selecting a boundary hour', () => {
    const onValueChange = vi.fn()
    const { rerender } = render(
      <TimePicker
        format="24hr"
        useSeconds
        min="02:28:38"
        value="07:10:12"
        onValueChange={onValueChange}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: '2' }))
    expect(onValueChange).toHaveBeenLastCalledWith('02:28:38')

    rerender(
      <TimePicker
        format="24hr"
        useSeconds
        max="19:40:22"
        value="12:50:30"
        onValueChange={onValueChange}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Select hour' }))
    fireEvent.click(screen.getByRole('button', { name: '19' }))
    expect(onValueChange).toHaveBeenLastCalledWith('19:40:22')
  })
})
