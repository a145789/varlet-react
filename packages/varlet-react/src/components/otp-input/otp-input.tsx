import { OTPField } from '@base-ui/react/otp-field'
import type { ClipboardEvent, HTMLAttributes, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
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

export interface OtpInputProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange' | 'onPaste' | 'children'
> {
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
   * Masks entered characters as password dots (or custom `maskSymbol` when provided).
   * @default false
   */
  mask?: boolean
  /**
   * Custom glyph visually rendered in filled slots when `mask` is `true`.
   * @default '•'
   */
  maskSymbol?: string
  /**
   * Spacing between OTP slot inputs (number in `px` or CSS size unit string).
   */
  gutter?: number | string
  /**
   * Whether pasting into the OTP slots is allowed.
   * @default true
   */
  allowPaste?: boolean
  /**
   * Transforms pasted clipboard text before type filtering and filling slots.
   */
  pasteTransform?: (value: string) => string
  /**
   * Callback fired on paste with the transformed & filtered value and clipboard event.
   */
  onPaste?: (value: string, event: ClipboardEvent<HTMLInputElement>) => void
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

function filterByOtpType(raw: string, type: OtpInputType): string {
  if (type === 'digit' || type === 'number') {
    return raw.replace(/\D+/g, '')
  }
  if (type === 'alphanumeric') {
    return raw.replace(/[^A-Za-z0-9]/g, '')
  }
  return raw.replace(/\s+/g, '')
}

export function OtpInput({
  length = 6,
  value,
  defaultValue = '',
  onValueChange,
  onComplete,
  onValueInvalid,
  mask = false,
  maskSymbol = '•',
  gutter,
  allowPaste = true,
  pasteTransform,
  onPaste,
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
  ...rest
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
  const gutterCss = toSizeUnit(gutter)
  const resolvedMaskSymbol = Array.from(maskSymbol)[0] ?? '•'
  const useCustomMaskOverlay = mask && resolvedMaskSymbol !== '•'
  const valueChars = Array.from(currentValue)

  function handleSlotPaste(event: ClipboardEvent<HTMLInputElement>): void {
    if (!allowPaste) {
      event.preventDefault()
      return
    }
    if (isDisabled || isReadOnly) {
      event.preventDefault()
      return
    }
    if (!pasteTransform && !onPaste) {
      return
    }

    const rawText =
      event.clipboardData?.getData('text') || event.clipboardData?.getData('text/plain') || ''
    if (!rawText) {
      return
    }

    event.preventDefault()
    const transformed = pasteTransform ? pasteTransform(rawText) : rawText
    const filtered = filterByOtpType(transformed, type)

    onPaste?.(filtered, event)

    if (filtered !== transformed) {
      onValueInvalid?.(rawText)
    }

    if (!filtered) {
      return
    }

    const nextValue = filtered.slice(0, safeLength)
    setValue(nextValue)
    if (nextValue.length === safeLength) {
      onComplete?.(nextValue)
    }
  }

  return (
    <div
      {...rest}
      className={cn(styles.root, classNames?.root, className)}
      data-align={align}
      data-disabled={isDisabled ? '' : undefined}
      data-readonly={isReadOnly ? '' : undefined}
      data-invalid={invalidAttr}
      data-mask-symbol={mask ? resolvedMaskSymbol : undefined}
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
        style={gutterCss !== undefined ? { gap: gutterCss } : undefined}
        className={cn(styles.group, classNames?.group)}
      >
        {slotIndexes.map((index) => {
          if (!useCustomMaskOverlay) {
            return (
              <OTPField.Input
                key={index}
                autoFocus={autoFocus && index === 0}
                aria-invalid={hasError || undefined}
                data-invalid={invalidAttr}
                onPaste={handleSlotPaste}
                className={cn(styles.input, classNames?.input)}
              />
            )
          }

          return (
            <span key={index} className="relative inline-flex">
              <OTPField.Input
                autoFocus={autoFocus && index === 0}
                aria-invalid={hasError || undefined}
                data-invalid={invalidAttr}
                onPaste={handleSlotPaste}
                className={cn(
                  styles.input,
                  'text-transparent selection:text-transparent',
                  classNames?.input,
                )}
              />
              {valueChars[index] !== undefined && valueChars[index] !== '' && (
                <span
                  aria-hidden="true"
                  data-mask-symbol={resolvedMaskSymbol}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center text-on-surface"
                >
                  {resolvedMaskSymbol}
                </span>
              )}
            </span>
          )
        })}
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
