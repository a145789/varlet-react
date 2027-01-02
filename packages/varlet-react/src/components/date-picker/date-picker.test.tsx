import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { enUS } from '../../locale/en-US'
import { VarletProvider } from '../../provider/varlet-provider'
import { DatePicker } from './index'
import type { DatePickerHandle } from './index'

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

  it('uses fallbackViewDate when value is empty and prefers value when present', () => {
    const { rerender } = render(
      <VarletProvider locale={enUS}>
        <DatePicker fallbackViewDate="2020-08-15" />
      </VarletProvider>,
    )
    expect(screen.getByText('August 2020')).toBeInTheDocument()

    rerender(
      <VarletProvider locale={enUS}>
        <DatePicker key="with-value" defaultValue="2025-05-10" fallbackViewDate="2020-08-15" />
      </VarletProvider>,
    )
    expect(screen.getByText('May 2025')).toBeInTheDocument()
  })

  it('toggles current day, month, and year highlight with showCurrent', () => {
    const now = new Date()
    const year = String(now.getFullYear())
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    const todayIso = `${year}-${month}-${day}`
    const thisMonthIso = `${year}-${month}`

    const { rerender } = render(
      <VarletProvider locale={enUS}>
        <DatePicker showCurrent />
      </VarletProvider>,
    )
    expect(screen.getByRole('button', { name: todayIso })).toHaveAttribute('data-today', '')
    expect(screen.getByRole('button', { name: todayIso })).toHaveAttribute('data-current', '')

    rerender(
      <VarletProvider locale={enUS}>
        <DatePicker key="hidden-day" showCurrent={false} />
      </VarletProvider>,
    )
    expect(screen.getByRole('button', { name: todayIso })).not.toHaveAttribute('data-today')
    expect(screen.getByRole('button', { name: todayIso })).not.toHaveAttribute('data-current')

    rerender(
      <VarletProvider locale={enUS}>
        <DatePicker key="month-show" type="month" showCurrent />
      </VarletProvider>,
    )
    const monthBtn = document.querySelector(`[data-month="${thisMonthIso}"]`)
    expect(monthBtn).toHaveAttribute('data-current', '')

    rerender(
      <VarletProvider locale={enUS}>
        <DatePicker key="month-hide" type="month" showCurrent={false} />
      </VarletProvider>,
    )
    expect(document.querySelector(`[data-month="${thisMonthIso}"]`)).not.toHaveAttribute(
      'data-current',
    )

    rerender(
      <VarletProvider locale={enUS}>
        <DatePicker key="year-show" type="year" showCurrent />
      </VarletProvider>,
    )
    expect(document.querySelector(`[data-year="${year}"]`)).toHaveAttribute('data-current', '')

    rerender(
      <VarletProvider locale={enUS}>
        <DatePicker key="year-hide" type="year" showCurrent={false} />
      </VarletProvider>,
    )
    expect(document.querySelector(`[data-year="${year}"]`)).not.toHaveAttribute('data-current')
  })

  it('fires onPreview when switching month, year, and panel views', () => {
    const onPreview = vi.fn()
    render(
      <VarletProvider locale={enUS}>
        <DatePicker defaultValue="2025-05-10" onPreview={onPreview} />
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
    expect(onPreview).toHaveBeenLastCalledWith(2025, 6, 10)

    fireEvent.click(screen.getByRole('button', { name: 'Previous month' }))
    expect(onPreview).toHaveBeenLastCalledWith(2025, 5, 10)

    // Switch to month panel and step year
    fireEvent.click(screen.getByRole('button', { name: 'May 2025' }))
    fireEvent.click(screen.getByRole('button', { name: 'Next year' }))
    expect(onPreview).toHaveBeenLastCalledWith(2026, 5, 10)

    // Pick a month to return to day panel
    fireEvent.click(screen.getByRole('button', { name: 'JUL' }))
    expect(onPreview).toHaveBeenLastCalledWith(2026, 7, 10)

    // Switch to year panel and select a year
    fireEvent.click(screen.getByRole('button', { name: '2026' }))
    fireEvent.click(screen.getByRole('button', { name: '2028' }))
    expect(onPreview).toHaveBeenLastCalledWith(2028, 7, 10)
  })

  it('exposes resetPreview via actionsRef while keeping ref pointing to root div', () => {
    const divRef = createRef<HTMLDivElement>()
    const actionsRef = createRef<DatePickerHandle>()
    render(
      <VarletProvider locale={enUS}>
        <DatePicker
          ref={divRef}
          actionsRef={actionsRef}
          fallbackViewDate="2022-03-01"
          data-testid="dp-root"
        />
      </VarletProvider>,
    )

    expect(divRef.current).toBe(screen.getByTestId('dp-root'))
    expect(divRef.current).toBeInstanceOf(HTMLDivElement)
    expect(screen.getByText('March 2022')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
    fireEvent.click(screen.getByRole('button', { name: 'April 2022' }))
    expect(screen.getByTestId('dp-root')).toHaveAttribute('data-view', 'month')

    act(() => {
      actionsRef.current?.resetPreview()
    })

    expect(screen.getByTestId('dp-root')).toHaveAttribute('data-view', 'date')
    expect(screen.getByText('March 2022')).toBeInTheDocument()
  })

  it('forwards native HTML attributes to root element', () => {
    const onClick = vi.fn()
    render(
      <VarletProvider locale={enUS}>
        <DatePicker
          id="dp-custom"
          data-testid="dp-attr"
          aria-label="Event calendar"
          tabIndex={0}
          onClick={onClick}
        />
      </VarletProvider>,
    )

    const root = screen.getByTestId('dp-attr')
    expect(root).toHaveAttribute('id', 'dp-custom')
    expect(root).toHaveAttribute('aria-label', 'Event calendar')
    expect(root).toHaveAttribute('tabindex', '0')
    fireEvent.click(root)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('disables elevation shadow by default and enables it when requested', () => {
    const { rerender } = render(
      <VarletProvider locale={enUS}>
        <DatePicker data-testid="dp-elevation" />
      </VarletProvider>,
    )

    const root = screen.getByTestId('dp-elevation')
    expect(root).not.toHaveClass('shadow-elevation-2')

    rerender(
      <VarletProvider locale={enUS}>
        <DatePicker data-testid="dp-elevation" elevation />
      </VarletProvider>,
    )
    expect(screen.getByTestId('dp-elevation')).toHaveClass('shadow-elevation-2')

    rerender(
      <VarletProvider locale={enUS}>
        <DatePicker data-testid="dp-elevation" elevation={6} />
      </VarletProvider>,
    )
    expect(screen.getByTestId('dp-elevation')).toHaveClass('shadow-elevation-6')
  })

  it('applies mapped date-picker color tokens to title, weekdays, and day cells', () => {
    render(
      <VarletProvider locale={enUS}>
        <DatePicker value="2025-05-10" onValueChange={() => {}} data-testid="dp-tokens" />
      </VarletProvider>,
    )

    const root = screen.getByTestId('dp-tokens')
    const title = root.firstElementChild as HTMLElement
    expect(title).toHaveClass('bg-surface-container-high')
    expect(title).toHaveClass('min-h-[105px]')
    expect(title).toHaveClass('text-on-surface-ink')

    const weekCell = screen.getAllByRole('columnheader')[0] as HTMLElement
    expect(weekCell).toHaveClass('text-on-surface-ink')
    expect(weekCell).toHaveClass('py-2')

    const dayButton = screen.getByRole('button', { name: '2025-05-15' })
    expect(dayButton).toHaveClass('text-on-surface-ink')
    expect(dayButton).toHaveClass('size-8')
  })

  it('applies vue range title sizing and no-title body height', () => {
    const { rerender } = render(
      <VarletProvider locale={enUS}>
        <DatePicker range defaultValue={['2025-05-10', '2025-05-15']} data-testid="dp-range" />
      </VarletProvider>,
    )
    expect(screen.getByText('2025-05-10 ~ 2025-05-15')).toHaveClass('text-xl')

    rerender(
      <VarletProvider locale={enUS}>
        <DatePicker key="no-title" showTitle={false} data-testid="dp-no-title" />
      </VarletProvider>,
    )
    expect(screen.getByTestId('dp-no-title').firstElementChild).toHaveClass('h-81')
  })

  it('keeps valid boundary months and years enabled when min, max, or day-level allowedDates are set', () => {
    render(
      <VarletProvider locale={enUS}>
        <DatePicker
          type="date"
          min="2020-10-15"
          max="2020-12-20"
          allowedDates={(d) => parseInt(d.split('-')[2] ?? '0', 10) % 2 === 1}
          fallbackViewDate="2020-10-15"
        />
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'October 2020' }))
    expect(screen.getByRole('button', { name: 'OCT' })).not.toBeDisabled()
    expect(screen.getByRole('button', { name: 'NOV' })).not.toBeDisabled()
    expect(screen.getByRole('button', { name: 'DEC' })).not.toBeDisabled()
    expect(screen.getByRole('button', { name: 'SEP' })).toBeDisabled()

    fireEvent.click(screen.getAllByRole('button', { name: '2020' })[1])
    expect(document.querySelector('[data-year="2020"]')).not.toBeDisabled()
    expect(document.querySelector('[data-year="2019"]')).toBeDisabled()
  })
})
