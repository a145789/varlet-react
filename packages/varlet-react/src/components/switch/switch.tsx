import { Switch as BaseSwitch } from '@base-ui/react/switch'
import type { ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getSwitchStyles } from './switch.styles'
import type { SwitchColor, SwitchSize } from './switch.styles'

export type { SwitchColor, SwitchSize }

export interface SwitchClassNames {
  /**
   * Custom class name for the switch track root element.
   */
  root?: string
  /**
   * Custom class name for the movable switch thumb element.
   */
  thumb?: string
}

export interface SwitchProps {
  /**
   * Controlled checked state of the switch.
   */
  checked?: boolean
  /**
   * Initial checked state when uncontrolled.
   * @default false
   */
  defaultChecked?: boolean
  /**
   * Event handler called when the switch is toggled.
   */
  onCheckedChange?: (checked: boolean) => void
  /**
   * Semantic accent color when checked.
   * @default 'primary'
   */
  color?: SwitchColor
  /**
   * Track and thumb size preset.
   * @default 'normal'
   */
  size?: SwitchSize
  /**
   * Displays an inline SVG spinner inside the thumb and prevents toggling.
   * @default false
   */
  loading?: boolean
  /**
   * Whether the switch ignores user interaction.
   * @default false
   */
  disabled?: boolean
  /**
   * Whether the switch is read-only.
   * @default false
   */
  readOnly?: boolean
  /**
   * Identifies the field when a form is submitted.
   */
  name?: string
  /**
   * Value submitted with the form when checked.
   */
  value?: string
  /**
   * Whether the switch must be checked before submitting a form.
   * @default false
   */
  required?: boolean
  /**
   * HTML id applied to the switch button element.
   */
  id?: string
  /**
   * Accessible label when no visible `<label>` is associated.
   */
  'aria-label'?: string
  /**
   * Id of an element that labels this switch.
   */
  'aria-labelledby'?: string
  /**
   * Custom class name applied to the switch root track.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: SwitchClassNames
  /**
   * Native React 19 ref to the rendered button element.
   */
  ref?: Ref<HTMLButtonElement>
}

function SwitchSpinner(): ReactNode {
  return (
    <svg
      className="h-[70%] w-[70%] shrink-0 animate-[var-spin_0.75s_linear_infinite]"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  color = 'primary',
  size = 'normal',
  loading = false,
  disabled = false,
  readOnly = false,
  name,
  value,
  required = false,
  id,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  className,
  classNames,
  ref,
}: SwitchProps): ReactNode {
  const isDisabled = disabled || loading
  const styles = getSwitchStyles({ color, size, loading })

  return (
    <BaseSwitch.Root
      ref={ref as Ref<HTMLElement>}
      nativeButton
      render={<button type="button" />}
      id={id}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange ? (nextChecked) => onCheckedChange(nextChecked) : undefined}
      disabled={isDisabled}
      readOnly={readOnly}
      required={required}
      name={name}
      value={value}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-busy={loading || undefined}
      data-loading={loading ? '' : undefined}
      className={cn(styles.root, classNames?.root, className)}
    >
      <BaseSwitch.Thumb className={cn(styles.thumb, classNames?.thumb)}>
        {loading && <SwitchSpinner />}
      </BaseSwitch.Thumb>
    </BaseSwitch.Root>
  )
}
