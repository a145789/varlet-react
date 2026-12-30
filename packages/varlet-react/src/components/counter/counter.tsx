import { NumberField as BaseNumberField } from '@base-ui/react/number-field'
import { useState } from 'react'
import type { CSSProperties, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getCounterStyles } from './counter.styles'
import type { CounterColor, CounterSize } from './counter.styles'

export type { CounterColor, CounterSize }

export interface CounterClassNames {
  /**
   * Custom class name for the counter root element.
   */
  root?: string
  /**
   * Custom class name for the unified pill container.
   */
  pill?: string
  /**
   * Custom class name for the decrement button.
   */
  decrement?: string
  /**
   * Custom class name for the numeric input element.
   */
  input?: string
  /**
   * Custom class name for the increment button.
   */
  increment?: string
  /**
   * Custom class name for the validation error message element.
   */
  message?: string
}

export interface CounterProps {
  /**
   * Controlled numeric value of the counter.
   */
  value?: number | null
  /**
   * Initial numeric value when uncontrolled.
   */
  defaultValue?: number
  /**
   * Event handler called when the numeric value changes.
   */
  onValueChange?: (value: number | null) => void
  /**
   * Minimum allowed value.
   */
  min?: number
  /**
   * Maximum allowed value.
   */
  max?: number
  /**
   * Amount to increment or decrement on each step.
   * @default 1
   */
  step?: number
  /**
   * Number of fixed decimal places displayed and rounded to.
   */
  decimalLength?: number
  /**
   * Semantic accent color for the unified pill counter.
   * @default 'primary'
   */
  color?: CounterColor
  /**
   * Pill, button, and input size preset.
   * @default 'normal'
   */
  size?: CounterSize
  /**
   * Custom width and height for the circular decrement and increment buttons (e.g. `36` or `'36px'`).
   */
  buttonSize?: number | string
  /**
   * Custom width for the centered numeric input (e.g. `50` or `'50px'`).
   */
  inputWidth?: number | string
  /**
   * Custom font size for the centered numeric input (e.g. `18` or `'18px'`).
   */
  inputTextSize?: number | string
  /**
   * Validation error message rendered below the pill with danger styling.
   */
  errorMessage?: ReactNode
  /**
   * Sync or async guard invoked before committing a numeric change.
   * Return `false` (or a promise resolving to `false`) to cancel the change.
   */
  beforeChange?: (nextValue: number) => boolean | void | Promise<boolean | void>
  /**
   * Whether the entire counter ignores user interaction.
   * @default false
   */
  disabled?: boolean
  /**
   * Whether the entire counter is read-only.
   * @default false
   */
  readOnly?: boolean
  /**
   * Disables only the decrement button.
   * @default false
   */
  disableDecrement?: boolean
  /**
   * Disables only the increment button.
   * @default false
   */
  disableIncrement?: boolean
  /**
   * Whether users can type directly into the numeric input.
   * @default true
   */
  allowInput?: boolean
  /**
   * HTML id applied to the numeric input element.
   */
  id?: string
  /**
   * Identifies the field when a form is submitted.
   */
  name?: string
  /**
   * Custom class name merged onto the root element via `tailwind-merge`.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: CounterClassNames
  /**
   * Native React 19 ref to the rendered root element.
   */
  ref?: Ref<HTMLDivElement>
}

