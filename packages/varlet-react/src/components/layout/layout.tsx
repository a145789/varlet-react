import { createContext, useContext } from 'react'
import type { CSSProperties, HTMLAttributes, MouseEventHandler, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import {
  COL_OFFSET_BASE,
  COL_OFFSET_LG,
  COL_OFFSET_MD,
  COL_OFFSET_SM,
  COL_OFFSET_XL,
  COL_SPAN_BASE,
  COL_SPAN_LG,
  COL_SPAN_MD,
  COL_SPAN_SM,
  COL_SPAN_XL,
  getColClassName,
  getRowClassName,
} from './layout.styles'
import type { ColAlign, ColDirection, ColJustify, RowAlign, RowJustify } from './layout.styles'

export type { ColAlign, ColDirection, ColJustify, RowAlign, RowJustify }

export type RowGutter = number | string | readonly [number | string, number | string]

export interface ColSizeDescriptor {
  /** Number of grid columns (0–24) at this breakpoint. */
  span?: number | string
  /** Number of columns (0–24) to offset from the left at this breakpoint. */
  offset?: number | string
}

export type ColBreakpoint = number | string | ColSizeDescriptor

interface RowContextValue {
  gutterX: string | undefined
  gutterY: string | undefined
}

const RowContext = createContext<RowContextValue>({
  gutterX: undefined,
  gutterY: undefined,
})

function clampColumn(value: number | string | undefined): number | undefined {
  if (value === undefined) {
    return undefined
  }
  const parsed = Number(value)
  if (!Number.isFinite(parsed)) {
    return undefined
  }
  return Math.min(24, Math.max(0, Math.round(parsed)))
}

function getBreakpointClasses(
  bp: ColBreakpoint | undefined,
  spanMap: Record<number, string>,
  offsetMap: Record<number, string>,
): string[] {
  if (bp === undefined) {
    return []
  }

  const classes: string[] = []
  if (typeof bp === 'object') {
    const span = clampColumn(bp.span)
    const offset = clampColumn(bp.offset)
    if (span !== undefined && spanMap[span]) {
      classes.push(spanMap[span])
    }
    if (offset !== undefined && offsetMap[offset]) {
      classes.push(offsetMap[offset])
    }
    return classes
  }

  const span = clampColumn(bp)
  if (span !== undefined && spanMap[span]) {
    classes.push(spanMap[span])
  }
  return classes
}

export interface RowProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Spacing between columns. Pass a single value for horizontal gutter or `[horizontal, vertical]`.
   * @default 0
   */
  gutter?: RowGutter
  /**
   * Horizontal flex justification of child columns.
   * @default 'flex-start'
   */
  justify?: RowJustify
  /**
   * Cross-axis flex alignment of child columns.
   * @default 'flex-start'
   */
  align?: RowAlign
  /**
   * Whether columns wrap onto multiple lines.
   * @default true
   */
  wrap?: boolean
  /**
   * Click handler fired on the row element.
   */
  onClick?: MouseEventHandler<HTMLDivElement>
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Inline style overrides.
   */
  style?: CSSProperties
  /**
   * `<Col />` children.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered row element.
   */
  ref?: Ref<HTMLDivElement>
}

export interface ColProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Number of columns the cell spans out of 24 (`0` hides the column).
   * @default 24
   */
  span?: number | string
  /**
   * Number of empty columns to shift the cell to the right.
   * @default 0
   */
  offset?: number | string
  /**
   * Flex direction for content inside the column.
   * @default 'row'
   */
  direction?: ColDirection
  /**
   * Main-axis flex justification for content inside the column.
   */
  justify?: ColJustify
  /**
   * Cross-axis flex alignment for content inside the column.
   */
  align?: ColAlign
  /**
   * Responsive span/offset for base mobile screens (`< 640px`).
   */
  xs?: ColBreakpoint
  /**
   * Responsive span/offset at the `sm` breakpoint (`>= 640px`).
   */
  sm?: ColBreakpoint
  /**
   * Responsive span/offset at the `md` breakpoint (`>= 768px`).
   */
  md?: ColBreakpoint
  /**
   * Responsive span/offset at the `lg` breakpoint (`>= 1024px`).
   */
  lg?: ColBreakpoint
  /**
   * Responsive span/offset at the `xl` breakpoint (`>= 1280px`).
   */
  xl?: ColBreakpoint
  /**
   * Click handler fired on the column element.
   */
  onClick?: MouseEventHandler<HTMLDivElement>
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Inline style overrides.
   */
  style?: CSSProperties
  /**
   * Column content.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered column element.
   */
  ref?: Ref<HTMLDivElement>
}

/**
 * 24-column responsive flexbox grid row container.
 */
export function Row({
  gutter = 0,
  justify = 'flex-start',
  align = 'flex-start',
  wrap = true,
  onClick,
  className,
  style,
  children,
  ref,
  ...rest
}: RowProps): ReactNode {
  const [rawX, rawY] = Array.isArray(gutter) ? gutter : [gutter, 0]
  const gutterX = rawX ? toSizeUnit(rawX) : undefined
  const gutterY = rawY ? toSizeUnit(rawY) : undefined

  const rowStyle: CSSProperties = {
    ...(gutterX
      ? {
          marginLeft: `calc(-${gutterX} / 2)`,
          marginRight: `calc(-${gutterX} / 2)`,
          width: `calc(100% + ${gutterX})`,
        }
      : undefined),
    ...(gutterY ? { rowGap: gutterY } : undefined),
    ...style,
  }

  return (
    <RowContext value={{ gutterX, gutterY }}>
      <div
        {...rest}
        ref={ref}
        className={cn(getRowClassName({ wrap, justify, align }), className)}
        style={rowStyle}
        onClick={onClick}
      >
        {children}
      </div>
    </RowContext>
  )
}

/**
 * 24-column responsive flexbox grid column item used inside `<Row />`.
 */
export function Col({
  span = 24,
  offset = 0,
  direction = 'row',
  justify,
  align,
  xs,
  sm,
  md,
  lg,
  xl,
  onClick,
  className,
  style,
  children,
  ref,
  ...rest
}: ColProps): ReactNode {
  const { gutterX } = useContext(RowContext)
  const resolvedSpan = clampColumn(span) ?? 24
  const resolvedOffset = clampColumn(offset) ?? 0

  const classes = cn(
    getColClassName({ direction, justify, align }),
    COL_SPAN_BASE[resolvedSpan],
    resolvedOffset > 0 ? COL_OFFSET_BASE[resolvedOffset] : undefined,
    ...getBreakpointClasses(xs, COL_SPAN_BASE, COL_OFFSET_BASE),
    ...getBreakpointClasses(sm, COL_SPAN_SM, COL_OFFSET_SM),
    ...getBreakpointClasses(md, COL_SPAN_MD, COL_OFFSET_MD),
    ...getBreakpointClasses(lg, COL_SPAN_LG, COL_OFFSET_LG),
    ...getBreakpointClasses(xl, COL_SPAN_XL, COL_OFFSET_XL),
    className,
  )

  const colStyle: CSSProperties = {
    ...(gutterX
      ? {
          paddingLeft: `calc(${gutterX} / 2)`,
          paddingRight: `calc(${gutterX} / 2)`,
        }
      : undefined),
    ...style,
  }

  return (
    <div {...rest} ref={ref} className={classes} style={colStyle} onClick={onClick}>
      {children}
    </div>
  )
}
