import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import { createContext, useContext } from 'react'
import type { ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getCheckboxGroupClasses } from './checkbox.styles'
import type { CheckboxColor, CheckboxGroupDirection, CheckboxSize } from './checkbox.styles'

export interface CheckboxGroupContextValue {
  color?: CheckboxColor
  size?: CheckboxSize
  disabled?: boolean
}

const CheckboxGroupContext = createContext<CheckboxGroupContextValue | null>(null)

export function useCheckboxGroupStyleContext(): CheckboxGroupContextValue | null {
  return useContext(CheckboxGroupContext)
}

export interface CheckboxGroupProps {
  /**
   * Controlled array of checked checkbox values.
   */
  value?: string[]
  /**
   * Initial checked checkbox values when uncontrolled.
   */
  defaultValue?: string[]
  /**
   * Event handler called when a checkbox in the group changes.
   */
  onValueChange?: (value: string[]) => void
  /**
   * Values of all checkboxes in the group (used with parent checkboxes).
   */
  allValues?: string[]
  /**
   * Default semantic accent color cascaded to child checkboxes.
   */
  color?: CheckboxColor
  /**
   * Default size cascaded to child checkboxes.
   */
  size?: CheckboxSize
  /**
   * Disables all checkboxes within the group.
   * @default false
   */
  disabled?: boolean
  /**
   * Layout direction of the checkbox items.
   * @default 'horizontal'
   */
  direction?: CheckboxGroupDirection
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Checkbox items rendered inside the group.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered group element.
   */
  ref?: Ref<HTMLDivElement>
}

export function CheckboxGroup({
  value,
  defaultValue,
  onValueChange,
  allValues,
  color,
  size,
  disabled = false,
  direction = 'horizontal',
  className,
  children,
  ref,
}: CheckboxGroupProps): ReactNode {
  return (
    <CheckboxGroupContext value={{ color, size, disabled }}>
      <BaseCheckboxGroup
        ref={ref}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange ? (nextValue) => onValueChange(nextValue) : undefined}
        allValues={allValues}
        disabled={disabled}
        className={cn(getCheckboxGroupClasses(direction), className)}
      >
        {children}
      </BaseCheckboxGroup>
    </CheckboxGroupContext>
  )
}
