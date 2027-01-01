import { tv } from '../../utils/tv'

const tableTv = tv({
  slots: {
    root: 'w-full overflow-hidden rounded-xs', // vue: --table-border-radius
    scroller: [
      'w-full overflow-auto',
      '[&_table]:w-full [&_table]:min-w-full [&_table]:border-collapse [&_table]:border-spacing-0 [&_table]:leading-[normal]',
      '[&_thead]:[border-bottom:thin_solid_var(--color-table-border)]', // vue: --table-thead-border-bottom@border-bottom
      '[&_thead_tr]:bg-table-background', // vue: --table-background@background-color
      '[&_thead_tr:not(:last-child)]:[border-bottom:thin_solid_var(--color-table-border)]', // vue: --table-thead-tr-border-bottom@border-bottom
      '[&_th]:h-11.5 [&_td]:h-11.5', // vue: --table-row-height
      '[&_th]:px-4 [&_th]:py-2 [&_td]:px-4 [&_td]:py-2', // vue: --table-row-padding
      '[&_th]:text-left', // vue: --table-thead-th-text-align@text-align
      '[&_td]:text-left', // vue: --table-tbody-td-text-align@text-align
      '[&_th]:font-medium', // vue: --table-thead-th-font-weight
      '[&_th]:text-sm [&_th]:leading-[inherit]', // vue: --table-thead-th-font-size
      '[&_td]:text-sm [&_td]:leading-[inherit]', // vue: --table-tbody-td-font-size
      '[&_th]:text-table-header-text', // vue: --table-thead-th-text-color
      '[&_td]:text-table-body-text', // vue: --table-tbody-td-text-color
      '[&_tbody_tr]:bg-table-background', // vue: --table-background@background-color
      '[&_tbody_tr:not(:last-child)]:[border-bottom:thin_solid_var(--color-table-border)]', // vue: --table-tbody-tr-border-bottom@border-bottom
      '[&_tbody_tr:hover]:bg-surface-container-high', // vue: --table-tbody-tr-hover-background@background-color
      '[&_tbody_tr:hover]:transition-[background-color]',
      '[&_tbody_tr:hover]:duration-250',
      '[&_tfoot]:[border-top:thin_solid_var(--color-table-border)]', // vue: --table-footer-border-top@border-top
      '[&_tfoot]:bg-table-background', // vue: --table-background@background-color
    ],
  },
  variants: {
    surface: {
      default: {},
      low: {
        scroller: [
          '[&_thead_tr]:bg-table-surface-low [&_tbody_tr]:bg-table-surface-low [&_tfoot]:bg-table-surface-low', // vue: --table-surface-low-background@background-color
          '[&_tbody_tr:hover]:bg-table-surface-low-row-hover', // vue: --table-surface-low-row-hover-background@background-color
        ],
      },
    },
    plain: {
      true: {
        root: 'rounded-none',
        scroller: [
          '[&_thead_tr]:bg-transparent [&_tbody_tr]:bg-transparent [&_tfoot]:bg-transparent',
          '[&_tbody_tr:hover]:bg-table-plain-row-hover', // vue: --table-plain-row-hover-background@background-color
        ],
      },
      false: {},
    },
    border: {
      true: {
        root: '[border:thin_solid_var(--color-table-border)]', // vue: --table-border@border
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
        root: 'rounded-xs', // vue: --table-border-radius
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
