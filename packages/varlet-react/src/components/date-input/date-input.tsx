import { Popover as BasePopover } from '@base-ui/react/popover'
import type { PopoverRootChangeEventDetails } from '@base-ui/react/popover'
import { useId, useRef, useState } from 'react'
import type { ButtonHTMLAttributes, MouseEvent, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { usePortalContainer } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { DatePicker } from '../date-picker'
import type { DatePickerType } from '../date-picker'
import { FieldDecorator } from '../field-decorator'
import type { FieldSize, FieldVariant } from '../field-decorator'
import { useFormContext } from '../form/form-context'
import type { AllowedTimeConfig } from '../time-picker'
import { getDateInputStyles } from './date-input.styles'

export type { AllowedTimeConfig, DatePickerType, FieldSize, FieldVariant }

/**
 * Range endpoint position passed to `DateInput`'s `allowedTimes` callback.
 */
export type DateInputRangePosition = 'start' | 'end'

/**
 * Callback returning per-unit time allow-list predicates for a given date (`YYYY-MM-DD`).
 */
export type DateInputAllowedTimes = (
  date: string,
  position?: DateInputRangePosition,
) => AllowedTimeConfig

/**
 * Selection granularity mode for `DateInput`.
 */
export type DateInputType = 'year' | 'month' | 'date' | 'datetime'

/**
 * Supported value type when reading or emitting values from `DateInput`.
 */
export type DateInputValue = string | number | Date

/**
 * Output value format for `DateInput`. When omitted, formatted strings are emitted.
 */
export type DateInputValueFormat = 'timestamp' | 'date'

export interface DateInputClassNames {
  /** Custom class name for the outer root container. */
  root?: string
  /** Custom class name for the field wrapper. */
  wrapper?: string
  /** Custom class name for the floating label element. */
  label?: string
  /** Custom class name for the popover popup container. */
  popup?: string
  /** Custom class name for the hint or error message element. */
  message?: string
}

export interface DateInputProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  | 'value'
  | 'defaultValue'
  | 'type'
  | 'prefix'
  | 'onChange'
  | 'className'
  | 'id'
  | 'name'
  | 'disabled'
> {
  /**
   * Controlled value (ISO string, timestamp number, or `Date`), or an array when `multiple` or `range` is `true`.
   */
  value?: DateInputValue | DateInputValue[]
  /**
   * Initial uncontrolled value.
   */
  defaultValue?: DateInputValue | DateInputValue[]
  /**
   * Callback fired whenever the selected date value changes.
   */
  onValueChange?: (value: DateInputValue | DateInputValue[]) => void
  /**
   * Material Design 3 field visual style.
   * @default 'standard'
   */
  variant?: FieldVariant
  /**
   * Field height and font-size preset.
   * @default 'normal'
   */
  size?: FieldSize
  /**
   * Floating MD3 label rendered inside the field control.
   */
  label?: ReactNode
  /**
   * Placeholder text shown when empty.
   */
  placeholder?: string
  /**
   * Helper text rendered below the field when there is no `errorMessage`.
   */
  hint?: ReactNode
  /**
   * Validation error message rendered below the field with danger styling.
   */
  errorMessage?: ReactNode
  /**
   * Content rendered before the display value inside the field wrapper.
   */
  prefix?: ReactNode
  /**
   * Custom content rendered after the value. Defaults to a calendar icon.
   */
  suffix?: ReactNode
  /**
   * Shows an inline clear button when a value is selected and interactive.
   * @default false
   */
  clearable?: boolean
  /**
   * Disables user interaction. Also inherited from parent `<Form disabled>`.
   * @default false
   */
  disabled?: boolean
  /**
   * Makes the field read-only. Also inherited from parent `<Form readOnly>`.
   * @default false
   */
  readOnly?: boolean
  /**
   * Marks the field as required with an asterisk on the label.
   * @default false
   */
  required?: boolean
  /**
   * Selection granularity mode (`'year'`, `'month'`, `'date'`, or `'datetime'`).
   * @default 'date'
   */
  type?: DateInputType
  /**
   * Custom display format pattern supporting `YYYY`, `YY`, `MM`, `M`, `DD`, `D`, `HH`, `H`, `mm`, `m`, `ss`, `s`, and `[literal]` escapes.
   * When omitted, the default display format for `type` is used.
   */
  format?: string
  /**
   * Format of emitted values (`'timestamp'` emits Unix ms numbers, `'date'` emits `Date` instances).
   * When omitted, formatted strings (`YYYY`, `YYYY-MM`, `YYYY-MM-DD`, `YYYY-MM-DD HH:mm:ss`) are emitted.
   */
  valueFormat?: DateInputValueFormat
  /**
   * Whether to include seconds when `type="datetime"`.
   * @default true
   */
  useSeconds?: boolean
  /**
   * Enables selecting a `[start, end]` range.
   * @default false
   */
  range?: boolean
  /**
   * Enables selecting multiple dates.
   * @default false
   */
  multiple?: boolean
  /**
   * Separator inserted between formatted values in `multiple` mode.
   * @default ', '
   */
  separator?: string
  /**
   * Separator inserted between start and end values in `range` mode.
   * @default ' ~ '
   */
  rangeSeparator?: string
  /**
   * Minimum selectable ISO string passed to `<DatePicker>`.
   */
  min?: string
  /**
   * Maximum selectable ISO string passed to `<DatePicker>`.
   */
  max?: string
  /**
   * Custom predicate controlling whether an ISO date is selectable.
   */
  allowedDates?: (date: string) => boolean
  /**
   * Custom callback returning allowed hour/minute/second predicates for a given date (`YYYY-MM-DD`) in `datetime` mode.
   */
  allowedTimes?: DateInputAllowedTimes
  /**
   * First day of week (`0` = Sunday).
   * @default 0
   */
  firstDayOfWeek?: number
  /**
   * Closes the popover automatically after completing selection.
   * Defaults to `true` for single non-datetime selection and range completion, `false` for `multiple` and `datetime`.
   */
  closeOnSelect?: boolean
  /**
   * Identifies the control when submitting a form.
   */
  name?: string
  /**
   * HTML id applied to the trigger button.
   */
  id?: string
  /**
   * Callback fired when the clear button is clicked.
   */
  onClear?: () => void
  /**
   * Custom class name merged onto the root element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: DateInputClassNames
  /**
   * Native React 19 ref to the trigger `<button>` element.
   */
  ref?: Ref<HTMLButtonElement>
}

interface DateTimeParts {
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
}

const HOURS = Array.from({ length: 24 }, (_, i) => i)
const MINUTES_OR_SECONDS = Array.from({ length: 60 }, (_, i) => i)
const DATE_TIME_RE =
  /^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?(?:[T ](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?$/
const FORMAT_TOKEN_RE = /\[([^\]]+)\]|YYYY|YY|MM|M|DD|D|HH|H|mm|m|ss|s/g

function pad2(num: number): string {
  return String(num).padStart(2, '0')
}

function formatWithTokens(parts: DateTimeParts, pattern: string): string {
  return pattern.replace(FORMAT_TOKEN_RE, (token, escaped: string | undefined) => {
    if (escaped !== undefined) {
      return escaped
    }
    switch (token) {
      case 'YYYY':
        return String(parts.year).padStart(4, '0')
      case 'YY':
        return String(parts.year % 100).padStart(2, '0')
      case 'MM':
        return pad2(parts.month)
      case 'M':
        return String(parts.month)
      case 'DD':
        return pad2(parts.day)
      case 'D':
        return String(parts.day)
      case 'HH':
        return pad2(parts.hour)
      case 'H':
        return String(parts.hour)
      case 'mm':
        return pad2(parts.minute)
      case 'm':
        return String(parts.minute)
      case 'ss':
        return pad2(parts.second)
      case 's':
        return String(parts.second)
      default:
        return token
    }
  })
}

function isTimePartAllowed(
  allowed: AllowedTimeConfig | undefined,
  unit: 'hour' | 'minute' | 'second',
  value: number,
): boolean {
  if (!allowed) {
    return true
  }
  if (unit === 'hour') {
    return allowed.hours ? allowed.hours(value) : true
  }
  if (unit === 'minute') {
    return allowed.minutes ? allowed.minutes(value) : true
  }
  return allowed.seconds ? allowed.seconds(value) : true
}

function isPartsTimeAllowed(
  parts: DateTimeParts,
  allowed: AllowedTimeConfig | undefined,
  useSeconds: boolean,
): boolean {
  if (!allowed) {
    return true
  }
  if (allowed.hours && !allowed.hours(parts.hour)) {
    return false
  }
  if (allowed.minutes && !allowed.minutes(parts.minute)) {
    return false
  }
  if (useSeconds && allowed.seconds && !allowed.seconds(parts.second)) {
    return false
  }
  return true
}

function resolveAllowedTime(
  base: DateTimeParts,
  allowed: AllowedTimeConfig | undefined,
  useSeconds: boolean,
): DateTimeParts | null {
  if (!allowed || isPartsTimeAllowed(base, allowed, useSeconds)) {
    return base
  }
  const hourCandidates = [base.hour, ...HOURS.filter((h) => h !== base.hour)]
  for (const hour of hourCandidates) {
    if (allowed.hours && !allowed.hours(hour)) {
      continue
    }
    const minuteCandidates = [base.minute, ...MINUTES_OR_SECONDS.filter((m) => m !== base.minute)]
    for (const minute of minuteCandidates) {
      if (allowed.minutes && !allowed.minutes(minute)) {
        continue
      }
      if (!useSeconds) {
        return { ...base, hour, minute, second: 0 }
      }
      const secondCandidates = [base.second, ...MINUTES_OR_SECONDS.filter((s) => s !== base.second)]
      for (const second of secondCandidates) {
        if (!allowed.seconds || allowed.seconds(second)) {
          return { ...base, hour, minute, second }
        }
      }
    }
  }
  return null
}

function partsFromDate(date: Date): DateTimeParts | null {
  if (Number.isNaN(date.getTime())) {
    return null
  }
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    hour: date.getHours(),
    minute: date.getMinutes(),
    second: date.getSeconds(),
  }
}

function parseDateTimeParts(value: DateInputValue | undefined): DateTimeParts | null {
  if (value === undefined || value === null || value === '') {
    return null
  }
  if (value instanceof Date) {
    return partsFromDate(value)
  }
  if (typeof value === 'number') {
    return partsFromDate(new Date(value))
  }
  const trimmed = value.trim()
  const match = DATE_TIME_RE.exec(trimmed)
  if (match) {
    return {
      year: Number(match[1]),
      month: match[2] ? Number(match[2]) : 1,
      day: match[3] ? Number(match[3]) : 1,
      hour: match[4] ? Number(match[4]) : 0,
      minute: match[5] ? Number(match[5]) : 0,
      second: match[6] ? Number(match[6]) : 0,
    }
  }
  return partsFromDate(new Date(trimmed))
}

function getDefaultTodayParts(): DateTimeParts {
  const now = new Date()
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
    hour: 0,
    minute: 0,
    second: 0,
  }
}

