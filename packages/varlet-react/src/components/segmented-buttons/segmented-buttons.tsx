import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup } from '@base-ui/react/toggle-group'
import { createContext, useContext } from 'react'
import type { ButtonHTMLAttributes, Context, HTMLAttributes, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { useFormContext } from '../form/form-context'
import { getSegmentedButtonStyles, getSegmentedButtonsGroupClass } from './segmented-buttons.styles'
import type {
  SegmentedButtonsColor,
  SegmentedButtonsDirection,
  SegmentedButtonsSize,
} from './segmented-buttons.styles'

export type { SegmentedButtonsColor, SegmentedButtonsDirection, SegmentedButtonsSize }

interface SegmentedButtonsContextValue {
  color: SegmentedButtonsColor
  size: SegmentedButtonsSize
  direction: SegmentedButtonsDirection
  disabled: boolean
  showCheckIcon: boolean
}

const SegmentedButtonsContext: Context<SegmentedButtonsContextValue | null> =
  createContext<SegmentedButtonsContextValue | null>(null)

export interface SegmentedButtonsProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'color'
> {
  /**
   * Controlled selected value (`string` in single mode, `string[]` when `multiple` is `true`).
   */
  value?: string | string[]
  /**
   * Initial selected value when uncontrolled.
   */
  defaultValue?: string | string[]
  /**
   * Callback fired when the selection changes.
   */
  onValueChange?: (value: string | string[]) => void
  /**
   * Allows multiple buttons to be pressed simultaneously.
   * @default false
   */
  multiple?: boolean
  /**
   * Semantic MD3 color applied to pressed buttons.
   * @default 'primary'
   */
  color?: SegmentedButtonsColor
  /**
   * Height and padding preset for buttons in the group.
   * @default 'normal'
   */
  size?: SegmentedButtonsSize
  /**
   * Layout direction of the button group.
   * @default 'horizontal'
   */
  direction?: SegmentedButtonsDirection
  /**
   * Disables all buttons inside the group. Also inherited from parent `<Form disabled>`.
   * @default false
   */
  disabled?: boolean
  /**
   * Loops keyboard arrow navigation back to the start/end of the group.
   * @default true
   */
  loopFocus?: boolean
  /**
   * Displays an inline check icon inside pressed buttons.
   * @default true
   */
  showCheckIcon?: boolean
  /**
   * Accessible label applied to the group element.
   */
  'aria-label'?: string
  /**
   * Custom class name merged via `tailwind-merge` onto the group element.
   */
  className?: string
  /**
   * `<SegmentedButton>` items rendered inside the group.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the group `<div>` element.
   */
  ref?: Ref<HTMLDivElement>
}

export interface SegmentedButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value'
> {
  /**
   * Unique string identifier matching the group's `value`.
   */
  value: string
  /**
   * Disables this button individually.
   * @default false
   */
  disabled?: boolean
  /**
   * Optional icon rendered before the label.
   */
  icon?: ReactNode
  /**
   * Overrides the group's `showCheckIcon` setting for this button.
   */
  showCheckIcon?: boolean
  /**
   * Custom class name merged via `tailwind-merge` onto the `<button>` element.
   */
  className?: string
  /**
   * Button label content.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered `<button>` element.
   */
  ref?: Ref<HTMLButtonElement>
}

function CheckIcon({ className }: { className: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8.5l3 3 6-6.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function toGroupArray(value: string | string[] | undefined): readonly string[] {
  if (value === undefined) {
    return []
  }
  return Array.isArray(value) ? value : value === '' ? [] : [value]
}

export function SegmentedButtons({
  value,
  defaultValue,
  onValueChange,
  multiple = false,
  color = 'primary',
  size = 'normal',
  direction = 'horizontal',
  disabled = false,
  loopFocus = true,
  showCheckIcon = true,
  'aria-label': ariaLabel,
  className,
  children,
  ref,
  ...rest
}: SegmentedButtonsProps): ReactNode {
  const formContext = useFormContext()
  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = Boolean(formContext?.readOnly)
  const fallbackDefault: string | string[] = multiple ? [] : ''
  const [currentValue, setValue] = useControllableState<string | string[]>({
    value,
    defaultValue: defaultValue ?? fallbackDefault,
    onChange: onValueChange,
  })

  const groupValue = toGroupArray(currentValue)

  function handleGroupValueChange(nextValues: string[]): void {
    if (isDisabled || isReadOnly) {
      return
    }
    if (multiple) {
      setValue(nextValues)
      return
    }
    const last = nextValues[nextValues.length - 1] ?? ''
    setValue(last)
  }

  return (
    <SegmentedButtonsContext
      value={{ color, size, direction, disabled: isDisabled, showCheckIcon }}
    >
      <ToggleGroup
        {...rest}
        ref={ref}
        value={groupValue}
        onValueChange={handleGroupValueChange}
        multiple={multiple}
        disabled={isDisabled}
        aria-readonly={isReadOnly || undefined}
        data-readonly={isReadOnly ? '' : undefined}
        orientation={direction}
        loopFocus={loopFocus}
        aria-label={ariaLabel}
        className={cn(getSegmentedButtonsGroupClass(direction), className)}
      >
        {children}
      </ToggleGroup>
    </SegmentedButtonsContext>
  )
}

export function SegmentedButton({
  value,
  disabled = false,
  icon,
  showCheckIcon,
  className,
  children,
  ref,
  ...rest
}: SegmentedButtonProps): ReactNode {
  const context = useContext(SegmentedButtonsContext)
  const color = context?.color ?? 'primary'
  const size = context?.size ?? 'normal'
  const direction = context?.direction ?? 'horizontal'
  const isDisabled = disabled || Boolean(context?.disabled)
  const shouldShowCheckIcon = showCheckIcon ?? context?.showCheckIcon ?? true
  const rippleRef = useRipple({ disabled: isDisabled })
  const styles = getSegmentedButtonStyles({ color, size, direction })

  function mergedRef(node: HTMLButtonElement | null): () => void {
    if (typeof ref === 'function') {
      ref(node)
    } else if (ref) {
      ;(ref as { current: HTMLButtonElement | null }).current = node
    }
    const cleanupRipple = rippleRef(node)
    return () => {
      cleanupRipple()
      if (typeof ref === 'function') {
        ref(null)
      } else if (ref) {
        ;(ref as { current: HTMLButtonElement | null }).current = null
      }
    }
  }

  return (
    <Toggle
      {...rest}
      ref={mergedRef}
      value={value}
      disabled={isDisabled}
      className={cn(styles.button, className)}
    >
      {shouldShowCheckIcon && <CheckIcon className={styles.checkIcon} />}
      {icon !== undefined && icon !== null && <span className={styles.icon}>{icon}</span>}
      {children !== undefined && children !== null && (
        <span className={styles.label}>{children}</span>
      )}
    </Toggle>
  )
}
