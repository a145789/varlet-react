import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { toSizeUnit } from '../../utils/style'
import { getTableStyles } from './table.styles'
import type { TableSurface } from './table.styles'

export type { TableSurface }

export interface TableProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Minimum/target width applied to the inner `<table>` element (numbers default to `px`).
   * @default '100%'
   */
  fullWidth?: number | string
  /**
   * Fixed/max height for the scrollable table body area; also pins `<thead>` cells at the top.
   */
  scrollerHeight?: number | string
  /**
   * Draws outer and cell hairline borders using the MD3 `outline` color.
   * @default false
   */
  border?: boolean
  /**
   * MD3 elevation shadow level (`true` maps to level `1`). Ignored when `plain` is `true`.
   * @default true
   */
  elevation?: boolean | number | string
  /**
   * Surface background tone.
   * @default 'default'
   */
  surface?: TableSurface
  /**
   * Removes rounded corners, background surface, and elevation shadow.
   * @default false
   */
  plain?: boolean
  /**
   * Custom class name merged on the root element via `tailwind-merge`.
   */
  className?: string
  /**
   * Inline styles applied to the root element.
   */
  style?: CSSProperties
  /**
   * Semantic HTML `<table>` markup (`<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>`).
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered root element.
   */
  ref?: Ref<HTMLDivElement>
}

/**
 * Styled MD3 responsive scroll wrapper for semantic HTML `<table>` elements.
 */
export function Table({
  fullWidth = '100%',
  scrollerHeight,
  border = false,
  elevation = true,
  surface = 'default',
  plain = false,
  className,
  style,
  children,
  ref,
  ...rest
}: TableProps): ReactNode {
  const hasScrollerHeight = scrollerHeight !== undefined && scrollerHeight !== ''
  const styles = getTableStyles({
    surface,
    plain,
    border,
    stickyHeader: hasScrollerHeight,
  })
  const elevationClass = plain ? undefined : formatElevation(elevation, 1)
  const resolvedWidth = toSizeUnit(fullWidth)
  const resolvedHeight = toSizeUnit(scrollerHeight)

  const scrollerStyle: CSSProperties = {
    ...(resolvedHeight ? { maxHeight: resolvedHeight } : undefined),
  }

  return (
    <div
      {...rest}
      ref={ref}
      data-table-border={border ? '' : undefined}
      className={cn(styles.root, elevationClass, className)}
      style={style}
    >
      <div
        className={styles.scroller}
        style={{
          ...scrollerStyle,
          ...(resolvedWidth ? { ['--var-table-width' as string]: resolvedWidth } : undefined),
        }}
      >
        <div
          className="[&_table]:min-w-[var(--var-table-width,100%)]"
          style={resolvedWidth ? { minWidth: resolvedWidth } : undefined}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
