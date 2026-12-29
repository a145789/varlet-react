import { Input as BaseInput } from '@base-ui/react/input'
import { useId } from 'react'
import type { ChangeEvent, HTMLInputTypeAttribute, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { cn } from '../../utils/cn'
import { useFormContext } from '../form/form-context'
import { getInputStyles } from './input.styles'
import type { InputSize, InputVariant } from './input.styles'

export type { InputSize, InputVariant }

export interface InputClassNames {
  /**
   * Custom class name for the outer root container.
   */
  root?: string
  /**
   * Custom class name for the bordered/underlined control wrapper.
   */
  wrapper?: string
  /**
   * Custom class name for the label element.
   */
  label?: string
  /**
   * Custom class name for the native `<input>` or `<textarea>` element.
   */
  input?: string
  /**
   * Custom class name for the clear button element.
   */
  clearButton?: string
  /**
   * Custom class name for the hint or error message element.
   */
  message?: string
}

export interface InputProps {
  /**
   * Controlled string value of the input.
   */
  value?: string
  /**
   * Initial string value when uncontrolled.
   * @default ''
   */
  defaultValue?: string
  /**
   * Callback fired whenever the input value changes.
   */
  onValueChange?: (value: string) => void
  /**
   * Material Design 3 input visual style.
   * @default 'standard'
   */
  variant?: InputVariant
  /**
   * Height and font-size preset.
   * @default 'normal'
   */
  size?: InputSize
  /**
   * Native HTML input `type` attribute (ignored when `textarea` is `true`).
   * @default 'text'
   */
  type?: HTMLInputTypeAttribute
  /**
   * Renders a multi-line `<textarea>` instead of a single-line `<input>`.
   * @default false
   */
  textarea?: boolean
  /**
   * Number of visible text lines when `textarea` is `true`.
   * @default 3
   */
  rows?: number
  /**
   * Optional label rendered above the input control.
   */
  label?: ReactNode
  /**
   * Placeholder text shown when the input is empty.
   */
  placeholder?: string
  /**
   * Helper text rendered below the input when there is no `errorMessage`.
   */
  hint?: ReactNode
  /**
   * Validation error message rendered below the input with danger styling.
   */
  errorMessage?: ReactNode
  /**
   * Shows an inline clear button when the input has a value and is interactive.
   * @default false
   */
  clearable?: boolean
  /**
   * Maximum character length enforced on the input control.
   */
  maxLength?: number
  /**
   * Displays the current character count (and `/maxLength` when set) below the input.
   * @default false
   */
  showCount?: boolean
  /**
   * Content rendered before the input element inside the wrapper.
   */
  prefix?: ReactNode
  /**
   * Content rendered after the input element (and clear button) inside the wrapper.
   */
  suffix?: ReactNode
  /**
   * Disables user interaction. Also inherited from parent `<Form disabled>`.
   * @default false
   */
  disabled?: boolean
  /**
   * Makes the input read-only. Also inherited from parent `<Form readOnly>`.
   * @default false
   */
  readOnly?: boolean
  /**
   * Marks the input as required and displays a required asterisk on the label.
   * @default false
   */
  required?: boolean
  /**
   * Identifies the control when submitting a form.
   */
  name?: string
  /**
   * HTML id applied to the native input or textarea element.
   */
  id?: string
  /**
   * Callback fired when the user clicks the clear button.
   */
  onClear?: () => void
  /**
   * Custom class name merged via `tailwind-merge` onto the root element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: InputClassNames
  /**
   * Native React 19 ref to the underlying `<input>` or `<textarea>` element.
   */
  ref?: Ref<HTMLInputElement | HTMLTextAreaElement>
}

function ClearIcon(): ReactNode {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function Input({
  value,
  defaultValue = '',
  onValueChange,
  variant = 'standard',
  size = 'normal',
  type = 'text',
  textarea = false,
  rows = 3,
  label,
  placeholder,
  hint,
  errorMessage,
  clearable = false,
  maxLength,
  showCount = false,
  prefix,
  suffix,
  disabled = false,
  readOnly = false,
  required = false,
  name,
  id,
  onClear,
  className,
  classNames,
  ref,
}: InputProps): ReactNode {
  const generatedId = useId()
  const formContext = useFormContext()
  const [currentValue, setValue] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  })

  const inputId = id ?? generatedId
  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const hasError =
    errorMessage !== undefined &&
    errorMessage !== null &&
    errorMessage !== false &&
    errorMessage !== ''
  const hasHint = hint !== undefined && hint !== null && hint !== false && hint !== ''
  const hasLabel = label !== undefined && label !== null && label !== false && label !== ''
  const showClearButton = clearable && currentValue.length > 0 && !isDisabled && !isReadOnly
  const showFooter = hasError || hasHint || showCount
  const styles = getInputStyles({ variant, size, textarea })

  function handleClear(): void {
    setValue('')
    onClear?.()
  }

  function handleTextareaChange(event: ChangeEvent<HTMLTextAreaElement>): void {
    setValue(event.target.value)
  }

  const countText =
    maxLength !== undefined ? `${currentValue.length}/${maxLength}` : `${currentValue.length}`

  return (
    <div
      className={cn('group/input', styles.root, classNames?.root, className)}
      data-disabled={isDisabled ? '' : undefined}
      data-readonly={isReadOnly ? '' : undefined}
      data-invalid={hasError ? '' : undefined}
    >
      {hasLabel && (
        <label
          htmlFor={inputId}
          className={cn(styles.label, classNames?.label)}
          data-disabled={isDisabled ? '' : undefined}
          data-invalid={hasError ? '' : undefined}
        >
          {label}
          {required && (
            <span className={styles.requiredMark} aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div
        className={cn(styles.wrapper, classNames?.wrapper)}
        data-disabled={isDisabled ? '' : undefined}
        data-readonly={isReadOnly ? '' : undefined}
        data-invalid={hasError ? '' : undefined}
      >
        {prefix !== undefined && prefix !== null && <span className={styles.affix}>{prefix}</span>}

        {textarea ? (
          <textarea
            ref={ref as Ref<HTMLTextAreaElement>}
            id={inputId}
            name={name}
            rows={rows}
            value={currentValue}
            placeholder={placeholder}
            maxLength={maxLength}
            disabled={isDisabled}
            readOnly={isReadOnly}
            required={required}
            aria-invalid={hasError || undefined}
            onChange={handleTextareaChange}
            className={cn(styles.input, classNames?.input)}
          />
        ) : (
          <BaseInput
            ref={ref as Ref<HTMLElement>}
            id={inputId}
            name={name}
            type={type}
            value={currentValue}
            placeholder={placeholder}
            maxLength={maxLength}
            disabled={isDisabled}
            readOnly={isReadOnly}
            required={required}
            aria-invalid={hasError || undefined}
            onValueChange={(nextValue) => setValue(nextValue)}
            className={cn(styles.input, classNames?.input)}
          />
        )}

        {showClearButton && (
          <button
            type="button"
            aria-label="Clear"
            onClick={handleClear}
            className={cn(styles.clearButton, classNames?.clearButton)}
          >
            <ClearIcon />
          </button>
        )}

        {suffix !== undefined && suffix !== null && <span className={styles.affix}>{suffix}</span>}
      </div>

      {showFooter && (
        <div className={styles.footer}>
          {(hasError || hasHint) && (
            <span
              className={cn(styles.message, classNames?.message)}
              data-invalid={hasError ? '' : undefined}
              role={hasError ? 'alert' : undefined}
            >
              {hasError ? errorMessage : hint}
            </span>
          )}
          {showCount && <span className={styles.count}>{countText}</span>}
        </div>
      )}
    </div>
  )
}
