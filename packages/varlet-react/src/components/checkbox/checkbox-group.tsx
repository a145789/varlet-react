import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import { createContext, useContext } from 'react'
import type { HTMLAttributes, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { cn } from '../../utils/cn'
import { useFormContext } from '../form/form-context'
import { Checkbox } from './checkbox'
import { getCheckboxGroupClasses } from './checkbox.styles'
import type { CheckboxColor, CheckboxGroupDirection, CheckboxSize } from './checkbox.styles'

export interface CheckboxGroupOption {
  /**
   * Visible label content rendered for the option.
   */
  label: ReactNode
  /**
   * Unique option value added to the group's checked array.
   */
  value: string
  /**
   * Disables this individual option.
   * @default false
   */
  disabled?: boolean
}

export interface CheckboxGroupContextValue {
  color?: CheckboxColor
  size?: CheckboxSize
  disabled?: boolean
  readOnly?: boolean
}

const CheckboxGroupContext = createContext<CheckboxGroupContextValue | null>(null)

export function useCheckboxGroupStyleContext(): CheckboxGroupContextValue | null {
  return useContext(CheckboxGroupContext)
}

export interface CheckboxGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange' | 'color' | 'children'
> {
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
   * Maximum number of checkboxes that can be checked simultaneously.
   */
  max?: number
  /**
   * Data-driven list of checkbox options rendered inside the group.
   */
  options?: readonly CheckboxGroupOption[]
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
  max,
  options,
  color,
  size,
  disabled = false,
  direction = 'horizontal',
  className,
  children,
  ref,
  ...rest
}: CheckboxGroupProps): ReactNode {
  const formContext = useFormContext()
  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = Boolean(formContext?.readOnly)
  const [currentValue, setCurrentValue] = useControllableState<string[]>({
    value,
    defaultValue: defaultValue ?? [],
    onChange: onValueChange,
  })

  function handleValueChange(nextValue: string[]): void {
    if (isDisabled || isReadOnly) {
      return
    }
    if (
      max !== undefined &&
      Number.isFinite(max) &&
      nextValue.length > max &&
      nextValue.length > currentValue.length
    ) {
      return
    }
    setCurrentValue(nextValue)
  }

  return (
    <CheckboxGroupContext value={{ color, size, disabled: isDisabled, readOnly: isReadOnly }}>
      <BaseCheckboxGroup
        {...rest}
        ref={ref}
        value={currentValue}
        onValueChange={handleValueChange}
        allValues={allValues}
        disabled={isDisabled}
        className={cn(getCheckboxGroupClasses(direction), className)}
      >
        {options?.map((option) => (
          <Checkbox key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </Checkbox>
        ))}
        {children}
      </BaseCheckboxGroup>
    </CheckboxGroupContext>
  )
}
