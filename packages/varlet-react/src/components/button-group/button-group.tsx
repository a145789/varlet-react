import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import type { ButtonColor, ButtonSize, ButtonVariant } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { ButtonGroupContext } from './button-group-context'
import type { ButtonGroupContextValue } from './button-group-context'
import { getButtonGroupClasses } from './button-group.styles'
import type { ButtonGroupDirection, ButtonGroupMode } from './button-group.styles'

export { ButtonGroupContext, useButtonGroupContext } from './button-group-context'
export type { ButtonGroupContextValue } from './button-group-context'
export type { ButtonGroupDirection, ButtonGroupMode }

export interface ButtonGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  /**
   * Visual variant applied to child buttons via context.
   * Derived automatically from `mode` for `'text'`, `'outline'`, `'tonal'`, and `'icon-container'`.
   */
  variant?: ButtonVariant
  /**
   * Semantic MD3 color token applied to child buttons via context.
   */
  color?: ButtonColor
  /**
   * Size applied to child buttons via context.
   */
  size?: ButtonSize
  /**
   * Custom background color or CSS gradient (e.g. `'linear-gradient(...)'`) applied
   * seamlessly across the group container.
   */
  background?: string
  /**
   * Custom foreground text and icon color applied to child buttons via context.
   */
  textColor?: string
  /**
   * Group display mode controlling dividers and MD3 connected corner radii.
   * @default 'normal'
   */
  mode?: ButtonGroupMode
  /**
   * Layout direction of the button group.
   * @default 'row'
   */
  direction?: ButtonGroupDirection
  /**
   * Elevation shadow level (`0`–`24`) applied when `mode="normal"`.
   * @default true
   */
  elevation?: boolean | number | string
  /**
   * Stretches the button group to fill the container width.
   * @default false
   */
  block?: boolean
  /**
   * Button elements rendered inside the group.
   */
  children?: ReactNode
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Native React 19 ref to the group container element.
   */
  ref?: Ref<HTMLDivElement>
}

/**
 * Groups multiple `<Button />` elements together with connected MD3 border radii,
 * crisp dividers, and shared context defaults (explicit child `<Button>` props always win).
 */
export function ButtonGroup({
  variant,
  color,
  size,
  background,
  textColor,
  mode = 'normal',
  direction = 'row',
  elevation = true,
  block = false,
  style,
  className,
  children,
  ref,
  ...rest
}: ButtonGroupProps): ReactNode {
  const effectiveVariant: ButtonVariant | undefined =
    mode === 'text'
      ? 'text'
      : mode === 'outline'
        ? 'outlined'
        : mode === 'tonal' || mode === 'icon-container'
          ? 'tonal'
          : (variant ?? (elevation ? 'elevated' : color ? 'filled' : undefined))
  const elevationClass = mode === 'normal' ? formatElevation(elevation, 2) : undefined

  const mergedStyle: CSSProperties | undefined =
    background || textColor || style
      ? {
          ...style,
          ...(background ? { background } : undefined),
          ...(textColor ? { color: textColor } : undefined),
        }
      : undefined

  const contextValue: ButtonGroupContextValue = {
    variant: effectiveVariant,
    color,
    size,
    background: background ? 'transparent' : undefined,
    textColor,
    mode,
    direction,
    elevation,
  }

  return (
    <ButtonGroupContext value={contextValue}>
      <div
        {...rest}
        ref={ref}
        role={rest.role ?? 'group'}
        data-mode={mode}
        data-direction={direction}
        style={mergedStyle}
        className={cn(
          getButtonGroupClasses({
            direction,
            mode,
            variant: effectiveVariant,
            block,
          }),
          elevationClass,
          className,
        )}
      >
        {children}
      </div>
    </ButtonGroupContext>
  )
}
