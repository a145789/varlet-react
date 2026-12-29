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

const WAVE_DELAYS = ['0ms', '120ms', '240ms', '360ms', '480ms'] as const
const DOT_DELAYS = ['0ms', '150ms', '300ms'] as const

function isSemanticColor(color: LoadingColor): color is LoadingSemanticColor {
  return color in LOADING_SEMANTIC_COLOR_CLASSES
}

function renderIndicator(type: LoadingType, styles: LoadingSlots): ReactNode {
  if (type === 'wave') {
    return (
      <span className={styles.wave} aria-hidden="true">
        {WAVE_DELAYS.map((delay) => (
          <span key={delay} className={styles.waveBar} style={{ animationDelay: delay }} />
        ))}
      </span>
    )
  }

  if (type === 'dots') {
    return (
      <span className={styles.dots} aria-hidden="true">
        {DOT_DELAYS.map((delay) => (
          <span key={delay} className={styles.dot} style={{ animationDelay: delay }} />
        ))}
      </span>
    )
  }

  return (
    <svg className={styles.circle} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function Loading({
  type = 'circle',
  size = 'normal',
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

  if (hasChildren) {
    return (
      <div
        {...rest}
        ref={ref}
        style={style}
        aria-busy={loading || undefined}
        className={cn(styles.wrapper, classNames?.root, className)}
      >
        {children}
        {loading && (
          <div className={cn(styles.overlay, classNames?.overlay)}>
            <div
              role="status"
              aria-live="polite"
              style={customColorStyle}
              className={cn(styles.root, colorClass)}
            >
              <span className={cn(styles.indicator, classNames?.indicator)}>
                {renderIndicator(type, styles)}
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
      <span className={cn(styles.indicator, classNames?.indicator)}>
        {renderIndicator(type, styles)}
      </span>
      {hasDescription && (
        <span className={cn(styles.description, classNames?.description)}>{description}</span>
      )}
    </div>
  )
}
