import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getShimmerTextClasses } from './shimmer-text.styles'

export type ShimmerTextColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'

const COLOR_MAP: Record<ShimmerTextColor, string> = {
  default: 'var(--color-on-surface)',
  primary: 'var(--color-primary)',
  info: 'var(--color-info)',
  success: 'var(--color-success)',
  warning: 'var(--color-warning)',
  danger: 'var(--color-danger)',
}

const SHIMMER_KEYFRAMES_CSS = `
@keyframes var-shimmer-text-sweep {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -200% 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .var-shimmer-text {
    animation: none !important;
  }
}
`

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
   * @default 'color-mix(in srgb, var(--color-surface) 88%, white)'
   */
  shimmerColor?: string
  /**
   * Duration of one shimmer cycle. Numbers are interpreted as seconds.
   * @default 2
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
 * Renders animated gradient shimmer text powered by a hoisted CSS keyframe
 * (`prefers-reduced-motion` aware) and MD3 semantic color tokens.
 */
export function ShimmerText({
  color = 'default',
  shimmerColor = 'color-mix(in srgb, var(--color-surface) 88%, white)',
  duration = 2,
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
        color: baseColor,
        ...style,
      }
    : {
        ['--shimmer-base' as string]: baseColor,
        backgroundImage: `linear-gradient(110deg, ${baseColor} 20%, ${shimmerColor} 50%, ${baseColor} 80%)`,
        backgroundSize: `${resolvedSpread} 100%`,
        backgroundRepeat: 'no-repeat',
        animation: `var-shimmer-text-sweep ${resolvedDuration} linear infinite`,
        ...style,
      }

  return (
    <>
      <style href="var-shimmer-text" precedence="default">
        {SHIMMER_KEYFRAMES_CSS}
      </style>
      <span
        {...rest}
        ref={ref}
        data-disabled={disabled ? '' : undefined}
        style={shimmerStyle}
        className={cn(getShimmerTextClasses(disabled), className)}
      >
        {children}
      </span>
    </>
  )
}
