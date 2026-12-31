import { useImperativeHandle, useState } from 'react'
import type { HTMLAttributes, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import type { MonthKey, WeekKey } from '../../locale/types'
import { useLocale } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { getDatePickerStyles } from './date-picker.styles'

export type DatePickerType = 'date' | 'month' | 'year'

export interface DatePickerClassNames {
  /** Custom class name for the root container. */
  root?: string
  /** Custom class name for the header title banner. */
  title?: string
  /** Custom class name for the calendar body container. */
  body?: string
  /** Custom class name for the bottom actions slot. */
  actions?: string
}

/**
 * Imperative handle exposed via `actionsRef` on `DatePicker`.
 */
export interface DatePickerHandle {
  /**
   * Resets the active view panel and preview year/month back to the current value (or `fallbackViewDate` / today).
   */
  resetPreview: () => void
}

export interface DatePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue'> {
  /**
   * Selection granularity mode.
   * @default 'date'
   */
  type?: DatePickerType
  /**
   * Controlled ISO string value (`YYYY-MM-DD`, `YYYY-MM`, or `YYYY`), or `string[]` for `multiple`/`range`.
   */
  value?: string | string[]
  /**
   * Initial uncontrolled value.
   */
  defaultValue?: string | string[]
  /**
   * Callback fired whenever the selected value changes.
   */
  onValueChange?: (value: string | string[]) => void
  /**
   * Enables selecting multiple dates/months/years.
   * @default false
   */
  multiple?: boolean
  /**
   * Enables selecting a `[start, end]` range.
   * @default false
   */
  range?: boolean
  /**
   * Minimum selectable ISO date/month/year string (inclusive).
   */
  min?: string
  /**
   * Maximum selectable ISO date/month/year string (inclusive).
   */
  max?: string
  /**
   * Custom predicate controlling whether a given ISO string is selectable.
   */
  allowedDates?: (date: string) => boolean
  /**
   * First day of week (`0` for Sunday through `6` for Saturday).
   * @default 0
   */
  firstDayOfWeek?: number
  /**
   * Whether to show the top colored MD3 header title banner.
   * @default true
   */
  showTitle?: boolean
  /**
   * Whether to highlight the current day, month, and year.
   * @default true
   */
  showCurrent?: boolean
  /**
   * Fallback ISO date string (`YYYY`, `YYYY-MM`, or `YYYY-MM-DD`) used to anchor the initial preview when `value` is empty.
   */
  fallbackViewDate?: string
  /**
   * Callback fired when the user switches the previewed year, month, or day panel.
   */
  onPreview?: (year: number, month: number, dayOfMonth?: number) => void
  /**
   * Imperative actions ref exposing `resetPreview()`.
   */
  actionsRef?: Ref<DatePickerHandle>
  /**
   * Custom hint text displayed in the header banner across all views.
   * Defaults to the active locale's date picker hints.
   */
  hint?: string
  /**
   * Disables selection changes while keeping calendar navigation usable.
   * @default false
   */
  readonly?: boolean
  /**
   * Elevation shadow level (`0–24`) or boolean.
   * @default false
   */
  elevation?: boolean | number | string
  /**
   * Optional footer actions rendered below the calendar grid.
   */
  actions?: ReactNode
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: DatePickerClassNames
  /**
   * Native React 19 ref to the root container element.
   */
  ref?: Ref<HTMLDivElement>
}

const CURRENT_YEAR = new Date().getFullYear()
const MONTH_KEYS: readonly MonthKey[] = [
  '01',
  '02',
  '03',
  '04',
  '05',
  '06',
  '07',
  '08',
  '09',
  '10',
  '11',
  '12',
]

function pad2(num: number): string {
  return String(num).padStart(2, '0')
}

