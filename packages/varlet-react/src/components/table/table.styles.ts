import { tv } from '../../utils/tv'

const tableTv = tv({
  slots: {
    root: 'w-full overflow-hidden rounded-xs',
    scroller: [
      'w-full overflow-auto',
      '[&_table]:w-full [&_table]:min-w-full [&_table]:border-collapse [&_table]:border-spacing-0 [&_table]:leading-[normal]',
      '[&_thead]:[border-bottom:thin_solid_var(--color-outline-variant)]',
      '[&_thead_tr]:bg-surface-container',
      '[&_thead_tr:not(:last-child)]:[border-bottom:thin_solid_var(--color-outline-variant)]',
      '[&_th]:h-11.5 [&_td]:h-11.5',
      '[&_th]:px-4 [&_th]:py-2 [&_td]:px-4 [&_td]:py-2',
      '[&_th]:text-left',
      '[&_td]:text-left',
      '[&_th]:font-medium',
      '[&_th]:text-sm [&_th]:leading-[inherit]',
      '[&_td]:text-sm [&_td]:leading-[inherit]',
      '[&_th]:text-on-surface-variant',
      '[&_td]:text-on-surface-ink',
      '[&_tbody_tr]:bg-surface-container',
      '[&_tbody_tr:not(:last-child)]:[border-bottom:thin_solid_var(--color-outline-variant)]',
      '[&_tbody_tr:hover]:bg-surface-container-high',
      '[&_tbody_tr:hover]:transition-[background-color]',
      '[&_tbody_tr:hover]:duration-250',
      '[&_tfoot]:[border-top:thin_solid_var(--color-outline-variant)]',
      '[&_tfoot]:bg-surface-container',
    ],
  },
  variants: {
    surface: {
      default: {},
      low: {
        scroller: [
          '[&_thead_tr]:bg-surface-container-low [&_tbody_tr]:bg-surface-container-low [&_tfoot]:bg-surface-container-low',
          '[&_tbody_tr:hover]:bg-surface-container-highest',
        ],
      },
    },
    plain: {
      true: {
        root: 'rounded-none',
        scroller: [
          '[&_thead_tr]:bg-transparent [&_tbody_tr]:bg-transparent [&_tfoot]:bg-transparent',
          '[&_tbody_tr:hover]:bg-state-hover',
        ],
      },
      false: {},
    },
    border: {
      true: {
        root: '[border:thin_solid_var(--color-outline-variant)]',
      },
      false: {},
    },
    stickyHeader: {
      true: {
        scroller:
          '[&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:z-10 [&_thead_th]:bg-inherit',
      },
      false: {},
    },
  },
  compoundVariants: [
    {
      plain: true,
      border: true,
      class: {
        root: 'rounded-xs',
      },
    },
  ],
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
