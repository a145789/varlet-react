import { NumberField as BaseNumberField } from '@base-ui/react/number-field'
import type { ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getCounterStyles } from './counter.styles'
import type { CounterColor, CounterSize } from './counter.styles'

export type { CounterColor, CounterSize }

export interface CounterClassNames {
  /**
   * Custom class name for the counter root element.
   */
  root?: string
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
   * Semantic accent color for the circular stepper buttons.
   * @default 'primary'
   */
  color?: CounterColor
  /**
   * Button and input size preset.
   * @default 'normal'
   */
  size?: CounterSize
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
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function PlusIcon({ className }: { className: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function Counter({
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  step = 1,
  color = 'primary',
  size = 'normal',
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
  const styles = getCounterStyles({ color, size })

  return (
    <BaseNumberField.Root
      ref={ref}
      id={id}
      name={name}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (nextValue) => onValueChange(nextValue) : undefined}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      readOnly={readOnly}
      className={cn(styles.root, classNames?.root, className)}
    >
      <BaseNumberField.Group className={styles.group}>
        <BaseNumberField.Decrement
          aria-label="Decrement"
          disabled={disabled || disableDecrement}
          className={cn(styles.button, classNames?.decrement)}
        >
          <MinusIcon className={styles.icon} />
        </BaseNumberField.Decrement>
        <BaseNumberField.Input
          readOnly={readOnly || !allowInput}
          className={cn(styles.input, classNames?.input)}
        />
        <BaseNumberField.Increment
          aria-label="Increment"
          disabled={disabled || disableIncrement}
          className={cn(styles.button, classNames?.increment)}
        >
          <PlusIcon className={styles.icon} />
        </BaseNumberField.Increment>
      </BaseNumberField.Group>
    </BaseNumberField.Root>
  )
}
