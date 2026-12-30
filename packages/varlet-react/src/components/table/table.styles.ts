import { tv } from 'tailwind-variants'

const tableTv = tv({
  slots: {
    root: ['w-full overflow-hidden rounded-none text-on-surface', 'transition-colors duration-200'],
    scroller: [
      'w-full overflow-auto',
      '[&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_table]:text-sm',
      '[&_thead]:bg-surface-container-high [&_thead]:text-[var(--table-thead-th-text-color)]',
      '[&_thead_tr]:border-b [&_thead_tr]:border-outline/50',
      '[&_th]:whitespace-nowrap [&_th]:px-4 [&_th]:py-3 [&_th]:font-medium',
      '[&_td]:px-4 [&_td]:py-3 [&_td]:text-[var(--table-tbody-td-text-color)]',
      '[&_tbody_tr]:border-b [&_tbody_tr]:border-outline/30 [&_tbody_tr]:transition-colors [&_tbody_tr]:duration-150',
      '[&_tbody_tr:last-child]:border-b-0',
      '[&_tbody_tr:hover]:bg-on-surface/5',
      '[&_tfoot]:border-t [&_tfoot]:border-outline/50 [&_tfoot]:bg-surface-container-low [&_tfoot]:font-medium',
    ],
  },
  variants: {
    surface: {
      default: {
        root: 'bg-surface',
      },
      low: {
        root: 'bg-[var(--table-surface-low-background)]',
        scroller:
          '[&_thead]:bg-[var(--table-surface-low-background)] [&_tfoot]:bg-[var(--table-surface-low-background)] [&_tbody_tr:hover]:bg-[var(--table-surface-low-row-hover-background)]',
      },
    },
    plain: {
      true: {
        root: 'rounded-none bg-transparent',
        scroller: '[&_tbody_tr:hover]:bg-[var(--table-plain-row-hover-background)]',
      },
      false: {},
    },
    border: {
      true: {
        root: 'border border-outline/60',
        scroller: '[&_th]:border [&_th]:border-outline/40 [&_td]:border [&_td]:border-outline/40',
      },
      false: {},
    },
    stickyHeader: {
      true: {
        scroller:
          '[&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:z-10 [&_thead_th]:bg-surface-container-high',
      },
      false: {},
    },
  },
  defaultVariants: {
    surface: 'default',
    plain: false,
    border: false,
    stickyHeader: false,
  },
})

export type TableSurface = 'default' | 'low'

export interface TableStyleOptions {
  surface?: TableSurface
  plain?: boolean
  border?: boolean
  stickyHeader?: boolean
}

export interface TableSlots {
  root: string
  scroller: string
}

/**
 * Returns Tailwind class names for `<Table />`.
 */
export function getTableStyles(options: TableStyleOptions = {}): TableSlots {
  const slots = tableTv(options)
  return {
    root: slots.root(),
    scroller: slots.scroller(),
  }
}