function formatPickerString(parts: DateTimeParts, pickerType: DatePickerType): string {
  if (pickerType === 'year') {
    return String(parts.year)
  }
  if (pickerType === 'month') {
    return `${parts.year}-${pad2(parts.month)}`
  }
  return `${parts.year}-${pad2(parts.month)}-${pad2(parts.day)}`
}

function formatDisplayString(
  parts: DateTimeParts,
  type: DateInputType,
  useSeconds: boolean,
  format?: string,
): string {
  if (format) {
    return formatWithTokens(parts, format)
  }
  if (type === 'year') {
    return String(parts.year)
  }
  if (type === 'month') {
    return `${parts.year}-${pad2(parts.month)}`
  }
  const datePart = `${parts.year}-${pad2(parts.month)}-${pad2(parts.day)}`
  if (type === 'datetime') {
    const timePart = useSeconds
      ? `${pad2(parts.hour)}:${pad2(parts.minute)}:${pad2(parts.second)}`
      : `${pad2(parts.hour)}:${pad2(parts.minute)}`
    return `${datePart} ${timePart}`
  }
  return datePart
}

function partsToDate(parts: DateTimeParts): Date {
  return new Date(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second, 0)
}

function toExternalValue(
  parts: DateTimeParts,
  type: DateInputType,
  valueFormat: DateInputValueFormat | undefined,
  useSeconds: boolean,
): DateInputValue {
  if (valueFormat === 'timestamp') {
    return partsToDate(parts).getTime()
  }
  if (valueFormat === 'date') {
    return partsToDate(parts)
  }
  return formatDisplayString(parts, type, useSeconds)
}

