import { Popover as BasePopover } from '@base-ui/react/popover'
import { useId, useRef, useState } from 'react'
import type { MouseEvent, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { cn } from '../../utils/cn'
import { DatePicker } from '../date-picker'
import type { DatePickerType } from '../date-picker'
import { FieldDecorator } from '../field-decorator'
import type { FieldSize, FieldVariant } from '../field-decorator'
import { useFormContext } from '../form/form-context'
import { getDateInputStyles } from './date-input.styles'

export type { DatePickerType, FieldSize, FieldVariant }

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

export interface DateInputProps {
  /**
   * Controlled ISO date string (`YYYY-MM-DD`, `YYYY-MM`, or `YYYY`), or `string[]` when `multiple` or `range` is `true`.
   */
  value?: string | string[]
  /**
   * Initial uncontrolled value.
   */
  defaultValue?: string | string[]
  /**
   * Callback fired whenever the selected date value changes.
   */
  onValueChange?: (value: string | string[]) => void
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
   * Selection granularity mode passed to `<DatePicker>`.
   * @default 'date'
   */
  type?: DatePickerType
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
   * First day of week (`0` = Sunday).
   * @default 0
   */
  firstDayOfWeek?: number
  /**
   * Closes the popover automatically after completing selection.
   * Defaults to `true` for single selection and range completion, `false` for `multiple`.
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

function formatDisplayValue(value: string | string[], range: boolean, multiple: boolean): string {
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return ''
    }
    if (range) {
      const sorted = [...value].sort()
      return sorted.length === 2 ? `${sorted[0]} ~ ${sorted[1]}` : (sorted[0] ?? '')
    }
    if (multiple) {
      return value.join(', ')
    }
    return value[0] ?? ''
  }
  return value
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
  range = false,
  multiple = false,
  min,
  max,
  allowedDates,
  firstDayOfWeek = 0,
  closeOnSelect,
  name,
  id,
  onClear,
  className,
  classNames,
  ref,
}: DateInputProps): ReactNode {
  const generatedId = useId()
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const formContext = useFormContext()
  const isArrayMode = multiple || range
  const [rawValue, setRawValue] = useControllableState<string | string[]>({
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
  const displayText = formatDisplayValue(rawValue, range, multiple)
  const hasValue = displayText.length > 0
  const isFloating = hasLabel && (isOpen || isFocused || hasValue)
  const hidePlaceholder = hasLabel && !isFloating && !hasValue
  const showClearButton = clearable && hasValue && !isDisabled && !isReadOnly
  const shouldCloseOnSelect = closeOnSelect ?? !multiple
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

  function handlePickerChange(nextValue: string | string[]): void {
    setRawValue(nextValue)
    if (!shouldCloseOnSelect) {
      return
    }
    if (range) {
      if (Array.isArray(nextValue) && nextValue.length === 2) {
        setIsOpen(false)
      }
      return
    }
    if (!multiple) {
      setIsOpen(false)
    }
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

  return (
    <BasePopover.Root
      open={isOpen && !isDisabled && !isReadOnly}
      onOpenChange={(nextOpen) => {
        if (isDisabled || isReadOnly) {
          return
        }
        setIsOpen(nextOpen)
      }}
    >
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
          id={inputId}
          ref={setTriggerRef}
          disabled={isDisabled}
          aria-invalid={hasError || undefined}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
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
        {name && (
          <input
            type="hidden"
            name={name}
            value={Array.isArray(rawValue) ? rawValue.join(',') : rawValue}
          />
        )}
      </FieldDecorator>

      <BasePopover.Portal>
        <BasePopover.Positioner sideOffset={6} align="start" className={styles.positioner}>
          <BasePopover.Popup className={cn(styles.popup, classNames?.popup)}>
            <DatePicker
              type={type}
              value={rawValue}
              onValueChange={handlePickerChange}
              range={range}
              multiple={multiple}
              min={min}
              max={max}
              allowedDates={allowedDates}
              firstDayOfWeek={firstDayOfWeek}
              elevation={false}
            />
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  )
}
