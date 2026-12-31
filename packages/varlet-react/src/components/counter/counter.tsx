import { NumberField as BaseNumberField } from '@base-ui/react/number-field'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, HTMLAttributes, KeyboardEvent, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { toSizeUnit } from '../../utils/style'
import { useFormContext } from '../form/form-context'
import { getCounterStyles } from './counter.styles'
import type { CounterColor, CounterSize } from './counter.styles'

export type { CounterColor, CounterSize }

const LONG_PRESS_DELAY = 600
const LONG_PRESS_INTERVAL = 100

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

export interface CounterProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange' | 'color'
> {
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
   * Callback fired when the increment button is activated.
   */
  onIncrement?: (value: number) => void
  /**
   * Callback fired when the decrement button is activated.
   */
  onDecrement?: (value: number) => void
  /**
   * Elevation shadow level applied to the counter pill (`true` maps to level `2`).
   * @default true
   */
  elevation?: boolean | number | string
  /**
   * Whether the increment (`+`) button is rendered.
   * @default true
   */
  incrementButton?: boolean
  /**
   * Whether the decrement (`-`) button is rendered.
   * @default true
   */
  decrementButton?: boolean
  /**
   * Whether holding the increment or decrement button repeats stepping continuously.
   * @default true
   */
  press?: boolean
  /**
   * When `true`, direct text typing only commits on blur or pressing `Enter`.
   * @default false
   */
  lazyChange?: boolean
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
  onIncrement,
  onDecrement,
  elevation = true,
  incrementButton = true,
  decrementButton = true,
  press = true,
  lazyChange = false,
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
  ...rest
}: CounterProps): ReactNode {
  const formContext = useFormContext()
  const [currentValue, setCurrentValue] = useControllableState<number | null>({
    value,
    defaultValue: defaultValue ?? null,
    onChange: onValueChange,
  })
  const [pending, setPending] = useState(false)
  const delayTimerRef = useRef<number | null>(null)
  const intervalTimerRef = useRef<number | null>(null)
  const activePressDirectionRef = useRef<1 | -1 | null>(null)
  const didRepeatDirectionRef = useRef<1 | -1 | null>(null)
  const currentValueRef = useRef<number | null>(currentValue)

  useEffect(() => {
    currentValueRef.current = currentValue
  }, [currentValue])

  const hasError =
    errorMessage !== undefined &&
    errorMessage !== null &&
    errorMessage !== false &&
    errorMessage !== ''
  const isDisabled = disabled || Boolean(formContext?.disabled) || pending
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const styles = getCounterStyles({ color, size, error: hasError })
  const pillElevationClass = formatElevation(elevation, 2)

  const atMin = min !== undefined && currentValue !== null && currentValue <= min
  const atMax = max !== undefined && currentValue !== null && currentValue >= max
  const decDisabled = isDisabled || disableDecrement || atMin
  const incDisabled = isDisabled || disableIncrement || atMax

  const decRippleRef = useRipple({ disabled: decDisabled || isReadOnly })
  const incRippleRef = useRipple({ disabled: incDisabled || isReadOnly })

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

  function clampAndRound(raw: number): number {
    let next = raw
    if (max !== undefined && next > max) {
      next = max
    }
    if (min !== undefined && next < min) {
      next = min
    }
    return roundToDecimal(next, decimalLength)
  }

  function commitValue(nextRaw: number | null): void {
    if (isReadOnly || isDisabled) {
      return
    }
    const nextValue = nextRaw === null ? null : clampAndRound(nextRaw)

    if (nextValue === null || !beforeChange) {
      if (value === undefined) {
        currentValueRef.current = nextValue
      }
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
            if (value === undefined) {
              currentValueRef.current = nextValue
            }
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

    if (value === undefined) {
      currentValueRef.current = nextValue
    }
    setCurrentValue(nextValue)
  }

  function stepBy(direction: 1 | -1): void {
    if (isReadOnly || isDisabled) {
      return
    }
    const base = currentValueRef.current ?? min ?? 0
    if (
      direction === 1 &&
      (!incrementButton ||
        disableIncrement ||
        (max !== undefined && currentValueRef.current !== null && currentValueRef.current >= max))
    ) {
      return
    }
    if (
      direction === -1 &&
      (!decrementButton ||
        disableDecrement ||
        (min !== undefined && currentValueRef.current !== null && currentValueRef.current <= min))
    ) {
      return
    }
    const nextValue = clampAndRound(base + direction * step)
    if (direction === 1) {
      onIncrement?.(nextValue)
    } else {
      onDecrement?.(nextValue)
    }
    commitValue(nextValue)
  }

  const latestRef = useRef({
    stepBy,
    canPress: (direction: 1 | -1): boolean =>
      !isReadOnly &&
      !isDisabled &&
      (direction === 1
        ? incrementButton &&
          !disableIncrement &&
          !(max !== undefined && currentValueRef.current !== null && currentValueRef.current >= max)
        : decrementButton &&
          !disableDecrement &&
          !(
            min !== undefined &&
            currentValueRef.current !== null &&
            currentValueRef.current <= min
          )),
  })

  useEffect(() => {
    latestRef.current = {
      stepBy,
      canPress: (direction: 1 | -1): boolean =>
        !isReadOnly &&
        !isDisabled &&
        (direction === 1
          ? incrementButton &&
            !disableIncrement &&
            !(
              max !== undefined &&
              currentValueRef.current !== null &&
              currentValueRef.current >= max
            )
          : decrementButton &&
            !disableDecrement &&
            !(
              min !== undefined &&
              currentValueRef.current !== null &&
              currentValueRef.current <= min
            )),
    }
  })

  function clearPressTimers(): void {
    activePressDirectionRef.current = null
    if (delayTimerRef.current !== null) {
      window.clearTimeout(delayTimerRef.current)
      delayTimerRef.current = null
    }
    if (intervalTimerRef.current !== null) {
      window.clearInterval(intervalTimerRef.current)
      intervalTimerRef.current = null
    }
  }

  useEffect(() => {
    if (
      (activePressDirectionRef.current === -1 && decDisabled) ||
      (activePressDirectionRef.current === 1 && incDisabled) ||
      isDisabled ||
      isReadOnly ||
      pending
    ) {
      clearPressTimers()
    }
  }, [decDisabled, incDisabled, isDisabled, isReadOnly, pending])

  useEffect(() => {
    const handleWindowPointerEnd = (): void => {
      clearPressTimers()
    }
    window.addEventListener('pointerup', handleWindowPointerEnd)
    window.addEventListener('pointercancel', handleWindowPointerEnd)
    return () => {
      window.removeEventListener('pointerup', handleWindowPointerEnd)
      window.removeEventListener('pointercancel', handleWindowPointerEnd)
      clearPressTimers()
    }
  }, [])

  function handlePointerDown(direction: 1 | -1): void {
    didRepeatDirectionRef.current = null
    if (!press || !latestRef.current.canPress(direction)) {
      return
    }
    clearPressTimers()
    activePressDirectionRef.current = direction
    delayTimerRef.current = window.setTimeout(() => {
      if (!latestRef.current.canPress(direction)) {
        clearPressTimers()
        return
      }
      didRepeatDirectionRef.current = direction
      latestRef.current.stepBy(direction)
      if (!latestRef.current.canPress(direction)) {
        clearPressTimers()
        return
      }
      intervalTimerRef.current = window.setInterval(() => {
        if (!latestRef.current.canPress(direction)) {
          clearPressTimers()
          return
        }
        latestRef.current.stepBy(direction)
        if (!latestRef.current.canPress(direction)) {
          clearPressTimers()
        }
      }, LONG_PRESS_INTERVAL)
    }, LONG_PRESS_DELAY)
  }

  function handleStepClick(direction: 1 | -1): void {
    if (didRepeatDirectionRef.current === direction) {
      didRepeatDirectionRef.current = null
      return
    }
    didRepeatDirectionRef.current = null
    stepBy(direction)
  }

  function handleRootValueChange(
    nextRaw: number | null,
    eventDetails: { reason: string; cancel: () => void },
  ): void {
    if (isReadOnly || isDisabled) {
      eventDetails.cancel()
      return
    }
    if (
      lazyChange &&
      (eventDetails.reason === 'input-change' || eventDetails.reason === 'input-clear')
    ) {
      return
    }
    commitValue(nextRaw)
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    if (!lazyChange || event.key !== 'Enter') {
      return
    }
    const rawText = event.currentTarget.value.trim()
    if (rawText === '') {
      commitValue(null)
      return
    }
    const parsed = Number(rawText)
    if (Number.isFinite(parsed)) {
      commitValue(parsed)
    }
  }

  return (
    <BaseNumberField.Root
      {...rest}
      ref={ref}
      id={id}
      name={name}
      value={currentValue}
      onValueChange={handleRootValueChange}
      min={min}
      max={max}
      step={step}
      format={numberFormat}
      disabled={isDisabled}
      readOnly={isReadOnly}
      data-invalid={hasError ? '' : undefined}
      data-pending={pending ? '' : undefined}
      className={cn(styles.root, classNames?.root, className)}
    >
      <BaseNumberField.Group
        data-invalid={hasError ? '' : undefined}
        className={cn(styles.group, pillElevationClass, classNames?.pill)}
      >
        {decrementButton && (
          <button
            ref={decRippleRef}
            type="button"
            aria-label="Decrement"
            disabled={decDisabled}
            style={buttonStyle}
            onClick={() => handleStepClick(-1)}
            onPointerDown={(event) => {
              if (event.button <= 0) {
                handlePointerDown(-1)
              }
            }}
            onPointerUp={clearPressTimers}
            onPointerCancel={clearPressTimers}
            onPointerLeave={clearPressTimers}
            className={cn(styles.button, classNames?.decrement)}
          >
            <MinusIcon className={styles.icon} />
          </button>
        )}
        <BaseNumberField.Input
          readOnly={isReadOnly || !allowInput}
          aria-invalid={hasError || undefined}
          style={inputStyle}
          onKeyDown={handleInputKeyDown}
          className={cn(styles.input, classNames?.input)}
        />
        {incrementButton && (
          <button
            ref={incRippleRef}
            type="button"
            aria-label="Increment"
            disabled={incDisabled}
            style={buttonStyle}
            onClick={() => handleStepClick(1)}
            onPointerDown={(event) => {
              if (event.button <= 0) {
                handlePointerDown(1)
              }
            }}
            onPointerUp={clearPressTimers}
            onPointerCancel={clearPressTimers}
            onPointerLeave={clearPressTimers}
            className={cn(styles.button, classNames?.increment)}
          >
            <PlusIcon className={styles.icon} />
          </button>
        )}
      </BaseNumberField.Group>
      {hasError && (
        <span role="alert" className={cn(styles.errorMessage, classNames?.message)}>
          {errorMessage}
        </span>
      )}
    </BaseNumberField.Root>
  )
}
