import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { createContext, useContext } from 'react'
import type { ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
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

export interface RadioGroupProps {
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
  direction = 'horizontal',
  color = 'primary',
  size = 'normal',
  disabled = false,
  readOnly = false,
  name,
  className,
  children,
  ref,
}: RadioGroupProps): ReactNode {
  return (
    <RadioGroupContext value={{ color, size, disabled, readOnly }}>
      <BaseRadioGroup<string | number>
        ref={ref}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange ? (nextValue) => onValueChange(nextValue) : undefined}
        disabled={disabled}
        readOnly={readOnly}
        name={name}
        className={cn(getRadioGroupClasses(direction), className)}
      >
        {children}
      </BaseRadioGroup>
    </RadioGroupContext>
  )
}
