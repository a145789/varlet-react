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
})
