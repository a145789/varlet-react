import { createContext, useContext } from 'react'
import type { Context, HTMLAttributes, ReactNode, Ref } from 'react'
import type { ButtonColor, ButtonSize, ButtonVariant } from '../../provider/varlet-provider'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/style'
import { getButtonGroupClasses } from './button-group.styles'
import type { ButtonGroupDirection, ButtonGroupMode } from './button-group.styles'

export type { ButtonGroupDirection, ButtonGroupMode }

export interface ButtonGroupContextValue {
  /** Shared button visual variant. */
  variant?: ButtonVariant
  /** Shared button semantic color. */
  color?: ButtonColor
  /** Shared button size. */
  size?: ButtonSize
  /** Button group layout mode. */
  mode: ButtonGroupMode
  /** Stack direction. */
  direction: ButtonGroupDirection
  /** Group elevation level. */
  elevation: boolean | number | string
}

export const ButtonGroupContext: Context<ButtonGroupContextValue | null> =
  createContext<ButtonGroupContextValue | null>(null)

/**
 * Returns the nearest `ButtonGroupContextValue`, or `null` outside `<ButtonGroup>`.
 */
export function useButtonGroupContext(): ButtonGroupContextValue | null {
  return useContext(ButtonGroupContext)
}

export interface ButtonGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  /**
   * Visual variant applied to child buttons via CSS child selectors and context.
   * Defaults to `'filled'` when `color` is specified in `normal` mode.
   */
  variant?: ButtonVariant
  /**
   * Semantic MD3 color token applied to child buttons.
   */
  color?: ButtonColor
  /**
   * Size applied to child buttons.
   */
  size?: ButtonSize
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
   * @default false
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
 * shared context values, and Tailwind child selector styling (zero coupling to `Button` internals).
 */
export function ButtonGroup({
  variant,
  color,
  size,
  mode = 'normal',
  direction = 'row',
  elevation = false,
  block = false,
  className,
  children,
  ref,
  ...rest
}: ButtonGroupProps): ReactNode {
  const effectiveVariant: ButtonVariant | undefined =
    mode === 'text' ? 'text' : (variant ?? (color ? 'filled' : undefined))
  const elevationClass = mode === 'normal' ? formatElevation(elevation, 2) : undefined

  const contextValue: ButtonGroupContextValue = {
    variant: effectiveVariant,
    color,
    size,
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
        className={cn(
          getButtonGroupClasses({
            direction,
            mode,
            block,
            size,
            variant: effectiveVariant,
            color,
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
