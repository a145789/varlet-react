import { OTPField } from '@base-ui/react/otp-field'
import type { ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { cn } from '../../utils/cn'
import { useFormContext } from '../form/form-context'
import { getOtpInputStyles } from './otp-input.styles'
import type { OtpInputAlign, OtpInputSize, OtpInputVariant } from './otp-input.styles'

export type { OtpInputAlign, OtpInputSize, OtpInputVariant }

/**
 * Accepted character validation presets for `OtpInput`.
 * `'number'` is preserved as a backward-compatible alias for `'digit'`.
 */
export type OtpInputType = 'digit' | 'text' | 'alphanumeric' | 'number'

export interface OtpInputClassNames {
  /**
   * Custom class name for the outer wrapper including the message line.
   */
  root?: string
  /**
   * Custom class name for the flex row containing all slot inputs.
   */
  group?: string
  /**
   * Custom class name for each individual slot `<input>`.
   */
  input?: string
  /**
   * Custom class name for the hint or error message element.
   */
  message?: string
}

export interface OtpInputProps {
  /**
   * Number of OTP character slots.
   * @default 6
   */
  length?: number
  /**
   * Controlled OTP string value.
   */
  value?: string
  /**
   * Initial OTP string value when uncontrolled.
   * @default ''
   */
  defaultValue?: string
  /**
   * Callback fired whenever the OTP value changes.
   */
  onValueChange?: (value: string) => void
  /**
   * Callback fired when all OTP slots are filled.
   */
  onComplete?: (value: string) => void
  /**
   * Callback fired when entered text contains rejected characters.
   */
  onValueInvalid?: (value: string) => void
  /**
   * Masks entered characters as password dots.
   * @default false
   */
  mask?: boolean
  /**
   * Input mode & validation preset for slots.
   * - `'digit'` (alias `'number'`): numeric digits only (`inputMode="numeric"`)
   * - `'alphanumeric'`: ASCII letters and digits (`inputMode="text"`)
   * - `'text'`: any non-whitespace character (`inputMode="text"`)
   * @default 'digit'
   */
  type?: OtpInputType
  /**
   * Horizontal alignment of the slot row and message line.
   * @default 'center'
   */
  align?: OtpInputAlign
  /**
   * Material Design 3 visual variant for each slot.
   * @default 'outlined'
   */
  variant?: OtpInputVariant
  /**
   * Slot size preset.
   * @default 'normal'
   */
  size?: OtpInputSize
  /**
   * Disables all OTP slots. Also inherited from parent `<Form disabled>`.
   * @default false
   */
  disabled?: boolean
  /**
   * Makes all OTP slots read-only. Also inherited from parent `<Form readOnly>`.
   * @default false
   */
  readOnly?: boolean
  /**
   * Focuses the first slot on mount.
   * @default false
   */
  autoFocus?: boolean
  /**
   * Submits the owning form automatically once all slots are filled.
   * @default false
   */
  autoSubmit?: boolean
  /**
   * Marks the OTP field as required for native form validation.
   * @default false
   */
  required?: boolean
  /**
   * Identifies the control when submitting a form.
   */
  name?: string
  /**
   * Base HTML id applied to the first slot input (`{id}-2`, `{id}-3`, ... for subsequent slots).
   */
  id?: string
  /**
   * Helper text rendered below the slots when there is no `errorMessage`.
   */
  hint?: ReactNode
  /**
   * Validation error message rendered below the slots with danger styling.
   */
  errorMessage?: ReactNode
  /**
   * Accessible label applied to the OTP group container.
   */
  'aria-label'?: string
  /**
   * Custom class name merged via `tailwind-merge` onto the outer container.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: OtpInputClassNames
  /**
   * Native React 19 ref to the Base UI OTP group `<div>` element.
   */
  ref?: Ref<HTMLDivElement>
}

export function OtpInput({
  length = 6,
  value,
  defaultValue = '',
  onValueChange,
  onComplete,
  onValueInvalid,
  mask = false,
  type = 'digit',
  align = 'center',
  variant = 'outlined',
  size = 'normal',
  disabled = false,
  readOnly = false,
  autoFocus = false,
  autoSubmit = false,
  required = false,
  name,
  id,
  hint,
  errorMessage,
  'aria-label': ariaLabel,
  className,
  classNames,
  ref,
}: OtpInputProps): ReactNode {
  const formContext = useFormContext()
  const [currentValue, setValue] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  })

  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const hasError =
    errorMessage !== undefined &&
    errorMessage !== null &&
    errorMessage !== false &&
    errorMessage !== ''
  const hasHint = hint !== undefined && hint !== null && hint !== false && hint !== ''
  const validationType =
    type === 'digit' || type === 'number'
      ? 'numeric'
      : type === 'alphanumeric'
        ? 'alphanumeric'
        : 'none'
  const inputMode = type === 'digit' || type === 'number' ? 'numeric' : 'text'
  const safeLength = Math.max(1, Math.floor(length))
  const slotIndexes = Array.from({ length: safeLength }, (_, index) => index)
  const styles = getOtpInputStyles({ variant, size, align })
  const invalidAttr = hasError ? '' : undefined

  return (
    <div
      className={cn(styles.root, classNames?.root, className)}
      data-align={align}
      data-disabled={isDisabled ? '' : undefined}
      data-readonly={isReadOnly ? '' : undefined}
      data-invalid={invalidAttr}
    >
      <OTPField.Root
        ref={ref}
        id={id}
        name={name}
        length={safeLength}
        value={currentValue}
        onValueChange={(nextValue) => setValue(nextValue)}
        onValueComplete={(completedValue) => onComplete?.(completedValue)}
        onValueInvalid={onValueInvalid ? (invalidValue) => onValueInvalid(invalidValue) : undefined}
        validationType={validationType}
        inputMode={inputMode}
        mask={mask}
        disabled={isDisabled}
        readOnly={isReadOnly}
        required={required}
        autoSubmit={autoSubmit}
        aria-label={ariaLabel}
        aria-invalid={hasError || undefined}
        data-invalid={invalidAttr}
        className={cn(styles.group, classNames?.group)}
      >
        {slotIndexes.map((index) => (
          <OTPField.Input
            key={index}
            autoFocus={autoFocus && index === 0}
            aria-invalid={hasError || undefined}
            data-invalid={invalidAttr}
            className={cn(styles.input, classNames?.input)}
          />
        ))}
      </OTPField.Root>

      {(hasError || hasHint) && (
        <span
          className={cn(styles.message, classNames?.message)}
          data-invalid={invalidAttr}
          role={hasError ? 'alert' : undefined}
        >
          {hasError ? errorMessage : hint}
        </span>
      )}
    </div>
  )
}
