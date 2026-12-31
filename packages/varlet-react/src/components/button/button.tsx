import { Button as BaseButton } from '@base-ui/react/button'
import type { ButtonProps as BaseButtonProps } from '@base-ui/react/button'
import { useState } from 'react'
import type { CSSProperties, MouseEvent, ReactNode, Ref } from 'react'
import { useRipple } from '../../hooks/use-ripple'
import { useVarletContext } from '../../provider/varlet-context'
import type { ButtonColor, ButtonSize, ButtonVariant } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { useButtonGroupContext } from '../button-group/button-group-context'
import { Loading } from '../loading'
import type { LoadingColor, LoadingSize } from '../loading'
import { getButtonClasses } from './button.styles'
import type { ButtonShape } from './button.styles'

export type { ButtonColor, ButtonShape, ButtonSize, ButtonVariant }

/**
 * Loading indicator style rendered when a button is loading.
 * Matches Vue Varlet's 5 loading indicator variants.
 */
export type ButtonLoadingType = 'circle' | 'wave' | 'cube' | 'rect' | 'disappear'

export interface ButtonProps extends Omit<BaseButtonProps, 'className' | 'color' | 'onClick'> {
  /**
   * Visual variant following Material Design 3 button hierarchy.
   * Falls back to parent `<ButtonGroup>` or `VarletProvider` defaults.
   * @default 'filled'
   */
  variant?: ButtonVariant
  /**
   * Semantic color token from the unified 6-color palette.
   * Falls back to parent `<ButtonGroup>` or `VarletProvider` defaults.
   * @default 'default'
   */
  color?: ButtonColor
  /**
   * Button height, padding, and typography size.
   * Falls back to parent `<ButtonGroup>` or `VarletProvider` defaults.
   * @default 'normal'
   */
  size?: ButtonSize
  /**
   * Button border radius and layout shape.
   * @default 'pill'
   */
  shape?: ButtonShape
  /**
   * Renders MD3 square/circular icon-container styling matching Vue Varlet.
   * @default false
   */
  iconContainer?: boolean
  /**
   * Whether the button stretches to fill its container width.
   * @default false
   */
  block?: boolean
  /**
   * Displays a loading indicator centered over the hidden label and blocks clicks.
   * @default false
   */
  loading?: boolean
  /**
   * Indicator animation style used when `loading` or `autoLoading` is active.
   * @default 'circle'
   */
  loadingType?: ButtonLoadingType
  /**
   * Size preset passed to the internal `<Loading />` indicator.
   * Defaults to `'mini'` when omitted.
   */
  loadingSize?: LoadingSize
  /**
   * Color passed to the internal `<Loading />` indicator.
   * @default 'currentColor'
   */
  loadingColor?: LoadingColor
  /**
   * Radius passed to the internal `<Loading />` indicator.
   */
  loadingRadius?: number | string
  /**
   * Whether the button can receive keyboard focus. When `false`, `tabIndex` is set to `-1`.
   * @default true
   */
  focusable?: boolean
  /**
   * Automatically activates the loading state when `onClick` returns a Promise,
   * clearing it once the Promise settles.
   * @default false
   */
  autoLoading?: boolean
  /**
   * Custom background color or CSS gradient (e.g. `'#66bb6a'` or `'linear-gradient(...)'`).
   */
  background?: string
  /**
   * Custom foreground text and icon color (e.g. `'#ffffff'`).
   */
  textColor?: string
  /**
   * Whether to show the pointer/keyboard ripple effect.
   * Falls back to `VarletProvider`'s button defaults and global `ripple` setting.
   */
  ripple?: boolean
  /**
   * Elevation shadow level (`0`–`24`). Defaults to level `2` when `variant="elevated"` outside `<ButtonGroup>`.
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

interface ButtonLoadingIndicatorProps {
  type: ButtonLoadingType
  size: LoadingSize
  color: LoadingColor
  radius?: number | string
}

function ButtonLoadingIndicator({
  type,
  size,
  color,
  radius,
}: ButtonLoadingIndicatorProps): ReactNode {
  return (
    <Loading
      type={type}
      size={size}
      color={color}
      radius={radius}
      className="pointer-events-none gap-0"
      data-loading-type={type}
    />
  )
}

export function Button({
  variant,
  color,
  size,
  shape = 'pill',
  iconContainer = false,
  block = false,
  loading = false,
  loadingType = 'circle',
  loadingSize,
  loadingColor = 'currentColor',
  loadingRadius,
  autoLoading = false,
  focusable = true,
  background,
  textColor,
  ripple,
  elevation,
  startIcon,
  endIcon,
  disabled = false,
  style,
  className,
  onClick,
  children,
  tabIndex,
  ref,
  ...rest
}: ButtonProps): ReactNode {
  const { defaults, ripple: globalRipple } = useVarletContext()
  const groupContext = useButtonGroupContext()
  const [internalLoading, setInternalLoading] = useState(false)

  const resolvedVariant = variant ?? groupContext?.variant ?? defaults.button?.variant ?? 'filled'
  const resolvedColor = color ?? groupContext?.color ?? defaults.button?.color ?? 'default'
  const resolvedSize = size ?? groupContext?.size ?? defaults.button?.size ?? 'normal'
  const resolvedRipple = ripple ?? defaults.button?.ripple ?? globalRipple
  const resolvedBackground = background ?? groupContext?.background
  const resolvedTextColor = textColor ?? groupContext?.textColor

  const isLoading = loading || internalLoading
  const isDisabled = disabled || isLoading

  const rippleRef = useRipple({ disabled: isDisabled || !resolvedRipple })

  const elevationClass =
    elevation !== undefined
      ? formatElevation(elevation, 2)
      : groupContext !== null
        ? undefined
        : resolvedVariant === 'elevated' && !disabled
          ? formatElevation(true, 2)
          : undefined

  const mergedStyle: CSSProperties | undefined =
    (!disabled && (resolvedBackground || resolvedTextColor)) || style
      ? {
          ...style,
          ...(!disabled && resolvedBackground ? { background: resolvedBackground } : undefined),
          ...(!disabled && resolvedTextColor ? { color: resolvedTextColor } : undefined),
        }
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
      tabIndex={focusable ? tabIndex : -1}
      data-loading={isLoading ? '' : undefined}
      data-icon-container={iconContainer ? '' : undefined}
      aria-busy={isLoading || undefined}
      style={mergedStyle}
      onClick={handleClick}
      className={cn(
        getButtonClasses({
          variant: resolvedVariant,
          color: resolvedColor,
          size: resolvedSize,
          shape,
          iconContainer,
          block,
          loading: isLoading,
          disabled,
        }),
        elevationClass,
        className,
      )}
    >
      {isLoading && (
        <span
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <ButtonLoadingIndicator
            type={loadingType}
            size={loadingSize ?? 'mini'}
            color={loadingColor}
            radius={loadingRadius}
          />
        </span>
      )}
      <span
        className={cn(
          'inline-flex items-center justify-center gap-[inherit]',
          isLoading && 'opacity-0',
        )}
      >
        {startIcon}
        {children}
        {endIcon}
      </span>
    </BaseButton>
  )
}
