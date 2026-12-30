import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vite-plus/test'
import { DateInput } from './index'

describe('DateInput', () => {
  it('opens DatePicker popover and selects a date', () => {
    const onValueChange = vi.fn()
    render(
      <DateInput
        label="Birthday"
        placeholder="Pick a date"
        defaultValue="2025-05-10"
        variant="outlined"
        onValueChange={onValueChange}
      />,
    )

    const trigger = screen.getByRole('button', { name: 'Birthday' })
    expect(trigger).toHaveTextContent('2025-05-10')
    fireEvent.click(trigger)

    const targetDay = screen.getByRole('button', { name: '2025-05-20' })
    fireEvent.click(targetDay)

    expect(onValueChange).toHaveBeenCalledWith('2025-05-20')
    expect(trigger).toHaveTextContent('2025-05-20')
  })

  it('supports clearable button and error message', () => {
    const onClear = vi.fn()
    const onValueChange = vi.fn()
    render(
      <DateInput
        label="Date"
        defaultValue="2025-06-01"
        clearable
        errorMessage="Required field"
        onClear={onClear}
        onValueChange={onValueChange}
      />,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Required field')
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
    expect(onClear).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenCalledWith('')
  })

  it('supports range mode and displays formatted range', () => {
    render(
      <DateInput label="Trip" range defaultValue={['2025-05-01', '2025-05-08']} variant="filled" />,
    )

    expect(screen.getByText('2025-05-01 ~ 2025-05-08')).toBeInTheDocument()
  })

  it('supports year and datetime types with time selectors', () => {
    const onValueChange = vi.fn()
    const { rerender } = render(
      <DateInput label="Year" type="year" defaultValue="2025" onValueChange={onValueChange} />,
    )
    expect(screen.getByRole('button', { name: 'Year' })).toHaveTextContent('2025')

    rerender(
      <DateInput
        key="datetime"
        label="Meeting"
        type="datetime"
        defaultValue="2025-05-10 14:30:15"
        onValueChange={onValueChange}
      />,
    )
    const trigger = screen.getByRole('button', { name: 'Meeting' })
    expect(trigger).toHaveTextContent('2025-05-10 14:30:15')

    fireEvent.click(trigger)
    fireEvent.change(screen.getByLabelText('Time hour'), { target: { value: '18' } })
    expect(onValueChange).toHaveBeenLastCalledWith('2025-05-10 18:30:15')
  })

  it('supports timestamp and Date valueFormat while keeping string compatibility', () => {
    const onValueChange = vi.fn()
    const initialDate = new Date(2025, 4, 10, 0, 0, 0, 0)
    const { rerender } = render(
      <DateInput
        label="Timestamp"
        valueFormat="timestamp"
        defaultValue={initialDate.getTime()}
        onValueChange={onValueChange}
      />,
    )

    const tsTrigger = screen.getByRole('button', { name: 'Timestamp' })
    expect(tsTrigger).toHaveTextContent('2025-05-10')
    fireEvent.click(tsTrigger)
    fireEvent.click(screen.getByRole('button', { name: '2025-05-20' }))
    const expectedTs = new Date(2025, 4, 20, 0, 0, 0, 0).getTime()
    expect(onValueChange).toHaveBeenLastCalledWith(expectedTs)

    const onDateChange = vi.fn()
    rerender(
      <DateInput
        key="date-format"
        label="DateObject"
        valueFormat="date"
        defaultValue={initialDate}
        onValueChange={onDateChange}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'DateObject' }))
    fireEvent.click(screen.getByRole('button', { name: '2025-05-21' }))
    const emitted = onDateChange.mock.calls[0][0] as Date
    expect(emitted).toBeInstanceOf(Date)
    expect(emitted.getFullYear()).toBe(2025)
    expect(emitted.getMonth()).toBe(4)
    expect(emitted.getDate()).toBe(21)
  })

  it('supports custom separator and rangeSeparator props', () => {
    const { rerender } = render(
      <DateInput
        label="Trip"
        range
        rangeSeparator=" to "
        defaultValue={['2025-05-01', '2025-05-08']}
      />,
    )
    expect(screen.getByText('2025-05-01 to 2025-05-08')).toBeInTheDocument()

    rerender(
      <DateInput
        key="multiple"
        label="Days"
        multiple
        separator=" | "
        defaultValue={['2025-05-01', '2025-05-03']}
      />,
    )
    expect(screen.getByText('2025-05-01 | 2025-05-03')).toBeInTheDocument()
  })

  it('formats display text using custom format tokens without changing emitted value', () => {
    const onValueChange = vi.fn()
    const { rerender } = render(
      <DateInput
        label="Formatted"
        defaultValue="2025-05-03"
        format="YYYY/MM/DD"
        onValueChange={onValueChange}
      />,
    )
    const trigger = screen.getByRole('button', { name: 'Formatted' })
    expect(trigger).toHaveTextContent('2025/05/03')
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole('button', { name: '2025-05-20' }))
    expect(onValueChange).toHaveBeenCalledWith('2025-05-20')
    expect(trigger).toHaveTextContent('2025/05/20')

    rerender(
      <DateInput
        key="dt-tokens"
        label="Moment"
        type="datetime"
        defaultValue="2025-05-03 09:04:07"
        format="YY-M-D H:m:s [UTC]"
      />,
    )
    expect(screen.getByRole('button', { name: 'Moment' })).toHaveTextContent('25-5-3 9:4:7 UTC')
  })

  it('enforces allowedTimes in single datetime mode and resolves disallowed time on date pick', () => {
    const onValueChange = vi.fn()
    const allowedTimes = vi.fn((date: string) => ({
      hours: date === '2025-05-11' ? (h: number) => h >= 12 : (h: number) => h >= 9 && h <= 17,
      minutes: (m: number) => m % 15 === 0,
      seconds: (s: number) => s === 0 || s === 30,
    }))

    render(
      <DateInput
        label="Slot"
        type="datetime"
        defaultValue="2025-05-10 10:00:00"
        allowedTimes={allowedTimes}
        onValueChange={onValueChange}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Slot' }))
    expect(allowedTimes).toHaveBeenCalledWith('2025-05-10')

    const hourSelect = screen.getByLabelText('Time hour')
    const minuteSelect = screen.getByLabelText('Time minute')
    const secondSelect = screen.getByLabelText('Time second')

    expect(hourSelect.querySelector('option[value="8"]')).toBeDisabled()
    expect(hourSelect.querySelector('option[value="10"]')).not.toBeDisabled()
    expect(minuteSelect.querySelector('option[value="10"]')).toBeDisabled()
    expect(minuteSelect.querySelector('option[value="15"]')).not.toBeDisabled()
    expect(secondSelect.querySelector('option[value="12"]')).toBeDisabled()
    expect(secondSelect.querySelector('option[value="30"]')).not.toBeDisabled()

    // Disallowed hour change is ignored
    fireEvent.change(hourSelect, { target: { value: '8' } })
    expect(onValueChange).not.toHaveBeenCalled()

    // Allowed hour change commits
    fireEvent.change(hourSelect, { target: { value: '11' } })
    expect(onValueChange).toHaveBeenLastCalledWith('2025-05-10 11:00:00')

    // Picking a date where current hour (11) is disallowed resolves to first allowed hour (12)
    fireEvent.click(screen.getByRole('button', { name: '2025-05-11' }))
    expect(onValueChange).toHaveBeenLastCalledWith('2025-05-11 12:00:00')
  })

  it('enforces allowedTimes with position in range datetime mode', () => {
    const onValueChange = vi.fn()
    const allowedTimes = vi.fn((_date: string, position?: 'start' | 'end') =>
      position === 'start'
        ? { hours: (h: number) => h >= 8 && h <= 12 }
        : { hours: (h: number) => h >= 14 && h <= 20 },
    )

    render(
      <DateInput
        label="Window"
        type="datetime"
        range
        defaultValue={['2025-05-10 09:00:00', '2025-05-12 16:00:00']}
        allowedTimes={allowedTimes}
        onValueChange={onValueChange}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Window' }))
    expect(allowedTimes).toHaveBeenCalledWith('2025-05-10', 'start')
    expect(allowedTimes).toHaveBeenCalledWith('2025-05-12', 'end')

    const startHour = screen.getByLabelText('Start hour')
    const endHour = screen.getByLabelText('End hour')

    expect(startHour.querySelector('option[value="15"]')).toBeDisabled()
    expect(startHour.querySelector('option[value="10"]')).not.toBeDisabled()
    expect(endHour.querySelector('option[value="10"]')).toBeDisabled()
    expect(endHour.querySelector('option[value="18"]')).not.toBeDisabled()

    fireEvent.change(startHour, { target: { value: '15' } })
    expect(onValueChange).not.toHaveBeenCalled()

    fireEvent.change(endHour, { target: { value: '18' } })
    expect(onValueChange).toHaveBeenLastCalledWith(['2025-05-10 09:00:00', '2025-05-12 18:00:00'])
  })

  it('forwards rest attributes and composes onFocus/onBlur on trigger button', () => {
    const onFocus = vi.fn()
    const onBlur = vi.fn()
    render(
      <DateInput
        label="Start Date"
        data-testid="date-input-trigger"
        tabIndex={2}
        aria-describedby="helper-id"
        onFocus={onFocus}
        onBlur={onBlur}
      />,
    )

    const trigger = screen.getByTestId('date-input-trigger')
    expect(trigger).toHaveAttribute('tabindex', '2')
    expect(trigger).toHaveAttribute('aria-describedby', 'helper-id')

    fireEvent.focus(trigger)
    fireEvent.blur(trigger)
    expect(onFocus).toHaveBeenCalledTimes(1)
    expect(onBlur).toHaveBeenCalledTimes(1)
  })

  it('blurs trigger and unfloats label when clicking outside to close the popover', async () => {
    const user = userEvent.setup()
    render(
      <div>
        <DateInput label="Birthday" placeholder="Pick a date" />
        <button type="button">Outside</button>
      </div>,
    )

    const trigger = screen.getByRole('button', { name: 'Birthday' })
    const label = screen.getByText('Birthday')

    await user.click(trigger)
    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument()
      expect(label).toHaveAttribute('data-focused')
      expect(label).toHaveAttribute('data-floating')
    })

    const fieldRoot = label.closest('div[data-focused]')
    expect(fieldRoot).toHaveAttribute('data-focused')
    expect(fieldRoot).toHaveAttribute('data-floating')

    await user.click(screen.getByRole('button', { name: 'Outside' }))

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(trigger).not.toHaveFocus()
      expect(label).not.toHaveAttribute('data-focused')
      expect(label).not.toHaveAttribute('data-floating')
      expect(fieldRoot).not.toHaveAttribute('data-focused')
      expect(fieldRoot).not.toHaveAttribute('data-floating')
    })
  })
})
