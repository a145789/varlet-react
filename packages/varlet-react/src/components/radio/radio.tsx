import { Radio as BaseRadio } from '@base-ui/react/radio'
import { useId } from 'react'
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { useFormContext } from '../form/form-context'
import { useRadioGroupStyleContext } from './radio-group-context'
import { getRadioStyles } from './radio.styles'
import type { RadioColor, RadioSize } from './radio.styles'

export type { RadioColor, RadioSize }

export interface RadioClassNames {
  /**
   * Custom class name for the wrapping container element when `children` is provided.
   */
  root?: string
  /**
   * Custom class name for the radio outer ring button control.
   */
  control?: string
  /**
   * Custom class name for the animated inner dot indicator.
   */
  indicator?: string
  /**
   * Custom class name for the label element when `children` is provided.
   */
  label?: string
}

export interface RadioProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'defaultValue' | 'onChange' | 'color' | 'size' | 'children' | 'type'
> {
  /**
   * Unique identifying value of the radio within a `<RadioGroup>`.
   */
  value: string | number
  /**
   * Semantic accent color when selected.
   * Inherits from `<RadioGroup>` if omitted, otherwise defaults to `'primary'`.
   */
  color?: RadioColor
  /**
   * Radio circle and label size preset.
   * Inherits from `<RadioGroup>` if omitted, otherwise defaults to `'normal'`.
   */
  size?: RadioSize
  /**
   * Whether the radio ignores user interaction.
   * @default false
   */
  disabled?: boolean
  /**
   * Whether the radio is read-only.
   * @default false
   */
  readOnly?: boolean
  /**
   * HTML id applied to the radio button element.
   */
  id?: string
  /**
   * Accessible label when no visible `children` label is rendered.
   */
  'aria-label'?: string
  /**
   * Id of an element that labels this radio.
   */
  'aria-labelledby'?: string
  /**
   * Custom class name applied to the wrapping container (when `children` is provided)
   * or to the control ring (when standalone).
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: RadioClassNames
  /**
   * Optional label content rendered beside the radio control.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered radio button element.
   */
  ref?: Ref<HTMLButtonElement>
}

export function Radio({
  value,
  color,
  size,
  disabled = false,
  readOnly = false,
  id,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  className,
  classNames,
  children,
  ref,
  ...rest
}: RadioProps): ReactNode {
  const generatedId = useId()
  const groupContext = useRadioGroupStyleContext()
  const formContext = useFormContext()
  const resolvedColor = color ?? groupContext?.color ?? 'primary'
  const resolvedSize = size ?? groupContext?.size ?? 'normal'
  const isDisabled = disabled || Boolean(groupContext?.disabled) || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(groupContext?.readOnly) || Boolean(formContext?.readOnly)
  const rippleRef = useRipple({ disabled: isDisabled || isReadOnly })
  const styles = getRadioStyles({ color: resolvedColor, size: resolvedSize })
  const hasLabel = children !== undefined && children !== null && children !== false
  const controlId = id ?? generatedId
  const labelId = hasLabel ? `${controlId}-label` : undefined

  const control = (
    <BaseRadio.Root
      ref={ref as Ref<HTMLElement>}
      nativeButton
      render={<button type="button" {...rest} />}
      id={controlId}
      value={value}
      disabled={isDisabled}
      readOnly={isReadOnly}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy ?? labelId}
      className={cn(styles.control, classNames?.control, !hasLabel && className)}
    >
      <span ref={rippleRef} aria-hidden="true" className={styles.ripple} />
      <BaseRadio.Indicator className={cn(styles.indicator, classNames?.indicator)} />
    </BaseRadio.Root>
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
