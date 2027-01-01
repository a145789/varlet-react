import { Switch as BaseSwitch } from '@base-ui/react/switch'
import { useState } from 'react'
import type { ButtonHTMLAttributes, CSSProperties, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { useFormContext } from '../form/form-context'
import { getSwitchStyles } from './switch.styles'
import type { SwitchColor, SwitchSize, SwitchVariant } from './switch.styles'

export type { SwitchColor, SwitchSize, SwitchVariant }

export interface SwitchClassNames {
  /**
   * Custom class name for the switch interactive button root element.
   */
  root?: string
  /**
   * Custom class name for the switch track background element.
   */
  track?: string
  /**
   * Custom class name for the circular ripple halo element around the handle.
   */
  ripple?: string
  /**
   * Custom class name for the movable switch thumb element.
   */
  thumb?: string
}

export interface SwitchProps extends Omit<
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
   * Visual silhouette variant. `'classic'` matches Vue Varlet's default thin track with raised thumb;
   * `'md3'` renders the full Material Design 3 capsule switch.
   * @default 'classic'
   */
  variant?: SwitchVariant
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
   * Custom CSS color applied when checked (overrides `color` unless `errorMessage` is set).
   */
  activeColor?: string
  /**
   * Custom CSS color applied when unchecked (overrides default off color unless `errorMessage` is set).
   */
  inactiveColor?: string
  /**
   * Custom CSS color applied when unchecked (Vue Varlet parity alias; `inactiveColor` takes precedence when both are set).
   */
  closeColor?: string
  /**
   * Elevation shadow level for the switch thumb (`true` maps to level `2`).
   * @default true
   */
  buttonElevation?: boolean | number | string
  /**
   * Custom CSS color applied to the loading spinner inside the thumb.
   */
  loadingColor?: string
  /**
   * Validation error message displayed below the switch with danger track and thumb styling.
   */
  errorMessage?: ReactNode
  /**
   * Sync or async guard invoked before committing a toggle.
   * Return `false` (or a promise resolving to `false`) to cancel the change.
   */
  beforeChange?: (nextChecked: boolean) => boolean | void | Promise<boolean | void>
  /**
   * Defers internal state updates until confirmed via `beforeChange` or a controlled parent.
   * When `true` without `beforeChange`, `onCheckedChange` is invoked without mutating internal state.
   * @default false
   */
  lazyChange?: boolean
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
   * Custom class name applied to the switch root button.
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

function SwitchSpinner({ color, className }: { color?: string; className?: string }): ReactNode {
  return (
    <svg
      className={cn('shrink-0 animate-[var-spin_0.75s_linear_infinite]', className)}
      viewBox="0 0 24 24"
      fill="none"
      style={color !== undefined ? { color } : undefined}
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
  variant = 'classic',
  color = 'primary',
  size = 'normal',
  activeColor,
  inactiveColor,
  closeColor,
  buttonElevation = true,
  loadingColor,
  errorMessage,
  beforeChange,
  lazyChange = false,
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
  ...rest
}: SwitchProps): ReactNode {
  const formContext = useFormContext()
  const [isChecked, setIsChecked] = useControllableState<boolean>({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  })
  const [pending, setPending] = useState(false)

  const hasError =
    errorMessage !== undefined &&
    errorMessage !== null &&
    errorMessage !== false &&
    errorMessage !== ''
  const isLoading = loading || pending
  const isDisabled = disabled || Boolean(formContext?.disabled) || isLoading
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const resolvedInactiveColor = inactiveColor ?? closeColor
  const rippleColor = hasError
    ? 'var(--color-danger)'
    : isChecked
      ? activeColor
      : resolvedInactiveColor
  const rippleRef = useRipple({
    disabled: isDisabled || isReadOnly,
    color: rippleColor,
  })

  const styles = getSwitchStyles({
    variant,
    color,
    size,
    loading: isLoading,
    error: hasError,
  })
  const thumbElevationClass = formatElevation(buttonElevation, 2)

  const checkedAttr = isChecked ? '' : undefined
  const uncheckedAttr = isChecked ? undefined : ''

  let trackStyle: CSSProperties | undefined
  let thumbStyle: CSSProperties | undefined
  let rippleStyle: CSSProperties | undefined

  if (!hasError) {
    if (isChecked && activeColor) {
      trackStyle = { backgroundColor: activeColor, borderColor: 'transparent' }
      rippleStyle = { color: activeColor }
      thumbStyle =
        variant === 'classic'
          ? { backgroundColor: activeColor, borderColor: 'transparent' }
          : { color: activeColor }
    } else if (!isChecked && resolvedInactiveColor) {
      trackStyle =
        variant === 'classic'
          ? { backgroundColor: resolvedInactiveColor, borderColor: 'transparent' }
          : { borderColor: resolvedInactiveColor }
      rippleStyle = { color: resolvedInactiveColor }
      thumbStyle =
        variant === 'classic'
          ? { backgroundColor: resolvedInactiveColor, borderColor: 'transparent' }
          : { backgroundColor: resolvedInactiveColor }
    }
  }

  function handleCheckedChange(nextChecked: boolean): void {
    if (isReadOnly || isDisabled) {
      return
    }
    if (!beforeChange) {
      if (lazyChange) {
        onCheckedChange?.(nextChecked)
        return
      }
      setIsChecked(nextChecked)
      return
    }

    const result = beforeChange(nextChecked)
    if (result === false) {
      return
    }

    if (result && typeof (result as PromiseLike<unknown>).then === 'function') {
      setPending(true)
      Promise.resolve(result)
        .then((resolved) => {
          if (resolved !== false) {
            setIsChecked(nextChecked)
          }
        })
        .catch(() => {
          // Keep current state when beforeChange rejects.
        })
        .finally(() => {
          setPending(false)
        })
      return
    }

    setIsChecked(nextChecked)
  }

  const switchControl = (
    <BaseSwitch.Root
      ref={ref as Ref<HTMLElement>}
      nativeButton
      render={<button type="button" {...rest} />}
      id={id}
      checked={isChecked}
      onCheckedChange={handleCheckedChange}
      disabled={isDisabled}
      readOnly={isReadOnly}
      required={required}
      name={name}
      value={value}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-busy={isLoading || undefined}
      aria-invalid={hasError || undefined}
      data-loading={isLoading ? '' : undefined}
      data-variant={variant}
      data-invalid={hasError ? '' : undefined}
      className={cn(styles.root, classNames?.root, className)}
    >
      <span
        aria-hidden="true"
        data-checked={checkedAttr}
        data-unchecked={uncheckedAttr}
        data-invalid={hasError ? '' : undefined}
        style={trackStyle}
        className={cn(styles.track, classNames?.track)}
      />
      <span
        ref={rippleRef}
        data-checked={checkedAttr}
        data-unchecked={uncheckedAttr}
        data-invalid={hasError ? '' : undefined}
        style={rippleStyle}
        className={cn(styles.ripple, classNames?.ripple)}
      >
        <BaseSwitch.Thumb
          data-invalid={hasError ? '' : undefined}
          style={thumbStyle}
          className={cn(styles.thumb, thumbElevationClass, classNames?.thumb)}
        >
          {isLoading && <SwitchSpinner color={loadingColor} className={styles.loading} />}
        </BaseSwitch.Thumb>
      </span>
    </BaseSwitch.Root>
  )

  if (!hasError) {
    return switchControl
  }

  return (
    <div className={styles.field}>
      {switchControl}
      <span role="alert" className={styles.errorMessage}>
        {errorMessage}
      </span>
    </div>
  )
}
