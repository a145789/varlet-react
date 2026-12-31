import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getLoadingBarStyles } from './loading-bar.styles'
import type { LoadingBarStatus } from './loading-bar.styles'

export type { LoadingBarStatus }

export interface LoadingBarProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'className' | 'style' | 'color'
> {
  /**
   * Current progress percentage from `0` to `100`.
   * @default 0
   */
  progress?: number
  /**
   * Visual status controlling visibility and semantic bar color.
   * @default 'idle'
   */
  status?: LoadingBarStatus
  /**
   * Controls whether the bar is visible regardless of `status`.
   */
  visible?: boolean
  /**
   * Custom CSS color applied when `status` is not `'error'`.
   */
  color?: string
  /**
   * Custom CSS color applied when `status` is `'error'`.
   */
  errorColor?: string
  /**
   * Bar thickness in pixels or any valid CSS length unit.
   * @default 3
   */
  height?: number | string
  /**
   * Top viewport offset in pixels or any valid CSS length unit.
   * @default 0
   */
  top?: number | string
  /**
   * Opacity applied to the bar root. Defaults to `1` while visible and `0` while hidden.
   * @default 0
   */
  opacity?: number
  /**
   * Transition duration in milliseconds applied to the bar root.
   */
  transitionDuration?: number
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Inline styles merged onto the root container.
   */
  style?: CSSProperties
  /**
   * Native React 19 ref to the root container element.
   */
  ref?: Ref<HTMLDivElement>
}

export function LoadingBar({
  progress = 0,
  status = 'idle',
  visible,
  color,
  errorColor,
  height = 3,
  top = 0,
  opacity,
  transitionDuration,
  className,
  style,
  ref,
  ...rest
}: LoadingBarProps): ReactNode {
  const clamped = Math.min(100, Math.max(0, Number.isFinite(progress) ? progress : 0))
  const isVisible = visible ?? status !== 'idle'
  const styles = getLoadingBarStyles(isVisible, status)
  const resolvedHeight = toSizeUnit(height) ?? '3px'
  const resolvedTop = toSizeUnit(top) ?? '0px'
  const scale = clamped / 100

  const resolvedOpacity = isVisible ? (opacity ?? 1) : 0
  const rootStyle: CSSProperties = {
    height: resolvedHeight,
    top: resolvedTop,
    opacity: resolvedOpacity,
    ...(transitionDuration !== undefined
      ? { transitionDuration: `${transitionDuration}ms` }
      : undefined),
    ...style,
  }

  const barBackground = status === 'error' ? errorColor : color
  const barStyle: CSSProperties = {
    transform: `scaleX(${scale})`,
    backgroundColor: barBackground,
  }

  return (
    <div
      {...rest}
      ref={ref}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      aria-hidden={!isVisible || undefined}
      data-status={status}
      data-visible={isVisible ? '' : undefined}
      style={rootStyle}
      className={cn(styles.root, className)}
    >
      <div
        data-testid="var-loading-bar-inner"
        style={barStyle}
        className={cn(styles.bar, '[transform:scaleX(0)]')}
      />
    </div>
  )
}
