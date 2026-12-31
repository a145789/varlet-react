import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { useId } from 'react'
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { useFormContext } from '../form/form-context'
import { useCheckboxGroupStyleContext } from './checkbox-group-context'
import { getCheckboxStyles } from './checkbox.styles'
import type { CheckboxColor, CheckboxSize } from './checkbox.styles'

export type { CheckboxColor, CheckboxSize }

export interface CheckboxClassNames {
  /**
   * Custom class name for the wrapping `<label>` element when `children` is provided.
   */
  root?: string
  /**
   * Custom class name for the checkbox button control box.
   */
  control?: string
  /**
   * Custom class name for the checked/indeterminate indicator wrapper.
   */
  indicator?: string
  /**
   * Custom class name for the label text span when `children` is provided.
   */
  label?: string
}

export interface CheckboxProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  | 'value'
  | 'defaultValue'
  | 'checked'
  | 'defaultChecked'
  | 'onChange'
  | 'color'
  | 'size'
  | 'children'
  | 'type'
> {
  /**
   * Controlled checked state of the checkbox.
   */
  checked?: boolean
  /**
   * Initial checked state when uncontrolled.
   * @default false
   */
  defaultChecked?: boolean
  /**
   * Event handler called when the checkbox is toggled.
   */
  onCheckedChange?: (checked: boolean) => void
  /**
   * Whether the checkbox is in an indeterminate (mixed) state.
   * @default false
   */
  indeterminate?: boolean
  /**
   * Value identifying this checkbox inside a `<CheckboxGroup>` or form submission.
   */
  value?: string
  /**
   * Identifies the field when a form is submitted.
   */
  name?: string
  /**
   * Semantic accent color when checked or indeterminate.
   * Inherits from `<CheckboxGroup>` if omitted, otherwise defaults to `'primary'`.
   */
  color?: CheckboxColor
  /**
   * Checkbox box and label size preset.
   * Inherits from `<CheckboxGroup>` if omitted, otherwise defaults to `'normal'`.
   */
  size?: CheckboxSize
  /**
   * Whether the checkbox ignores user interaction.
   * @default false
   */
  disabled?: boolean
  /**
   * Whether the checkbox is read-only.
   * @default false
   */
  readOnly?: boolean
  /**
   * Whether the checkbox must be checked before submitting a form.
   * @default false
   */
  required?: boolean
  /**
   * HTML id applied to the checkbox button element.
   */
  id?: string
  /**
   * Accessible label when no visible `children` label is rendered.
   */
  'aria-label'?: string
  /**
   * Id of an element that labels this checkbox.
   */
  'aria-labelledby'?: string
  /**
   * Custom class name applied to the wrapping `<label>` (when `children` is provided)
   * or to the control box (when standalone).
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: CheckboxClassNames
  /**
   * Optional label content rendered beside the checkbox control inside a `<label>`.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered checkbox button element.
   */
  ref?: Ref<HTMLButtonElement>
}

function CheckIcon(): ReactNode {
  return (
    <svg className="h-[80%] w-[80%]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8.5 6.5 11.5 12.5 4.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MinusIcon(): ReactNode {
  return (
    <svg className="h-[80%] w-[80%]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8h9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export function Checkbox({
  checked,
  defaultChecked = false,
  onCheckedChange,
  indeterminate = false,
  value,
  name,
  color,
  size,
  disabled = false,
  readOnly = false,
  required = false,
  id,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  className,
  classNames,
  children,
  ref,
  ...rest
}: CheckboxProps): ReactNode {
  const generatedId = useId()
  const groupContext = useCheckboxGroupStyleContext()
  const formContext = useFormContext()
  const resolvedColor = color ?? groupContext?.color ?? 'primary'
  const resolvedSize = size ?? groupContext?.size ?? 'normal'
  const isDisabled = disabled || Boolean(groupContext?.disabled) || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(groupContext?.readOnly) || Boolean(formContext?.readOnly)
  const rippleRef = useRipple({ disabled: isDisabled || isReadOnly })
  const styles = getCheckboxStyles({ color: resolvedColor, size: resolvedSize })
  const hasLabel = children !== undefined && children !== null && children !== false
  const controlId = id ?? generatedId
  const labelId = hasLabel ? `${controlId}-label` : undefined

  const control = (
    <BaseCheckbox.Root
      ref={ref as Ref<HTMLElement>}
      nativeButton
      render={<button type="button" {...rest} />}
      id={controlId}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange ? (nextChecked) => onCheckedChange(nextChecked) : undefined}
      indeterminate={indeterminate}
      value={value}
      name={name}
      disabled={isDisabled}
      readOnly={isReadOnly}
      required={required}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy ?? labelId}
      className={cn(styles.control, classNames?.control, !hasLabel && className)}
    >
      <span ref={rippleRef} aria-hidden="true" className={styles.ripple} />
      <BaseCheckbox.Indicator
        className={cn(styles.indicator, classNames?.indicator)}
        render={(indicatorProps, state) => (
          <span {...indicatorProps}>{state.indeterminate ? <MinusIcon /> : <CheckIcon />}</span>
        )}
      />
    </BaseCheckbox.Root>
  )

  if (!hasLabel) {
    return control
  }

  return (
    <div
      className={cn(styles.root, classNames?.root, className)}
      data-disabled={isDisabled ? '' : undefined}
      data-readonly={isReadOnly ? '' : undefined}
    >
      {control}
      <label
        id={labelId}
        htmlFor={controlId}
        className={cn(
          'cursor-pointer data-[disabled]:cursor-not-allowed data-[readonly]:cursor-default',
          styles.label,
          classNames?.label,
        )}
        data-disabled={isDisabled ? '' : undefined}
        data-readonly={isReadOnly ? '' : undefined}
      >
        {children}
      </label>
    </div>
  )
}
