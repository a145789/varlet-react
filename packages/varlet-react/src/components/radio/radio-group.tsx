import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { createContext, useContext } from 'react'
import type { HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { useFormContext } from '../form/form-context'
import { Radio } from './radio'
import { getRadioGroupClasses } from './radio.styles'
import type { RadioColor, RadioGroupDirection, RadioSize } from './radio.styles'

export interface RadioGroupContextValue {
  color?: RadioColor
  size?: RadioSize
  disabled?: boolean
  readOnly?: boolean
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null)

export function useRadioGroupStyleContext(): RadioGroupContextValue | null {
  return useContext(RadioGroupContext)
}

export interface RadioGroupOption {
  /**
   * Visible label content rendered for the option.
   */
  label: ReactNode
  /**
   * Unique value representing this option inside the group.
   */
  value: string
  /**
   * Disables this individual option.
   * @default false
   */
  disabled?: boolean
}

export interface RadioGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange' | 'color' | 'children'
> {
  /**
   * Controlled value of the currently selected radio item.
   */
  value?: string | number
  /**
   * Initial selected radio value when uncontrolled.
   */
  defaultValue?: string | number
  /**
   * Event handler called when the selected radio value changes.
   */
  onValueChange?: (value: string | number) => void
  /**
   * Data-driven list of radio options rendered inside the group.
   */
  options?: readonly RadioGroupOption[]
  /**
   * Accessible label applied to the radio group element (`aria-label`).
   */
  ariaLabel?: string
  /**
   * Layout direction of the radio items.
   * @default 'horizontal'
   */
  direction?: RadioGroupDirection
  /**
   * Default semantic accent color cascaded to child radios.
   * @default 'primary'
   */
  color?: RadioColor
  /**
   * Default size cascaded to child radios.
   * @default 'normal'
   */
  size?: RadioSize
  /**
   * Disables all radio items within the group.
   * @default false
   */
  disabled?: boolean
  /**
   * Marks all radio items within the group as read-only.
   * @default false
   */
  readOnly?: boolean
  /**
   * Identifies the field when a form is submitted.
   */
  name?: string
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Radio items rendered inside the group.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered group element.
   */
  ref?: Ref<HTMLDivElement>
}

export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  options,
  ariaLabel,
  direction = 'horizontal',
  color = 'primary',
  size = 'normal',
  disabled = false,
  readOnly = false,
  name,
  className,
  children,
  ref,
  'aria-label': nativeAriaLabel,
  ...rest
}: RadioGroupProps): ReactNode {
  const formContext = useFormContext()
  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)

  return (
    <RadioGroupContext value={{ color, size, disabled: isDisabled, readOnly: isReadOnly }}>
      <BaseRadioGroup<string | number>
        {...rest}
        ref={ref}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange ? (nextValue) => onValueChange(nextValue) : undefined}
        disabled={isDisabled}
        readOnly={isReadOnly}
        name={name}
        aria-label={ariaLabel ?? nativeAriaLabel}
        className={cn(getRadioGroupClasses(direction), className)}
      >
        {options?.map((option) => (
          <Radio key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </Radio>
        ))}
        {children}
      </BaseRadioGroup>
    </RadioGroupContext>
  )
}
