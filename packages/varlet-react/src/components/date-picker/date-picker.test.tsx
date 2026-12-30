import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { enUS } from '../../locale/en-US'
import { VarletProvider } from '../../provider/varlet-provider'
import { DatePicker } from './index'

describe('DatePicker', () => {
  it('selects a single date and switches months', () => {
    const onValueChange = vi.fn()
    render(
      <VarletProvider locale={enUS}>
        <DatePicker defaultValue="2025-05-10" onValueChange={onValueChange} />
      </VarletProvider>,
    )

    expect(screen.getByText('May 2025')).toBeInTheDocument()
    const day15 = screen.getByRole('button', { name: '2025-05-15' })
    fireEvent.click(day15)
    expect(onValueChange).toHaveBeenCalledWith('2025-05-15')

    fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
    expect(screen.getByText('June 2025')).toBeInTheDocument()
  })

  it('supports range selection', () => {
    function Demo(): ReactNode {
      const [val, setVal] = useState<string[]>([])
      return (
        <VarletProvider locale={enUS}>
          <DatePicker
            range
            defaultValue={undefined}
            value={val}
            onValueChange={(next) => setVal(next as string[])}
          />
        </VarletProvider>
      )
    }

    render(<Demo />)
    const gridButtons = screen.getAllByRole('button').filter((el) => el.hasAttribute('data-date'))
    fireEvent.click(gridButtons[4]!)
    fireEvent.click(gridButtons[9]!)

    expect(gridButtons[4]).toHaveAttribute('data-selected', '')
    expect(gridButtons[9]).toHaveAttribute('data-selected', '')
    expect(gridButtons[6]).toHaveAttribute('data-in-range', '')
  })

  it('enforces min, max, and allowedDates constraints', () => {
    const onValueChange = vi.fn()
    render(
      <VarletProvider locale={enUS}>
        <DatePicker
          defaultValue="2025-05-10"
          min="2025-05-05"
          max="2025-05-15"
          allowedDates={(d) => Number(d.split('-')[2]) % 2 === 0}
          onValueChange={onValueChange}
        />
      </VarletProvider>,
    )

    expect(screen.getByRole('button', { name: '2025-05-04' })).toBeDisabled()
    expect(screen.getByRole('button', { name: '2025-05-16' })).toBeDisabled()
    expect(screen.getByRole('button', { name: '2025-05-11' })).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: '2025-05-12' }))
    expect(onValueChange).toHaveBeenCalledWith('2025-05-12')
  })

  it('supports month and year picker modes', () => {
    const onMonthChange = vi.fn()
    const { unmount } = render(
      <VarletProvider locale={enUS}>
        <DatePicker type="month" defaultValue="2025-03" onValueChange={onMonthChange} />
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'JUL' }))
    expect(onMonthChange).toHaveBeenCalledWith('2025-07')
    unmount()

    const onYearChange = vi.fn()
    render(
      <VarletProvider locale={enUS}>
        <DatePicker type="year" defaultValue="2025" onValueChange={onYearChange} />
      </VarletProvider>,
    )
    fireEvent.click(screen.getByRole('button', { name: '2026' }))
    expect(onYearChange).toHaveBeenCalledWith('2026')
  })

  it('renders custom hint text', () => {
    const { rerender } = render(
      <VarletProvider locale={enUS}>
        <DatePicker hint="Choose a date" />
      </VarletProvider>,
    )
    expect(screen.getByText('Choose a date')).toBeInTheDocument()

    rerender(
      <VarletProvider locale={enUS}>
        <DatePicker type="year" hint="Choose a year" />
      </VarletProvider>,
    )
    expect(screen.getByText('Choose a year')).toBeInTheDocument()
  })
})
