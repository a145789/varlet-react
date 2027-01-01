import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getShimmerTextClasses } from './shimmer-text.styles'

export type ShimmerTextColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'

const COLOR_MAP: Record<ShimmerTextColor, string> = {
  default: 'var(--color-on-surface-variant)',
  primary: 'var(--color-primary)',
  info: 'var(--color-info)',
  success: 'var(--color-success)',
  warning: 'var(--color-warning)',
  danger: 'var(--color-danger)',
}

export interface ShimmerTextProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  'className' | 'color' | 'style'
> {
  /**
   * Base text color. Accepts any MD3 semantic color token or custom CSS color string.
   * @default 'default'
   */
  color?: ShimmerTextColor | (string & {})
  /**
   * Highlight sheen color swept across the text.
   * Defaults to the `--color-shimmer-text-highlight` theme color (`#fff` in light mode, `#000` in dark mode).
   */
  shimmerColor?: string
  /**
   * Duration of one shimmer cycle. Numbers are interpreted as seconds.
   * @default 1.4
   */
  duration?: number | string
  /**
   * Background width multiplier controlling the highlight spread.
   * @default '200%'
   */
  spread?: number | string
  /**
   * Disables the shimmer animation and renders solid text.
   * @default false
   */
  disabled?: boolean
  /**
   * Custom inline styles merged onto the root `<span>`.
   */
  style?: CSSProperties
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Text content to illuminate with the shimmer gradient.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the `<span>` element.
   */
  ref?: Ref<HTMLSpanElement>
}

function formatDuration(duration: number | string): string {
  return typeof duration === 'number' ? `${duration}s` : duration
}

function formatSpread(spread: number | string): string {
  return typeof spread === 'number' ? `${spread}%` : spread
}

/**
 * Renders animated gradient shimmer text powered by the shared `var-shimmer-text`
 * keyframe (`prefers-reduced-motion` aware) and MD3 semantic color tokens.
 */
export function ShimmerText({
  color = 'default',
  shimmerColor,
  duration = 1.4,
  spread = '200%',
  disabled = false,
  style,
  className,
  children,
  ref,
  ...rest
}: ShimmerTextProps): ReactNode {
  const baseColor = color in COLOR_MAP ? COLOR_MAP[color as ShimmerTextColor] : color
  const resolvedDuration = formatDuration(duration)
  const resolvedSpread = formatSpread(spread)

  const shimmerStyle: CSSProperties = disabled
    ? {
        ['--shimmer-base' as string]: baseColor,
        ['--shimmer-text-color' as string]: baseColor,
        color: baseColor,
        WebkitTextFillColor: baseColor,
        ...style,
      }
    : {
        ['--shimmer-base' as string]: baseColor,
        ['--shimmer-text-color' as string]: baseColor,
        ...(shimmerColor !== undefined
          ? { ['--shimmer-text-highlight-color' as string]: shimmerColor }
          : undefined),
        ['--shimmer-text-duration' as string]: resolvedDuration,
        backgroundSize: `${resolvedSpread} 100%, 100% 100%`,
        animation: `var-shimmer-text ${resolvedDuration} linear infinite`,
        ...style,
      }

  return (
    <span
      {...rest}
      ref={ref}
      data-disabled={disabled ? '' : undefined}
      style={shimmerStyle}
      className={cn(getShimmerTextClasses(disabled), className)}
    >
      {children}
    </span>
  )
}
