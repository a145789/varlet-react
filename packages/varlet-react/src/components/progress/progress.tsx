import { Progress as BaseProgress } from '@base-ui/react/progress'
import { useId } from 'react'
import type { CSSProperties, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import {
  getProgressStyles,
  PROGRESS_BG_COLOR_CLASSES,
  PROGRESS_STROKE_COLOR_CLASSES,
} from './progress.styles'
import type {
  ProgressColor,
  ProgressGradient,
  ProgressMode,
  ProgressSemanticColor,
} from './progress.styles'

export type { ProgressColor, ProgressGradient, ProgressMode }

export interface ProgressClassNames {
  /**
   * Custom class name for the root progress element.
   */
  root?: string
  /**
   * Custom class name for the track element (or SVG track circle).
   */
  track?: string
  /**
   * Custom class name for the indicator element (or SVG indicator circle).
   */
  indicator?: string
  /**
   * Custom class name for the label wrapper.
   */
  label?: string
}

export interface ProgressProps extends Omit<
  BaseProgress.Root.Props,
  'value' | 'className' | 'style' | 'color' | 'children'
> {
  /**
   * Current progress value (0–100 by default, or between `min` and `max`).
   * @default 0
   */
  value?: number
  /**
   * Display mode of the progress indicator.
   * @default 'linear'
   */
  mode?: ProgressMode
  /**
   * Displays an indeterminate loading animation instead of a fixed value.
   * @default false
   */
  indeterminate?: boolean
  /**
   * Semantic MD3 color token, custom CSS color string, or gradient stop map (e.g. `{ '0%': '#3fecff', '100%': '#6149f6' }`).
   * @default 'primary'
   */
  color?: ProgressColor
  /**
   * Custom CSS color for the progress track.
   */
  trackColor?: string
  /**
   * Whether to show the background track.
   * @default true
   */
  track?: boolean
  /**
   * Thickness of the progress bar or circle stroke in pixels.
   * @default 4
   */
  lineWidth?: number
  /**
   * Diameter of the circular progress indicator in pixels.
   * @default 40
   */
  size?: number
  /**
   * Rotation angle in degrees applied to the circular progress indicator.
   * @default 0
   */
  rotate?: number
  /**
   * Whether to display the percentage label text.
   * @default false
   */
  label?: boolean
  /**
   * Custom label content overriding the default percentage text.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Inline styles applied to the root container.
   */
  style?: CSSProperties
  /**
   * Slot-level class name overrides.
   */
  classNames?: ProgressClassNames
  /**
   * Native React 19 ref to the root progress element.
   */
  ref?: Ref<HTMLDivElement>
}

const INDETERMINATE_CIRCLE_RADIUS = 20

function isGradientColor(color: ProgressColor): color is ProgressGradient {
  return typeof color === 'object' && color !== null
}

function isSemanticColor(color: ProgressColor): color is ProgressSemanticColor {
  return typeof color === 'string' && color in PROGRESS_BG_COLOR_CLASSES
}

function getSortedGradientStops(gradient: ProgressGradient): Array<[string, string]> {
  return Object.entries(gradient).sort(([a], [b]) => Number.parseFloat(a) - Number.parseFloat(b))
}

function toLinearGradient(stops: Array<[string, string]>): string {
  const formatted = stops.map(([offset, stopColor]) => `${stopColor} ${offset}`).join(', ')
  return `linear-gradient(to right, ${formatted})`
}

export function Progress({
  value = 0,
  min = 0,
  max = 100,
  mode = 'linear',
  indeterminate = false,
  color = 'primary',
  trackColor,
  track = true,
  lineWidth = 4,
  size = 40,
  rotate = 0,
  label = false,
  children,
  className,
  classNames,
  style,
  ref,
  ...rest
}: ProgressProps): ReactNode {
  const gradientId = useId()
  const styles = getProgressStyles(mode, indeterminate)
  const clampedValue = Math.min(max, Math.max(min, value))
  const range = max - min
  const percentage = range > 0 ? ((clampedValue - min) / range) * 100 : 0
  const rootValue = indeterminate ? null : clampedValue
  const gradient = isGradientColor(color)
  const gradientStops = gradient ? getSortedGradientStops(color) : []
  const semantic = !gradient && isSemanticColor(color)
  const hasChildren = children !== undefined && children !== null && children !== false
  const showLabel = hasChildren || (label && !indeterminate)
  const labelContent = hasChildren ? children : `${Math.round(percentage)}%`

  if (mode === 'circle') {
    const safeSize = Math.max(1, size)
    const strokeWidth = Math.max(1, lineWidth)
    const ratio = Math.min(0.95, strokeWidth / safeSize)
    const radius = indeterminate
      ? INDETERMINATE_CIRCLE_RADIUS
      : Math.max(1, (safeSize - strokeWidth) / 2)
    const viewBoxSize = indeterminate ? (INDETERMINATE_CIRCLE_RADIUS / (1 - ratio)) * 2 : safeSize
    const svgStrokeWidth = indeterminate ? ratio * viewBoxSize : strokeWidth
    const circumference = 2 * Math.PI * radius
    const center = viewBoxSize / 2
    const dashOffset = indeterminate ? undefined : circumference * (1 - percentage / 100)

    const rootStyle: CSSProperties = {
      width: size,
      height: size,
      ...style,
    }
    const trackStyle: CSSProperties | undefined = trackColor ? { stroke: trackColor } : undefined
    const indicatorStyle: CSSProperties | undefined = gradient
      ? { stroke: `url(#${gradientId})` }
      : semantic
        ? undefined
        : { stroke: color }

    return (
      <BaseProgress.Root
        {...rest}
        ref={ref}
        min={min}
        max={max}
        value={rootValue}
        data-mode={mode}
        data-indeterminate={indeterminate ? '' : undefined}
        style={rootStyle}
        className={cn(styles.root, classNames?.root, className)}
      >
        <svg
          className={styles.svg}
          width={size}
          height={size}
          viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
          style={{ transform: `rotate(${rotate}deg)` }}
          aria-hidden="true"
        >
          {gradient && (
            <defs>
              <linearGradient id={gradientId} x1="100%" y1="0%" x2="0%" y2="0%">
                {gradientStops.map(([offset, stopColor]) => (
                  <stop key={offset} offset={offset} stopColor={stopColor} />
                ))}
              </linearGradient>
            </defs>
          )}
          {track && (
            <circle
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              strokeWidth={svgStrokeWidth}
              style={trackStyle}
              className={cn(styles.track, classNames?.track)}
            />
          )}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            strokeWidth={svgStrokeWidth}
            strokeLinecap={indeterminate ? 'round' : undefined}
            strokeDasharray={indeterminate ? undefined : circumference}
            strokeDashoffset={dashOffset}
            style={indicatorStyle}
            className={cn(
              styles.indicator,
              semantic ? PROGRESS_STROKE_COLOR_CLASSES[color] : undefined,
              classNames?.indicator,
            )}
          />
        </svg>
        {showLabel && <span className={cn(styles.label, classNames?.label)}>{labelContent}</span>}
      </BaseProgress.Root>
    )
  }

  const trackStyle: CSSProperties = {
    height: lineWidth,
    ...(track && trackColor ? { backgroundColor: trackColor } : undefined),
  }
  const indicatorStyle: CSSProperties | undefined = gradient
    ? { background: toLinearGradient(gradientStops) }
    : semantic
      ? undefined
      : { backgroundColor: color }
  const indicatorColorClass = semantic ? PROGRESS_BG_COLOR_CLASSES[color] : undefined

  return (
    <BaseProgress.Root
      {...rest}
      ref={ref}
      min={min}
      max={max}
      value={rootValue}
      data-mode={mode}
      data-indeterminate={indeterminate ? '' : undefined}
      style={style}
      className={cn(styles.root, classNames?.root, className)}
    >
      <BaseProgress.Track
        style={trackStyle}
        className={cn(styles.track, !track && 'bg-transparent', classNames?.track)}
      >
        {indeterminate ? (
          <>
            <div
              aria-hidden="true"
              style={indicatorStyle}
              className={cn(
                styles.indicator,
                'var-progress-linear-long',
                indicatorColorClass,
                classNames?.indicator,
              )}
            />
            <div
              aria-hidden="true"
              style={indicatorStyle}
              className={cn(
                styles.indicator,
                'var-progress-linear-short',
                indicatorColorClass,
                classNames?.indicator,
              )}
            />
          </>
        ) : (
          <BaseProgress.Indicator
            style={indicatorStyle}
            className={cn(styles.indicator, indicatorColorClass, classNames?.indicator)}
          />
        )}
      </BaseProgress.Track>
      {showLabel && <span className={cn(styles.label, classNames?.label)}>{labelContent}</span>}
    </BaseProgress.Root>
  )
}
