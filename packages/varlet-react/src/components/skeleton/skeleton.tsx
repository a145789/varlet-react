import type { HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getSkeletonStyles } from './skeleton.styles'

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'title'> {
  /**
   * Shows the skeleton placeholder when `true`, or renders `children` directly when `false`.
   * @default true
   */
  loading?: boolean
  /**
   * Displays a title placeholder bar above the rows.
   * @default false
   */
  title?: boolean
  /**
   * Displays a rectangular card placeholder above the article section.
   * @default false
   */
  card?: boolean
  /**
   * Height of the card placeholder. Numbers are converted to `px`.
   * @default 160
   */
  cardHeight?: number | string
  /**
   * Displays a circular avatar placeholder beside the text section.
   * @default false
   */
  avatar?: boolean
  /**
   * Diameter of the avatar placeholder. Numbers are converted to `px`.
   * @default 34
   */
  avatarSize?: number | string
  /**
   * Width of the title placeholder bar. Numbers are converted to `px`.
   * @default '50%'
   */
  titleWidth?: number | string
  /**
   * Number of paragraph row placeholders to render.
   * @default 3
   */
  rows?: number
  /**
   * Optional per-row widths. Numbers are converted to `px`.
   */
  rowsWidth?: readonly (number | string)[]
  /**
   * Renders a fixed fullscreen skeleton overlay.
   * @default false
   */
  fullscreen?: boolean
  /**
   * `z-index` applied to the fullscreen overlay.
   * @default 100
   */
  fullscreenZIndex?: number | string
  /**
   * Enables the sweeping shimmer animation on placeholder shapes.
   * @default true
   */
  animated?: boolean
  /**
   * Content rendered once `loading` is `false`.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Native React 19 ref to the root skeleton element.
   */
  ref?: Ref<HTMLDivElement>
}

export function Skeleton({
  loading = true,
  title = false,
  card = false,
  cardHeight = 160,
  avatar = false,
  avatarSize = 34,
  titleWidth = '50%',
  rows = 3,
  rowsWidth,
  fullscreen = false,
  fullscreenZIndex = 100,
  animated = true,
  children,
  className,
  style,
  ref,
  ...rest
}: SkeletonProps): ReactNode {
  if (!loading) {
    return children
  }

  const styles = getSkeletonStyles(animated)

  if (fullscreen) {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label="Loading"
        {...rest}
        ref={ref}
        data-fullscreen=""
        data-animated={animated ? '' : undefined}
        style={{ ...style, zIndex: fullscreenZIndex }}
        className={cn(styles.fullscreen, className)}
      />
    )
  }

  const rowCount = Math.max(0, Math.floor(rows))
  const showArticle = avatar || title || rowCount > 0
  const avatarUnit = toSizeUnit(avatarSize)
  const cardHeightUnit = toSizeUnit(cardHeight)
  const titleWidthUnit = toSizeUnit(titleWidth)

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading"
      {...rest}
      ref={ref}
      data-animated={animated ? '' : undefined}
      style={style}
      className={cn(styles.root, className)}
    >
      {card && (
        <div
          className={styles.card}
          style={cardHeightUnit ? { height: cardHeightUnit } : undefined}
        />
      )}
      {showArticle && (
        <div className={styles.article}>
          {avatar && (
            <div
              className={styles.avatar}
              style={avatarUnit ? { width: avatarUnit, height: avatarUnit } : undefined}
            />
          )}
          {(title || rowCount > 0) && (
            <div className={styles.section}>
              {title && (
                <div
                  className={styles.title}
                  style={titleWidthUnit ? { width: titleWidthUnit } : undefined}
                />
              )}
              {Array.from({ length: rowCount }, (_, index) => {
                const widthUnit = toSizeUnit(rowsWidth?.[index])
                return (
                  <div
                    key={index}
                    className={cn(styles.row, (index > 0 || title) && 'mt-2.5')} // vue: --skeleton-row-margin-top@margin-top
                    style={widthUnit ? { width: widthUnit } : undefined}
                  />
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
