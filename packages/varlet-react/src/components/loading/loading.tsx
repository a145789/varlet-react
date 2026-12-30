import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getLoadingStyles, LOADING_SEMANTIC_COLOR_CLASSES } from './loading.styles'
import type {
  LoadingColor,
  LoadingSemanticColor,
  LoadingSize,
  LoadingSlots,
  LoadingType,
} from './loading.styles'

export type { LoadingColor, LoadingSize, LoadingType }

export interface LoadingClassNames {
  /**
   * Custom class name for the root container.
   */
  root?: string
  /**
   * Custom class name for the indicator wrapper.
   */
  indicator?: string
  /**
   * Custom class name for the description text container.
   */
  description?: string
  /**
   * Custom class name for the overlay element when wrapping `children`.
   */
  overlay?: string
}

export interface LoadingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  /**
   * Animation style of the loading indicator.
   * @default 'circle'
   */
  type?: LoadingType
  /**
   * Size preset for the indicator and description.
   * @default 'normal'
   */
  size?: LoadingSize
  /**
   * Radius of the circular indicator. When set, the circle diameter becomes `radius * 2`
   * and takes precedence over the `size` preset.
   */
  radius?: number | string
  /**
   * Semantic color token or custom CSS color string.
   * @default 'primary'
   */
  color?: LoadingColor
  /**
   * Optional text or node displayed below the loading indicator.
   */
  description?: ReactNode
  /**
   * Controls whether the translucent loading overlay is visible when `children` are provided.
   * @default false
   */
  loading?: boolean
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: LoadingClassNames
  /**
   * Native React 19 ref to the root container element.
   */
  ref?: Ref<HTMLDivElement>
  /**
   * Optional content wrapped by a translucent loading overlay when `loading` is true.
   */
  children?: ReactNode
}

const WAVE_DELAYS = ['-1.2s', '-1.1s', '-1s', '-0.9s', '-0.8s'] as const
const DOT_DELAYS = ['-0.4s', '-0.2s', '0s'] as const
const CUBE_DELAYS = ['0.2s', '0.4s', '0.6s', '0.8s'] as const
const RECT_DELAYS = ['1.75s', '1.5s', '1.25s', '1s', '0.75s', '0.5s', '0.25s', '0s'] as const

function isSemanticColor(color: LoadingColor): color is LoadingSemanticColor {
  return color in LOADING_SEMANTIC_COLOR_CLASSES
}

function resolveRadiusDiameter(radius: number | string): string | undefined {
  if (typeof radius === 'number') {
    return Number.isNaN(radius) ? undefined : `${radius * 2}px`
  }
  const trimmed = radius.trim()
  if (trimmed === '') {
    return undefined
  }
  if (/^-?(?:\d+\.?\d*|\.\d+)$/.test(trimmed)) {
    return `${Number(trimmed) * 2}px`
  }
  const unitMatch = /^(-?(?:\d+\.?\d*|\.\d+))([a-z%]+)$/i.exec(trimmed)
  if (unitMatch) {
    return `${Number(unitMatch[1]) * 2}${unitMatch[2]}`
  }
  return `calc(${radius} * 2)`
}

function renderIndicator(
  type: LoadingType,
  styles: LoadingSlots,
  radiusStyle?: CSSProperties,
): ReactNode {
  if (type === 'wave') {
    return (
      <span className={styles.wave} aria-hidden="true">
        {WAVE_DELAYS.map((delay) => (
          <span key={delay} className={styles.waveBar} style={{ animationDelay: delay }} />
        ))}
      </span>
    )
  }

  if (type === 'dots' || type === 'disappear') {
    return (
      <span className={styles.dots} aria-hidden="true">
        {DOT_DELAYS.map((delay) => (
          <span key={delay} className={styles.dot} style={{ animationDelay: delay }} />
        ))}
      </span>
    )
  }

  if (type === 'cube') {
    return (
      <span className={styles.cube} aria-hidden="true">
        {CUBE_DELAYS.map((delay) => (
          <span key={delay} className={styles.cubeItem} style={{ animationDelay: delay }} />
        ))}
      </span>
    )
  }

  if (type === 'rect') {
    return (
      <span className={styles.rect} aria-hidden="true">
        {RECT_DELAYS.map((delay) => (
          <span key={delay} className={styles.rectItem} style={{ animationDelay: delay }} />
        ))}
      </span>
    )
  }

  return (
    <span className={styles.circle} style={radiusStyle} aria-hidden="true">
      <svg className={styles.circleSvg} viewBox="25 25 50 50" fill="none" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          className={styles.circlePath}
        />
      </svg>
    </span>
  )
}

export function Loading({
  type = 'circle',
  size = 'normal',
  radius,
  color = 'primary',
  description,
  loading = false,
  className,
  classNames,
  style,
  children,
  ref,
  ...rest
}: LoadingProps): ReactNode {
  const styles = getLoadingStyles(size)
  const hasChildren = children !== undefined && children !== null && children !== false
  const hasDescription =
    description !== undefined && description !== null && description !== false && description !== ''
  const colorClass = isSemanticColor(color) ? LOADING_SEMANTIC_COLOR_CLASSES[color] : undefined
  const customColorStyle: CSSProperties | undefined = isSemanticColor(color) ? undefined : { color }
  const radiusDiameter =
    radius !== undefined && type === 'circle' ? resolveRadiusDiameter(radius) : undefined
  const radiusStyle: CSSProperties | undefined =
    radiusDiameter !== undefined ? { width: radiusDiameter, height: radiusDiameter } : undefined

  if (hasChildren) {
    return (
      <div
        {...rest}
        ref={ref}
        style={style}
        aria-busy={loading || undefined}
        className={cn(styles.wrapper, classNames?.root, className)}
      >
        <div className={cn(styles.content, loading && styles.contentActive)}>
          {children}
          {loading && <div className={styles.mask} aria-hidden="true" />}
        </div>
        {loading && (
          <div className={cn(styles.overlay, classNames?.overlay)}>
            <div
              role="status"
              aria-live="polite"
              style={customColorStyle}
              className={cn(styles.root, colorClass)}
            >
              <span className={cn(styles.indicator, classNames?.indicator)} style={radiusStyle}>
                {renderIndicator(type, styles, radiusStyle)}
              </span>
              {hasDescription && (
                <span className={cn(styles.description, classNames?.description)}>
                  {description}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    )
  }

  const mergedStyle: CSSProperties | undefined =
    customColorStyle || style ? { ...customColorStyle, ...style } : undefined

  return (
    <div
      role="status"
      aria-live="polite"
      {...rest}
      ref={ref}
      style={mergedStyle}
      className={cn(styles.root, colorClass, classNames?.root, className)}
    >
      <span className={cn(styles.indicator, classNames?.indicator)} style={radiusStyle}>
        {renderIndicator(type, styles, radiusStyle)}
      </span>
      {hasDescription && (
        <span className={cn(styles.description, classNames?.description)}>{description}</span>
      )}
    </div>
  )
}