function getTodayIso(): string {
  const now = new Date()
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`
}

function parseIsoAnchor(input: string | undefined): { year: number; month: number } | null {
  if (typeof input !== 'string') {
    return null
  }
  const trimmed = input.trim()
  const match = /^(\d{4})(?:-(\d{1,2})(?:-(\d{1,2}))?)?$/.exec(trimmed)
  if (match) {
    const year = Number(match[1])
    const month = match[2] ? Number(match[2]) : new Date().getMonth() + 1
    const day = match[3] ? Number(match[3]) : 1
    if (!Number.isFinite(year) || month < 1 || month > 12 || day < 1 || day > 31) {
      return null
    }
    const probe = new Date(year, month - 1, day)
    if (probe.getFullYear() !== year || probe.getMonth() !== month - 1 || probe.getDate() !== day) {
      return null
    }
    return { year, month }
  }
  return null
}

function parsePreviewAnchor(
  value: string | string[] | undefined,
  fallbackViewDate?: string,
): { year: number; month: number } {
  const candidates = Array.isArray(value) ? value : [value]
  for (const candidate of candidates) {
    const parsed = parseIsoAnchor(candidate)
    if (parsed) {
      return parsed
    }
  }
  const fallback = parseIsoAnchor(fallbackViewDate)
  if (fallback) {
    return fallback
  }
  const now = new Date()
  return { year: now.getFullYear(), month: now.getMonth() + 1 }
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate()
}

function getWeekday(year: number, month: number, day: number): number {
  return new Date(year, month - 1, day).getDay()
}

function isDateAllowed(
  iso: string,
  min: string | undefined,
  max: string | undefined,
  allowedDates: ((date: string) => boolean) | undefined,
): boolean {
  if (min && iso < min) {
    return false
  }
  if (max && iso > max) {
    return false
  }
  if (allowedDates && !allowedDates(iso)) {
    return false
  }
  return true
}

function isMonthAllowed(
  monthIso: string,
  type: DatePickerType,
  min: string | undefined,
  max: string | undefined,
  allowedDates: ((date: string) => boolean) | undefined,
): boolean {
  const monthMin = min ? min.slice(0, 7) : undefined
  const monthMax = max ? max.slice(0, 7) : undefined
  if (monthMin && monthIso < monthMin) {
    return false
  }
  if (monthMax && monthIso > monthMax) {
    return false
  }
  if (!allowedDates) {
    return true
  }
  if (type === 'month') {
    return allowedDates(monthIso)
  }
  if (type === 'date') {
    const [yearStr, monthStr] = monthIso.split('-')
    const year = Number(yearStr)
    const month = Number(monthStr)
    if (!Number.isFinite(year) || !Number.isFinite(month)) {
      return true
    }
    const totalDays = getDaysInMonth(year, month)
    for (let day = 1; day <= totalDays; day += 1) {
      if (isDateAllowed(`${monthIso}-${pad2(day)}`, min, max, allowedDates)) {
        return true
      }
    }
    return false
  }
  return true
}

function isYearAllowed(
  yearIso: string,
  type: DatePickerType,
  min: string | undefined,
  max: string | undefined,
  allowedDates: ((date: string) => boolean) | undefined,
): boolean {
  const yearMin = min ? min.slice(0, 4) : undefined
  const yearMax = max ? max.slice(0, 4) : undefined
  if (yearMin && yearIso < yearMin) {
    return false
  }
  if (yearMax && yearIso > yearMax) {
    return false
  }
  if (!allowedDates) {
    return true
  }
  if (type === 'year') {
    return allowedDates(yearIso)
  }
  if (type === 'month') {
    for (const monthKey of MONTH_KEYS) {
      if (isMonthAllowed(`${yearIso}-${monthKey}`, type, min, max, allowedDates)) {
        return true
      }
    }
    return false
  }
  return true
}

function ChevronLeftIcon(): ReactNode {
  return (
    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M10 3.5 5.5 8l4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronRightIcon(): ReactNode {
  return (
    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 3.5 10.5 8 6 12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DatePicker({
  type = 'date',
  value,
  defaultValue,
  onValueChange,
  multiple = false,
  range = false,
  min,
  max,
  allowedDates,
  firstDayOfWeek = 0,
  showTitle = true,
  showCurrent = true,
  fallbackViewDate,
  onPreview,
  actionsRef,
  hint,
  readonly = false,
  elevation = false,
  actions,
  className,
  classNames,
  ref,
  ...rest
}: DatePickerProps): ReactNode {
  const locale = useLocale()
  const isArrayMode = multiple || range
  const [rawValue, setRawValue] = useControllableState<string | string[]>({
    value,
    defaultValue: defaultValue ?? (isArrayMode ? [] : ''),
    onChange: onValueChange,
  })

  const anchor = parsePreviewAnchor(rawValue, fallbackViewDate)
  const [previewYear, setPreviewYear] = useState<number>(anchor.year)
  const [previewMonth, setPreviewMonth] = useState<number>(anchor.month)
  const [activeView, setActiveView] = useState<DatePickerType>(type)

  const styles = getDatePickerStyles()
  const elevationClass = formatElevation(elevation, 2)
  const todayIso = getTodayIso()
  const currentYearIso = todayIso.slice(0, 4)
  const currentMonthIso = todayIso.slice(0, 7)

  const selectedList: string[] = Array.isArray(rawValue)
    ? rawValue
    : typeof rawValue === 'string' && rawValue !== ''
      ? [rawValue]
      : []

  const sortedRange = range && selectedList.length === 2 ? [...selectedList].sort() : null

  function getPreviewDayOfMonth(): number | undefined {
    if (type !== 'date' || isArrayMode) {
      return undefined
    }
    const first = selectedList[0]
    if (!first) {
      return undefined
    }
    const dayPart = Number(first.split('-')[2])
    return Number.isFinite(dayPart) && dayPart >= 1 && dayPart <= 31 ? dayPart : undefined
  }

  function emitPreview(year: number, month: number): void {
    onPreview?.(year, month, getPreviewDayOfMonth())
  }

  function resetPreview(): void {
    const nextAnchor = parsePreviewAnchor(rawValue, fallbackViewDate)
    setActiveView(type)
    setPreviewYear(nextAnchor.year)
    setPreviewMonth(nextAnchor.month)
  }

  useImperativeHandle(actionsRef, () => ({ resetPreview }))

  function isSelected(iso: string): boolean {
    return selectedList.includes(iso)
  }

  function isInRange(iso: string): boolean {
    if (!sortedRange) {
      return false
    }
    const [start, end] = sortedRange
    return Boolean(start && end && iso > start && iso < end)
  }

  function commitSelection(iso: string): void {
    if (readonly || !isDateAllowed(iso, min, max, allowedDates)) {
      return
    }

    if (range) {
      const current = Array.isArray(rawValue) ? rawValue : []
      if (current.length === 0 || current.length >= 2) {
        setRawValue([iso])
      } else {
        const first = current[0] ?? iso
        const next = first <= iso ? [first, iso] : [iso, first]
        setRawValue(next)
      }
      return
    }

    if (multiple) {
      const current = Array.isArray(rawValue) ? rawValue : []
      const next = current.includes(iso)
        ? current.filter((item) => item !== iso)
        : [...current, iso].sort()
      setRawValue(next)
      return
    }

    setRawValue(iso)
  }

  function stepMonth(delta: number): void {
    let nextMonth = previewMonth + delta
    let nextYear = previewYear
    if (nextMonth < 1) {
      nextMonth = 12
      nextYear -= 1
    } else if (nextMonth > 12) {
      nextMonth = 1
      nextYear += 1
    }
    setPreviewYear(nextYear)
    setPreviewMonth(nextMonth)
    emitPreview(nextYear, nextMonth)
  }

  function stepYear(delta: number): void {
    const nextYear = previewYear + delta
    setPreviewYear(nextYear)
    emitPreview(nextYear, previewMonth)
  }

  function handleYearClick(year: number): void {
    const yearStr = String(year)
    if (type === 'year') {
      commitSelection(yearStr)
      return
    }
    setPreviewYear(year)
    emitPreview(year, previewMonth)
    setActiveView('month')
  }

  function handleMonthClick(monthKey: MonthKey): void {
    const monthStr = `${previewYear}-${monthKey}`
    if (type === 'month') {
      commitSelection(monthStr)
      return
    }
    const nextMonth = Number(monthKey)
    setPreviewMonth(nextMonth)
    emitPreview(previewYear, nextMonth)
    setActiveView('date')
  }

  function renderTitleText(): string {
    if (multiple) {
      return selectedList.length > 0
        ? `${selectedList.length}${locale.datePickerSelected}`
        : locale.datePickerHint
    }

    if (range) {
      if (selectedList.length === 2) {
        const sorted = [...selectedList].sort()
        return `${sorted[0]} ~ ${sorted[1]}`
      }
      if (selectedList.length === 1) {
        return selectedList[0] ?? ''
      }
      return locale.datePickerHint
    }

    const first = selectedList[0]
    if (!first) {
      return type === 'year'
        ? locale.datePickerYearHint
        : type === 'month'
          ? locale.datePickerMonthHint
          : locale.datePickerHint
    }

    if (type === 'year') {
      return first
    }

    if (type === 'month') {
      const monthPart = (first.split('-')[1] ?? '01') as MonthKey
      return locale.datePickerMonthDict[monthPart]?.name ?? first
    }

    const parts = first.split('-')
    const y = Number(parts[0])
    const m = (parts[1] ?? '01') as MonthKey
    const d = parts[2] ?? '01'
    const week = String(getWeekday(y, Number(m), Number(d))) as WeekKey
    const monthName = locale.datePickerMonthDict[m]?.name ?? m
    const weekName = locale.datePickerWeekDict[week]?.name ?? ''
    if (locale.datePickerFormatTitle) {
      return locale.datePickerFormatTitle({
        year: String(y),
        month: m,
        day: d,
        week,
        monthName,
        weekName,
      })
    }
    return `${weekName}, ${monthName} ${Number(d)}`
  }

  const normalizedFirstDay = ((firstDayOfWeek % 7) + 7) % 7
  const weekOrder: WeekKey[] = Array.from(
    { length: 7 },
    (_, i) => String((normalizedFirstDay + i) % 7) as WeekKey,
  )

  const daysInMonth = getDaysInMonth(previewYear, previewMonth)
  const firstWeekday = getWeekday(previewYear, previewMonth, 1)
  const leadingBlanks = (firstWeekday - normalizedFirstDay + 7) % 7
  const currentMonthKey = pad2(previewMonth) as MonthKey
  const currentMonthLabel = locale.datePickerMonthDict[currentMonthKey]?.name ?? currentMonthKey

  const minYear = Math.min(previewYear - 40, CURRENT_YEAR - 50)
  const maxYear = Math.max(previewYear + 40, CURRENT_YEAR + 50)
  const years = Array.from({ length: maxYear - minYear + 1 }, (_, i) => minYear + i)

  const hintText =
    hint ??
    (activeView === 'year'
      ? locale.datePickerYearHint
      : activeView === 'month'
        ? locale.datePickerMonthHint
        : locale.datePickerHint)

  return (
    <div
      {...rest}
      ref={ref}
      data-type={type}
      data-view={activeView}
      className={cn(styles.root, elevationClass, classNames?.root, className)}
    >
      {showTitle && (
        <div className={cn(styles.title, classNames?.title)}>
          <div className="flex items-center justify-between gap-2">
            <span className={styles.hint}>{hintText}</span>
            <button
              type="button"
              data-active={activeView === 'year' ? '' : undefined}
              onClick={() => setActiveView(activeView === 'year' ? type : 'year')}
              className={styles.yearButton}
            >
              {previewYear}
            </button>
          </div>
          <div className={cn(styles.dateText, range && 'text-[20px] leading-7')}>
            {renderTitleText()}
          </div>
        </div>
      )}

      <div
        key={activeView}
        className={cn(
          styles.body,
          'transition-[opacity,scale] duration-300 ease-standard starting:opacity-0 starting:scale-[0.98]',
          classNames?.body,
        )}
      >
        {activeView === 'date' && (
          <>
            <div className={styles.header}>
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => stepMonth(-1)}
                className={styles.headerArrow}
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                onClick={() => setActiveView('month')}
                className={styles.headerLabel}
              >
                {`${currentMonthLabel} ${previewYear}`}
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => stepMonth(1)}
                className={styles.headerArrow}
              >
                <ChevronRightIcon />
              </button>
            </div>

            <div className={styles.weekRow} role="row">
              {weekOrder.map((weekKey) => (
                <div key={weekKey} className={styles.weekCell} role="columnheader">
                  {locale.datePickerWeekDict[weekKey]?.abbr}
                </div>
              ))}
            </div>

            <div className={styles.dayGrid} role="grid">
              {Array.from({ length: leadingBlanks }, (_, idx) => (
                <div key={`blank-${idx}`} className={styles.dayCell} aria-hidden="true" />
              ))}
              {Array.from({ length: daysInMonth }, (_, idx) => {
                const day = idx + 1
                const iso = `${previewYear}-${currentMonthKey}-${pad2(day)}`
                const disabled = !isDateAllowed(iso, min, max, allowedDates)
                const selected = isSelected(iso)
                const inRange = isInRange(iso)
                const isToday = showCurrent && iso === todayIso
                return (
                  <div key={iso} className={styles.dayCell}>
                    <button
                      type="button"
                      disabled={disabled}
                      aria-label={iso}
                      aria-pressed={selected}
                      data-date={iso}
                      data-today={isToday ? '' : undefined}
                      data-current={isToday ? '' : undefined}
                      data-selected={selected ? '' : undefined}
                      data-in-range={inRange ? '' : undefined}
                      data-disabled={disabled ? '' : undefined}
                      onClick={() => commitSelection(iso)}
                      className={styles.dayButton}
                    >
                      {day}
                    </button>
                  </div>
                )
              })}
            </div>
          </>
        )}

        {activeView === 'month' && (
          <>
            <div className={styles.header}>
              <button
                type="button"
                aria-label="Previous year"
                onClick={() => stepYear(-1)}
                className={styles.headerArrow}
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                onClick={() => setActiveView('year')}
                className={styles.headerLabel}
              >
                {previewYear}
              </button>
              <button
                type="button"
                aria-label="Next year"
                onClick={() => stepYear(1)}
                className={styles.headerArrow}
              >
                <ChevronRightIcon />
              </button>
            </div>

            <div className={styles.monthGrid}>
              {MONTH_KEYS.map((monthKey) => {
                const iso = `${previewYear}-${monthKey}`
                const disabled = !isMonthAllowed(iso, type, min, max, allowedDates)
                const selected = isSelected(iso)
                const inRange = isInRange(iso)
                const isCurrent = showCurrent && iso === currentMonthIso
                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={disabled}
                    aria-pressed={selected}
                    data-month={iso}
                    data-current={isCurrent ? '' : undefined}
                    data-selected={selected ? '' : undefined}
                    data-in-range={inRange ? '' : undefined}
                    data-disabled={disabled ? '' : undefined}
                    onClick={() => handleMonthClick(monthKey)}
                    className={styles.monthButton}
                  >
                    {locale.datePickerMonthDict[monthKey]?.abbr ?? monthKey}
                  </button>
                )
              })}
            </div>
          </>
        )}

        {activeView === 'year' && (
          <div className={styles.yearGrid}>
            {years.map((year) => {
              const iso = String(year)
              const disabled = !isYearAllowed(iso, type, min, max, allowedDates)
              const selected = isSelected(iso)
              const inRange = isInRange(iso)
              const isCurrent = showCurrent && iso === currentYearIso
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={disabled}
                  aria-pressed={selected}
                  data-year={iso}
                  data-current={isCurrent ? '' : undefined}
                  data-selected={selected ? '' : undefined}
                  data-in-range={inRange ? '' : undefined}
                  data-disabled={disabled ? '' : undefined}
                  onClick={() => handleYearClick(year)}
                  className={styles.yearOption}
                >
                  {year}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {actions !== undefined && actions !== null && actions !== false && (
        <div className={cn(styles.actions, classNames?.actions)}>{actions}</div>
      )}
    </div>
  )
}