function MinusIcon({ className }: { className: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function PlusIcon({ className }: { className: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function roundToDecimal(val: number, decimalLength: number | undefined): number {
  if (decimalLength === undefined || !Number.isFinite(decimalLength) || decimalLength < 0) {
    return val
  }
  const digits = Math.floor(decimalLength)
  return Number(val.toFixed(digits))
}

export function Counter({
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  step = 1,
  decimalLength,
  color = 'primary',
  size = 'normal',
  buttonSize,
  inputWidth,
  inputTextSize,
  errorMessage,
  beforeChange,
  disabled = false,
  readOnly = false,
  disableDecrement = false,
  disableIncrement = false,
  allowInput = true,
  id,
  name,
  className,
  classNames,
  ref,
}: CounterProps): ReactNode {
  const [currentValue, setCurrentValue] = useControllableState<number | null>({
    value,
    defaultValue: defaultValue ?? null,
    onChange: onValueChange,
  })
  const [pending, setPending] = useState(false)

  const hasError =
    errorMessage !== undefined &&
    errorMessage !== null &&
    errorMessage !== false &&
    errorMessage !== ''
  const isDisabled = disabled || pending
  const styles = getCounterStyles({ color, size, error: hasError })

  const atMin = min !== undefined && currentValue !== null && currentValue <= min
  const atMax = max !== undefined && currentValue !== null && currentValue >= max
  const decDisabled = isDisabled || disableDecrement || atMin
  const incDisabled = isDisabled || disableIncrement || atMax

  const decRippleRef = useRipple({ disabled: decDisabled || readOnly })
  const incRippleRef = useRipple({ disabled: incDisabled || readOnly })

  const resolvedButtonSize = toSizeUnit(buttonSize)
  const resolvedInputWidth = toSizeUnit(inputWidth)
  const resolvedInputTextSize = toSizeUnit(inputTextSize)

  const buttonStyle: CSSProperties | undefined = resolvedButtonSize
    ? { width: resolvedButtonSize, height: resolvedButtonSize }
    : undefined
  const inputStyle: CSSProperties | undefined =
    resolvedInputWidth || resolvedInputTextSize
      ? {
          width: resolvedInputWidth,
          fontSize: resolvedInputTextSize,
        }
      : undefined

  const numberFormat: Intl.NumberFormatOptions | undefined =
    decimalLength !== undefined && Number.isFinite(decimalLength) && decimalLength >= 0
      ? {
          minimumFractionDigits: Math.floor(decimalLength),
          maximumFractionDigits: Math.floor(decimalLength),
          useGrouping: false,
        }
      : undefined

  function handleValueChange(nextRaw: number | null): void {
    if (readOnly || isDisabled) {
      return
    }
    const nextValue = nextRaw === null ? null : roundToDecimal(nextRaw, decimalLength)

    if (nextValue === null || !beforeChange) {
      setCurrentValue(nextValue)
      return
    }

    const result = beforeChange(nextValue)
    if (result === false) {
      return
    }

    if (result && typeof (result as PromiseLike<unknown>).then === 'function') {
      setPending(true)
      Promise.resolve(result)
        .then((resolved) => {
          if (resolved !== false) {
            setCurrentValue(nextValue)
          }
        })
        .catch(() => {
          // Keep current value when beforeChange rejects.
        })
        .finally(() => {
          setPending(false)
        })
      return
    }

    setCurrentValue(nextValue)
  }

  return (
    <BaseNumberField.Root
      ref={ref}
      id={id}
      name={name}
      value={currentValue}
      onValueChange={handleValueChange}
      min={min}
      max={max}
      step={step}
      format={numberFormat}
      disabled={disabled}
      readOnly={readOnly}
      data-invalid={hasError ? '' : undefined}
      data-pending={pending ? '' : undefined}
      className={cn(styles.root, classNames?.root, className)}
    >
      <BaseNumberField.Group
        data-invalid={hasError ? '' : undefined}
        className={cn(styles.group, classNames?.pill)}
      >
        <BaseNumberField.Decrement
          ref={decRippleRef}
          aria-label="Decrement"
          disabled={isDisabled || disableDecrement}
          style={buttonStyle}
          className={cn(styles.button, classNames?.decrement)}
        >
          <MinusIcon className={styles.icon} />
        </BaseNumberField.Decrement>
        <BaseNumberField.Input
          readOnly={readOnly || !allowInput}
          aria-invalid={hasError || undefined}
          style={inputStyle}
          className={cn(styles.input, classNames?.input)}
        />
        <BaseNumberField.Increment
          ref={incRippleRef}
          aria-label="Increment"
          disabled={isDisabled || disableIncrement}
          style={buttonStyle}
          className={cn(styles.button, classNames?.increment)}
        >
          <PlusIcon className={styles.icon} />
        </BaseNumberField.Increment>
      </BaseNumberField.Group>
      {hasError && (
        <span role="alert" className={cn(styles.errorMessage, classNames?.message)}>
          {errorMessage}
        </span>
      )}
    </BaseNumberField.Root>
  )
}
