import { Button as BaseButton } from '@base-ui/react/button'
import type { ButtonProps as BaseButtonProps } from '@base-ui/react/button'
import { useState } from 'react'
import type { MouseEvent, ReactNode, Ref } from 'react'
import { useRipple } from '../../hooks/use-ripple'
import { useVarletContext } from '../../provider/varlet-provider'
import type { ButtonColor, ButtonSize, ButtonVariant } from '../../provider/varlet-provider'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/style'
import { getButtonClasses } from './button.styles'
import type { ButtonShape } from './button.styles'

export type { ButtonColor, ButtonShape, ButtonSize, ButtonVariant }

export interface ButtonProps extends Omit<BaseButtonProps, 'className' | 'color' | 'onClick'> {
  /**
   * Visual variant following Material Design 3 button hierarchy.
   * @default 'filled'
   */
  variant?: ButtonVariant
  /**
   * Semantic color token from the unified 6-color palette.
   * @default 'default'
   */
  color?: ButtonColor
  /**
   * Button height, padding, and typography size.
   * @default 'normal'
   */
  size?: ButtonSize
  /**
   * Button border radius and layout shape.
   * @default 'pill'
   */
  shape?: ButtonShape
  /**
   * Whether the button stretches to fill its container width.
   * @default false
   */
  block?: boolean
  /**
   * Displays an inline SVG loading spinner and blocks clicks.
   * @default false
   */
  loading?: boolean
  /**
   * Automatically activates the loading state when `onClick` returns a Promise,
   * clearing it once the Promise settles.
   * @default false
   */
  autoLoading?: boolean
  /**
   * Whether to show the pointer/keyboard ripple effect.
   * Falls back to `VarletProvider`'s button defaults and global `ripple` setting.
   */
  ripple?: boolean
  /**
   * Elevation shadow level (`0`–`24`). Defaults to level `1` when `variant="elevated"`.
   */
  elevation?: boolean | number
  /**
   * Optional icon or element rendered before the button label.
   */
  startIcon?: ReactNode
  /**
   * Optional icon or element rendered after the button label.
   */
  endIcon?: ReactNode
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Click handler. When `autoLoading` is true and this returns a Promise,
   * the button enters loading state until settlement.
   */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => unknown
  /**
   * Native React 19 ref to the rendered button element.
   */
  ref?: Ref<HTMLButtonElement>
}

function isPromiseLike(value: unknown): value is PromiseLike<unknown> {
  return (
    value !== null &&
    (typeof value === 'object' || typeof value === 'function') &&
    typeof (value as PromiseLike<unknown>).then === 'function'
  )
}

function ButtonSpinner(): ReactNode {
  return (
    <svg
      className="h-[1em] w-[1em] shrink-0 animate-[var-spin_0.75s_linear_infinite]"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function Button({
  variant,
  color,
  size,
  shape = 'pill',
  block = false,
  loading = false,
  autoLoading = false,
  ripple,
  elevation,
  startIcon,
  endIcon,
  disabled = false,
  className,
  onClick,
  children,
  ref,
  ...rest
}: ButtonProps): ReactNode {
  const { defaults, ripple: globalRipple } = useVarletContext()
  const [internalLoading, setInternalLoading] = useState(false)

  const resolvedVariant = variant ?? defaults.button?.variant ?? 'filled'
  const resolvedColor = color ?? defaults.button?.color ?? 'default'
  const resolvedSize = size ?? defaults.button?.size ?? 'normal'
  const resolvedRipple = ripple ?? defaults.button?.ripple ?? globalRipple

  const isLoading = loading || internalLoading
  const isDisabled = disabled || isLoading

  const rippleRef = useRipple({ disabled: isDisabled || !resolvedRipple })

  const elevationClass =
    elevation !== undefined
      ? formatElevation(elevation)
      : resolvedVariant === 'elevated' && !isDisabled
        ? formatElevation(true, 1)
        : undefined

  function setButtonRef(node: HTMLButtonElement | null): () => void {
    const cleanupRipple = rippleRef(node)
    let cleanupUserRef: (() => void) | void

    if (typeof ref === 'function') {
      cleanupUserRef = ref(node)
    } else if (ref != null) {
      ref.current = node
    }

    return () => {
      cleanupRipple()
      if (typeof cleanupUserRef === 'function') {
        cleanupUserRef()
      } else if (ref != null && typeof ref !== 'function') {
        ref.current = null
      }
    }
  }

  function handleClick(event: MouseEvent<HTMLButtonElement>): void {
    if (isDisabled) {
      event.preventDefault()
      return
    }

    const result = onClick?.(event)
    if (autoLoading && isPromiseLike(result)) {
      setInternalLoading(true)
      Promise.resolve(result).finally(() => {
        setInternalLoading(false)
      })
    }
  }

  return (
    <BaseButton
      {...rest}
      ref={setButtonRef}
      disabled={isDisabled}
      data-loading={isLoading ? '' : undefined}
      aria-busy={isLoading || undefined}
      onClick={handleClick}
      className={cn(
        getButtonClasses({
          variant: resolvedVariant,
          color: resolvedColor,
          size: resolvedSize,
          shape,
          block,
          loading: isLoading,
        }),
        elevationClass,
        className,
      )}
    >
      {isLoading ? <ButtonSpinner /> : startIcon}
      {children}
      {endIcon}
    </BaseButton>
  )
}
