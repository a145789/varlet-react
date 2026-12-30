import { fireEvent, render, screen } from '@testing-library/react'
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
})