function serializeHiddenValue(value: DateInputValue | DateInputValue[]): string {
  const list = Array.isArray(value) ? value : [value]
  return list.map((item) => (item instanceof Date ? item.toISOString() : String(item))).join(',')
}

function CalendarIcon({ className }: { className: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M5 1.75v2.5M11 1.75v2.5M2 6.5h12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ClearIcon(): ReactNode {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

interface TimeSelectGroupProps {
  labelPrefix: string
  parts: DateTimeParts
  useSeconds: boolean
  disabled: boolean
  allowedTime?: AllowedTimeConfig
  selectClassName: string
  groupClassName: string
  separatorClassName: string
  onChange: (next: DateTimeParts) => void
}

function TimeSelectGroup({
  labelPrefix,
  parts,
  useSeconds,
  disabled,
  allowedTime,
  selectClassName,
  groupClassName,
  separatorClassName,
  onChange,
}: TimeSelectGroupProps): ReactNode {
  return (
    <div className={groupClassName}>
      <select
        aria-label={`${labelPrefix} hour`}
        disabled={disabled}
        value={parts.hour}
        onChange={(event) => onChange({ ...parts, hour: Number(event.target.value) })}
        className={selectClassName}
      >
        {HOURS.map((h) => (
          <option key={h} value={h} disabled={!isTimePartAllowed(allowedTime, 'hour', h)}>
            {pad2(h)}
          </option>
        ))}
      </select>
      <span className={separatorClassName} aria-hidden="true">
        :
      </span>
      <select
        aria-label={`${labelPrefix} minute`}
        disabled={disabled}
        value={parts.minute}
        onChange={(event) => onChange({ ...parts, minute: Number(event.target.value) })}
        className={selectClassName}
      >
        {MINUTES_OR_SECONDS.map((m) => (
          <option key={m} value={m} disabled={!isTimePartAllowed(allowedTime, 'minute', m)}>
            {pad2(m)}
          </option>
        ))}
      </select>
      {useSeconds && (
        <>
          <span className={separatorClassName} aria-hidden="true">
            :
          </span>
          <select
            aria-label={`${labelPrefix} second`}
            disabled={disabled}
            value={parts.second}
            onChange={(event) => onChange({ ...parts, second: Number(event.target.value) })}
            className={selectClassName}
          >
            {MINUTES_OR_SECONDS.map((s) => (
              <option key={s} value={s} disabled={!isTimePartAllowed(allowedTime, 'second', s)}>
                {pad2(s)}
              </option>
            ))}
          </select>
        </>
      )}
    </div>
  )
}

export function DateInput({
  value,
  defaultValue,
  onValueChange,
  variant = 'standard',
  size = 'normal',
  label,
  placeholder,
  hint,
  errorMessage,
  prefix,
  suffix,
  clearable = false,
  disabled = false,
  readOnly = false,
  required = false,
  type = 'date',
  format,
  valueFormat,
  useSeconds = true,
  range = false,
  multiple = false,
  separator = ', ',
  rangeSeparator = ' ~ ',
  min,
  max,
  allowedDates,
  allowedTimes,
  firstDayOfWeek = 0,
  closeOnSelect,
  name,
  id,
  onClear,
  onFocus,
  onBlur,
  'aria-invalid': ariaInvalid,
  className,
  classNames,
  ref,
  ...rest
}: DateInputProps): ReactNode {
  const generatedId = useId()
  const portalContainer = usePortalContainer()
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const lastCloseReasonRef = useRef<string | undefined>(undefined)
  const formContext = useFormContext()
  const isDatetime = type === 'datetime'
  const isMultiple = multiple && !isDatetime
  const isArrayMode = isMultiple || range
  const pickerType: DatePickerType = isDatetime ? 'date' : type

  const [rawValue, setRawValue] = useControllableState<DateInputValue | DateInputValue[]>({
    value,
    defaultValue: defaultValue ?? (isArrayMode ? [] : ''),
    onChange: onValueChange,
  })
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [isFocused, setIsFocused] = useState<boolean>(false)

  const inputId = id ?? generatedId
  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const hasError =
    errorMessage !== undefined &&
    errorMessage !== null &&
    errorMessage !== false &&
    errorMessage !== ''
  const hasLabel = label !== undefined && label !== null && label !== false && label !== ''

  const parsedPartsList: DateTimeParts[] = Array.isArray(rawValue)
    ? rawValue.map(parseDateTimeParts).filter((item): item is DateTimeParts => item !== null)
    : (() => {
        const single = parseDateTimeParts(rawValue)
        return single ? [single] : []
      })()

  const pickerValue: string | string[] = isArrayMode
    ? parsedPartsList.map((parts) => formatPickerString(parts, pickerType))
    : parsedPartsList[0]
      ? formatPickerString(parsedPartsList[0], pickerType)
      : ''

  const pickerMin = isDatetime && min ? min.split(/[T ]/)[0] : min
  const pickerMax = isDatetime && max ? max.split(/[T ]/)[0] : max

  const displayText = (() => {
    if (parsedPartsList.length === 0) {
      return ''
    }
    if (isArrayMode) {
      if (range) {
        const sorted = [...parsedPartsList].sort(
          (a, b) => partsToDate(a).getTime() - partsToDate(b).getTime(),
        )
        const formatted = sorted.map((p) => formatDisplayString(p, type, useSeconds, format))
        return formatted.length === 2
          ? `${formatted[0]}${rangeSeparator}${formatted[1]}`
          : (formatted[0] ?? '')
      }
      return parsedPartsList
        .map((p) => formatDisplayString(p, type, useSeconds, format))
        .join(separator)
    }
    return formatDisplayString(parsedPartsList[0], type, useSeconds, format)
  })()

  const hasValue = displayText.length > 0
  const isFloating = hasLabel && (isOpen || isFocused || hasValue)
  const hidePlaceholder = hasLabel && !isFloating && !hasValue
  const showClearButton = clearable && hasValue && !isDisabled && !isReadOnly
  const shouldCloseOnSelect = closeOnSelect ?? (!isMultiple && !isDatetime)
  const styles = getDateInputStyles(size)

  function setTriggerRef(node: HTMLButtonElement | null): void {
    triggerRef.current = node
    if (typeof ref === 'function') {
      ref(node)
    } else if (ref) {
      ;(ref as { current: HTMLButtonElement | null }).current = node
    }
  }

  function handleControlClick(event: MouseEvent<HTMLDivElement>): void {
    if (isDisabled || isReadOnly) {
      return
    }
    const target = event.target
    if (target instanceof Element && target.closest('button')) {
      return
    }
    triggerRef.current?.click()
  }

  function handleClear(event: MouseEvent<HTMLButtonElement>): void {
    event.stopPropagation()
    setRawValue(isArrayMode ? [] : '')
    onClear?.()
  }

  function handleOpenChange(nextOpen: boolean, eventDetails: PopoverRootChangeEventDetails): void {
    if (isDisabled || isReadOnly) {
      return
    }
    if (nextOpen) {
      lastCloseReasonRef.current = undefined
    } else {
      lastCloseReasonRef.current = eventDetails.reason
      if (eventDetails.reason === 'outside-press' || eventDetails.reason === 'focus-out') {
        setIsFocused(false)
        if (document.activeElement === triggerRef.current) {
          triggerRef.current?.blur()
        }
      }
    }
    setIsOpen(nextOpen)
  }

  function emitPartsList(nextList: DateTimeParts[]): void {
    if (isArrayMode) {
      setRawValue(nextList.map((p) => toExternalValue(p, type, valueFormat, useSeconds)))
      return
    }
    const first = nextList[0]
    setRawValue(first ? toExternalValue(first, type, valueFormat, useSeconds) : '')
  }

  function handlePickerChange(nextValue: string | string[]): void {
    if (Array.isArray(nextValue)) {
      const nextParts = nextValue
        .map((dateStr, index) => {
          const parsed = parseDateTimeParts(dateStr)
          if (!parsed) {
            return null
          }
          const existing = parsedPartsList[index]
          const merged =
            isDatetime && existing
              ? {
                  ...parsed,
                  hour: existing.hour,
                  minute: existing.minute,
                  second: existing.second,
                }
              : parsed
          if (isDatetime && allowedTimes) {
            const position: DateInputRangePosition | undefined = range
              ? index === 0
                ? 'start'
                : 'end'
              : undefined
            return resolveAllowedTime(
              merged,
              allowedTimes(formatPickerString(merged, 'date'), position),
              useSeconds,
            )
          }
          return merged
        })
        .filter((item): item is DateTimeParts => item !== null)
      if (range && nextValue.length === 2 && nextParts.length < 2) {
        return
      }
      emitPartsList(nextParts)

      if (shouldCloseOnSelect && range && nextParts.length === 2) {
        setIsOpen(false)
      }
      return
    }

    const parsed = parseDateTimeParts(nextValue)
    if (!parsed) {
      setRawValue('')
      return
    }
    const existing = parsedPartsList[0]
    const merged: DateTimeParts =
      isDatetime && existing
        ? {
            ...parsed,
            hour: existing.hour,
            minute: existing.minute,
            second: existing.second,
          }
        : parsed
    const resolved =
      isDatetime && allowedTimes
        ? resolveAllowedTime(merged, allowedTimes(formatPickerString(merged, 'date')), useSeconds)
        : merged
    if (!resolved) {
      return
    }
    emitPartsList([resolved])

    if (shouldCloseOnSelect && !isMultiple) {
      setIsOpen(false)
    }
  }

  function handleSingleTimeChange(next: DateTimeParts): void {
    if (
      allowedTimes &&
      !isPartsTimeAllowed(next, allowedTimes(formatPickerString(next, 'date')), useSeconds)
    ) {
      return
    }
    emitPartsList([next])
  }

  function handleRangeTimeChange(index: 0 | 1, next: DateTimeParts): void {
    if (parsedPartsList.length < 2) {
      return
    }
    if (allowedTimes) {
      const position: DateInputRangePosition = index === 0 ? 'start' : 'end'
      if (
        !isPartsTimeAllowed(
          next,
          allowedTimes(formatPickerString(next, 'date'), position),
          useSeconds,
        )
      ) {
        return
      }
    }
    const updated: DateTimeParts[] = [...parsedPartsList]
    updated[index] = next
    updated.sort((a, b) => partsToDate(a).getTime() - partsToDate(b).getTime())
    emitPartsList(updated)
  }

  const clearButtonNode = showClearButton ? (
    <button type="button" aria-label="Clear" onClick={handleClear} className={styles.clearButton}>
      <ClearIcon />
    </button>
  ) : null

  const trailingIcon =
    suffix !== undefined ? suffix : <CalendarIcon className={styles.calendarIcon} />

  const suffixNode = clearButtonNode ? (
    <span className={styles.suffixGroup}>
      {clearButtonNode}
      {trailingIcon}
    </span>
  ) : (
    trailingIcon
  )

  const singleParts = parsedPartsList[0] ?? getDefaultTodayParts()
  const startParts = parsedPartsList[0] ?? getDefaultTodayParts()
  const endParts = parsedPartsList[1] ?? getDefaultTodayParts()
  const singleAllowedTime =
    isDatetime && !range && allowedTimes
      ? allowedTimes(formatPickerString(singleParts, 'date'))
      : undefined
  const startAllowedTime =
    isDatetime && range && allowedTimes
      ? allowedTimes(formatPickerString(startParts, 'date'), 'start')
      : undefined
  const endAllowedTime =
    isDatetime && range && allowedTimes
      ? allowedTimes(formatPickerString(endParts, 'date'), 'end')
      : undefined

  const datetimeActionsNode = isDatetime ? (
    <div className={styles.datetimePanel}>
      {range ? (
        <div className={styles.datetimeRangeRow}>
          <TimeSelectGroup
            labelPrefix="Start"
            parts={startParts}
            useSeconds={useSeconds}
            disabled={isDisabled || isReadOnly || parsedPartsList.length < 2}
            allowedTime={startAllowedTime}
            selectClassName={styles.timeSelect}
            groupClassName={styles.timeGroup}
            separatorClassName={styles.timeSeparator}
            onChange={(next) => handleRangeTimeChange(0, next)}
          />
          <span className={styles.rangeArrow} aria-hidden="true">
            →
          </span>
          <TimeSelectGroup
            labelPrefix="End"
            parts={endParts}
            useSeconds={useSeconds}
            disabled={isDisabled || isReadOnly || parsedPartsList.length < 2}
            allowedTime={endAllowedTime}
            selectClassName={styles.timeSelect}
            groupClassName={styles.timeGroup}
            separatorClassName={styles.timeSeparator}
            onChange={(next) => handleRangeTimeChange(1, next)}
          />
        </div>
      ) : (
        <div className={styles.datetimeRow}>
          <TimeSelectGroup
            labelPrefix="Time"
            parts={singleParts}
            useSeconds={useSeconds}
            disabled={isDisabled || isReadOnly}
            allowedTime={singleAllowedTime}
            selectClassName={styles.timeSelect}
            groupClassName={styles.timeGroup}
            separatorClassName={styles.timeSeparator}
            onChange={handleSingleTimeChange}
          />
        </div>
      )}
    </div>
  ) : undefined

  return (
    <BasePopover.Root open={isOpen && !isDisabled && !isReadOnly} onOpenChange={handleOpenChange}>
      <FieldDecorator
        variant={variant}
        size={size}
        label={label}
        htmlFor={inputId}
        required={required}
        focused={isOpen || isFocused}
        floating={isFloating}
        disabled={isDisabled}
        readOnly={isReadOnly}
        invalid={hasError}
        prefix={prefix}
        suffix={suffixNode}
        hint={hint}
        errorMessage={errorMessage}
        onControlClick={handleControlClick}
        className={className}
        classNames={{
          root: classNames?.root,
          wrapper: classNames?.wrapper,
          label: classNames?.label,
          message: classNames?.message,
        }}
      >
        <BasePopover.Trigger
          {...rest}
          id={inputId}
          ref={setTriggerRef}
          disabled={isDisabled}
          aria-invalid={hasError || ariaInvalid || undefined}
          onFocus={(event) => {
            setIsFocused(true)
            onFocus?.(event)
          }}
          onBlur={(event) => {
            setIsFocused(false)
            onBlur?.(event)
          }}
          className={styles.trigger}
        >
          <span
            className={cn(
              styles.value,
              !hasValue && styles.placeholder,
              hidePlaceholder && 'opacity-0',
            )}
          >
            {hasValue ? displayText : placeholder}
          </span>
        </BasePopover.Trigger>
        {name && <input type="hidden" name={name} value={serializeHiddenValue(rawValue)} />}
      </FieldDecorator>

      <BasePopover.Portal container={portalContainer ?? undefined}>
        <BasePopover.Positioner sideOffset={6} align="start" className={styles.positioner}>
          <BasePopover.Popup
            data-type={type}
            data-value-format={valueFormat}
            finalFocus={() => {
              const reason = lastCloseReasonRef.current
              if (reason === 'outside-press' || reason === 'focus-out') {
                return false
              }
              return true
            }}
            className={cn(styles.popup, classNames?.popup)}
          >
            <DatePicker
              type={pickerType}
              value={pickerValue}
              onValueChange={handlePickerChange}
              range={range}
              multiple={isMultiple}
              min={pickerMin}
              max={pickerMax}
              allowedDates={allowedDates}
              firstDayOfWeek={firstDayOfWeek}
              showTitle={!isDatetime}
              elevation={false}
              actions={datetimeActionsNode}
            />
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  )
}
