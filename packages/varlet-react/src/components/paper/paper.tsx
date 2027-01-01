import type { CSSProperties, HTMLAttributes, MouseEvent, ReactNode, Ref } from 'react'
import { useHover } from '../../hooks/use-hover'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { toSizeUnit } from '../../utils/style'
import { getPaperClasses } from './paper.styles'
import type { PaperSurface, PaperVariant } from './paper.styles'

export type { PaperSurface, PaperVariant }

export interface PaperRippleOptions {
  /** Disables the ripple wave. */
  disabled?: boolean
  /** Custom CSS color for the ripple wave. */
  color?: string
}

export interface PaperHoverableOptions {
  /** Disables the hover overlay. */
  disabled?: boolean
  /** Custom CSS color for the hover overlay. */
  color?: string
}

export interface PaperActiveOptions {
  /** Custom CSS color for the active overlay and tint. */
  color?: string
}

export interface PaperProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'className' | 'style' | 'onClick'
> {
  /**
   * Elevation shadow level (`0`–`24`). Defaults to `2` when `true`.
   * Applied when `variant="standard"`.
   * @default false
   */
  elevation?: boolean | number | string
  /**
   * Surface visual variant.
   * @default 'standard'
   */
  variant?: PaperVariant
  /**
   * Surface tone level when `variant="standard"`.
   * @default 'default'
   */
  surface?: PaperSurface
  /**
   * Renders the paper as a circle/pill (`border-radius: 9999px`).
   * @default false
   */
  round?: boolean
  /**
   * Custom border radius (`number` values convert to `px`).
   */
  radius?: number | string
  /**
   * Explicit width (`number` values convert to `px`).
   */
  width?: number | string
  /**
   * Explicit height (`number` values convert to `px`).
   */
  height?: number | string
  /**
   * Displays the paper as `inline-flex` instead of `block`.
   * @default false
   */
  inline?: boolean
  /**
   * Enables the MD3 ripple effect via `useRipple`, or passes ripple options.
   * @default false
   */
  ripple?: boolean | PaperRippleOptions
  /**
   * Enables a subtle MD3 hover state layer via `useHover`, or passes hover options.
   * @default false
   */
  hoverable?: boolean | PaperHoverableOptions
  /**
   * Marks the paper as active with a tinted overlay.
   * @default false
   */
  active?: boolean | PaperActiveOptions
  /**
   * Disables interaction and applies disabled styling.
   * @default false
   */
  disabled?: boolean
  /**
   * Click handler suppressed when `disabled` is true.
   */
  onClick?: (event: MouseEvent<HTMLDivElement>) => void
  /**
   * Inline styles merged with size/radius styles.
   */
  style?: CSSProperties
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Content inside the paper surface.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the root `<div>`.
   */
  ref?: Ref<HTMLDivElement>
}

/**
 * Elevated MD3 surface container supporting shadows, shape/size props,
 * hover/active state overlays, and `useRipple`.
 */
export function Paper({
  elevation = false,
  variant = 'standard',
  surface = 'default',
  round = false,
  radius,
  width,
  height,
  inline = false,
  ripple = false,
  hoverable = false,
  active = false,
  disabled = false,
  onClick,
  style,
  className,
  children,
  ref,
  ...rest
}: PaperProps): ReactNode {
  const rippleEnabled =
    !disabled && (typeof ripple === 'object' ? !ripple.disabled : Boolean(ripple))
  const rippleColor = typeof ripple === 'object' ? ripple.color : undefined

  const hoverEnabled =
    !disabled && (typeof hoverable === 'object' ? !hoverable.disabled : Boolean(hoverable))
  const hoverColor = typeof hoverable === 'object' ? hoverable.color : undefined

  const isActive = !disabled && (typeof active === 'object' ? true : Boolean(active))
  const activeColor = typeof active === 'object' ? active.color : undefined

  const rippleRef = useRipple({ disabled: !rippleEnabled, color: rippleColor })
  const { ref: hoverRef, isHovered } = useHover({ disabled: !hoverEnabled })

  const elevationClass = variant === 'standard' ? formatElevation(elevation, 2) : undefined

  const paperStyle: CSSProperties = {
    width: toSizeUnit(width),
    height: toSizeUnit(height),
    borderRadius: toSizeUnit(radius),
    ...style,
  }

  function setMergedRef(node: HTMLDivElement | null): () => void {
    const cleanupRipple = rippleRef(node)
    const cleanupHover = hoverRef(node)
    let cleanupUserRef: (() => void) | void

    if (typeof ref === 'function') {
      cleanupUserRef = ref(node)
    } else if (ref != null) {
      ref.current = node
    }

    return () => {
      cleanupRipple()
      cleanupHover()
      if (typeof cleanupUserRef === 'function') {
        cleanupUserRef()
      } else if (ref != null && typeof ref !== 'function') {
        ref.current = null
      }
    }
  }

  const handleClick = (event: MouseEvent<HTMLDivElement>): void => {
    if (disabled) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <div
      {...rest}
      ref={setMergedRef}
      data-variant={variant}
      data-active={isActive ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-hovered={isHovered ? '' : undefined}
      style={paperStyle}
      onClick={handleClick}
      className={cn(
        getPaperClasses({
          variant,
          surface,
          round,
          inline,
          clickable: !disabled && (Boolean(onClick) || hoverEnabled || rippleEnabled),
          disabled,
        }),
        elevationClass,
        className,
      )}
    >
      {children}
      {isActive && (
        <span
          aria-hidden="true"
          data-slot="active-overlay"
          className="pointer-events-none absolute inset-0 bg-primary opacity-20 transition-opacity duration-200" // vue: --paper-active-color --paper-active-opacity
          style={{ backgroundColor: activeColor ?? 'var(--color-primary)' }}
        />
      )}
      {hoverEnabled && (
        <span
          aria-hidden="true"
          data-slot="hover-overlay"
          className={cn(
            'pointer-events-none absolute inset-0 transition-opacity duration-200',
            isHovered ? 'opacity-[0.08]' : 'opacity-0',
          )}
          style={{ backgroundColor: hoverColor ?? 'currentColor' }}
        />
      )}
    </div>
  )
}
