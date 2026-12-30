import { Input as BaseInput } from '@base-ui/react/input'
import { useId, useRef, useState } from 'react'
import type {
  ChangeEvent,
  HTMLInputTypeAttribute,
  InputHTMLAttributes,
  MouseEvent,
  ReactNode,
  Ref,
  TextareaHTMLAttributes,
} from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { cn } from '../../utils/cn'
import { FieldDecorator } from '../field-decorator'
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
   * Custom class name for the floating label element.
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

export interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement>,
  | 'value'
  | 'defaultValue'
  | 'size'
  | 'prefix'
  | 'type'
  | 'placeholder'
  | 'maxLength'
  | 'disabled'
  | 'readOnly'
  | 'required'
  | 'name'
  | 'id'
  | 'autoFocus'
  | 'className'
  | 'children'
> {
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
   * Allows vertical resizing when `textarea` is `true`.
   * @default false
   */
  resize?: boolean
  /**
   * Automatically focuses the underlying `<input>` or `<textarea>` when mounted.
   * @default false
   */
  autoFocus?: boolean
  /**
   * Floating MD3 label rendered inside the control and animated upward on focus or when filled.
   */
  label?: ReactNode
  /**
   * Placeholder text shown when the input is empty (waits for `label` to float when both are set).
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
  resize = false,
  autoFocus = false,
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
  onFocus,
  onBlur,
  onChange,
  onCompositionStart,
  onCompositionEnd,
  className,
  classNames,
  ref,
  ...rest
}: InputProps): ReactNode {
  const generatedId = useId()
  const controlRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null)
  const formContext = useFormContext()
  const [currentValue, setValue] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  })
  const [isFocused, setIsFocused] = useState(false)
  const [isComposing, setIsComposing] = useState(false)

  const inputId = id ?? generatedId
  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const hasError =
    errorMessage !== undefined &&
    errorMessage !== null &&
    errorMessage !== false &&
    errorMessage !== ''
  const hasLabel = label !== undefined && label !== null && label !== false && label !== ''
  const hasValue = currentValue.length > 0
  const isFloating = hasLabel && (isFocused || hasValue || isComposing)
  const hidePlaceholder = hasLabel && !isFloating
  const showClearButton = clearable && hasValue && !isDisabled && !isReadOnly
  const hasSuffixContent = suffix !== undefined && suffix !== null && suffix !== false
  const styles = getInputStyles({ size, textarea, resize, hidePlaceholder })

  function setControlRef(node: HTMLInputElement | HTMLTextAreaElement | null): void {
    controlRef.current = node
    if (typeof ref === 'function') {
      ref(node)
    } else if (ref) {
      ;(ref as { current: HTMLInputElement | HTMLTextAreaElement | null }).current = node
    }
  }

  function handleControlClick(event: MouseEvent<HTMLDivElement>): void {
    if (isDisabled) {
      return
    }
    const target = event.target
    if (target instanceof Element && (target.closest('button') || target === controlRef.current)) {
      return
    }
    controlRef.current?.focus()
  }

  function handleClear(): void {
    setValue('')
    onClear?.()
  }

  function handleTextareaChange(event: ChangeEvent<HTMLTextAreaElement>): void {
    setValue(event.target.value)
    onChange?.(event)
  }

  const countText = showCount
    ? maxLength !== undefined
      ? `${currentValue.length}/${maxLength}`
      : `${currentValue.length}`
    : undefined

  const clearButtonNode = showClearButton ? (
    <button
      type="button"
      aria-label="Clear"
      onClick={handleClear}
      className={cn(styles.clearButton, classNames?.clearButton)}
    >
      <ClearIcon />
    </button>
  ) : null

  const suffixNode =
    clearButtonNode && hasSuffixContent ? (
      <span className={styles.suffixGroup}>
        {clearButtonNode}
        {suffix}
      </span>
    ) : (
      (clearButtonNode ?? (hasSuffixContent ? suffix : undefined))
    )

  return (
    <FieldDecorator
      variant={variant}
      size={size}
      label={label}
      htmlFor={inputId}
      required={required}
      focused={isFocused}
      floating={isFloating}
      disabled={isDisabled}
      readOnly={isReadOnly}
      invalid={hasError}
      multiline={textarea}
      prefix={prefix}
      suffix={suffixNode}
      hint={hint}
      errorMessage={errorMessage}
      countText={countText}
      onControlClick={handleControlClick}
      className={className}
      classNames={{
        root: classNames?.root,
        wrapper: classNames?.wrapper,
        label: classNames?.label,
        message: classNames?.message,
      }}
    >
      {textarea ? (
        <textarea
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          ref={setControlRef}
          id={inputId}
          name={name}
          rows={rows}
          autoFocus={autoFocus}
          value={currentValue}
          placeholder={placeholder}
          maxLength={maxLength}
          disabled={isDisabled}
          readOnly={isReadOnly}
          required={required}
          aria-invalid={rest['aria-invalid'] ?? (hasError || undefined)}
          onFocus={(event) => {
            setIsFocused(true)
            onFocus?.(event)
          }}
          onBlur={(event) => {
            setIsFocused(false)
            onBlur?.(event)
          }}
          onCompositionStart={(event) => {
            setIsComposing(true)
            onCompositionStart?.(event)
          }}
          onCompositionEnd={(event) => {
            setIsComposing(false)
            onCompositionEnd?.(event)
          }}
          onChange={handleTextareaChange}
          className={cn(styles.input, classNames?.input)}
        />
      ) : (
        <BaseInput
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          ref={setControlRef as Ref<HTMLElement>}
          id={inputId}
          name={name}
          type={type}
          autoFocus={autoFocus}
          value={currentValue}
          placeholder={placeholder}
          maxLength={maxLength}
          disabled={isDisabled}
          readOnly={isReadOnly}
          required={required}
          aria-invalid={rest['aria-invalid'] ?? (hasError || undefined)}
          onFocus={(event) => {
            setIsFocused(true)
            onFocus?.(event)
          }}
          onBlur={(event) => {
            setIsFocused(false)
            onBlur?.(event)
          }}
          onCompositionStart={(event) => {
            setIsComposing(true)
            onCompositionStart?.(event)
          }}
          onCompositionEnd={(event) => {
            setIsComposing(false)
            onCompositionEnd?.(event)
          }}
          onChange={(event) => onChange?.(event)}
          onValueChange={(nextValue) => setValue(nextValue)}
          className={cn(styles.input, classNames?.input)}
        />
      )}
    </FieldDecorator>
  )
}
