import { tv } from '../../utils/tv'

export type DataTableAlign = 'left' | 'center' | 'right'
export type DataTableSize = 'small' | 'normal' | 'large'
export type DataTableTableLayout = 'auto' | 'fixed'
export type DataTableSurface = 'low'

const dataTableTv = tv({
  slots: {
    root: 'relative overflow-hidden rounded-xs bg-data-table-background', // vue: --data-table-border-radius --data-table-background@background-color
    wrapper: 'w-full overflow-auto',
    table: 'w-full min-w-full border-collapse',
    thead: 'bg-data-table-background', // vue: --data-table-header-cell-background@background-color
    headerRow: 'border-b border-outline', // vue: --data-table-border-color
    headerCell:
      'relative whitespace-nowrap bg-data-table-background font-medium text-sm leading-[inherit] text-data-table-header-text transition-colors duration-150', // vue: --data-table-header-font-size --data-table-header-font-weight --data-table-header-cell-background@background-color --data-table-header-cell-text-color
    headerInner: 'inline-flex items-center gap-1',
    sortButton:
      'inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-inherit text-data-table-sort-trigger hover:bg-data-table-sort-trigger-hover focus-visible:bg-data-table-sort-trigger-hover focus-visible:outline-2 focus-visible:outline-primary', // vue: --data-table-sort-trigger-color@color --data-table-sort-trigger-hover-background@background-color
    sortIcons: 'inline-flex flex-col items-center leading-none',
    sortPriority: 'ml-0.5 text-2xs font-semibold leading-none text-primary',
    resizeHandle:
      'absolute top-0 right-0 z-20 flex h-full w-2.5 cursor-col-resize touch-none select-none items-center justify-center after:h-4 after:w-0.5 after:rounded-full after:transition-colors hover:after:bg-primary active:after:bg-primary after:bg-on-surface-variant/36', // vue: --data-table-resize-trigger-color
    body: 'divide-y divide-outline', // vue: --data-table-border-color
    row: 'transition-colors duration-150',
    cell: 'relative text-sm leading-[inherit] text-data-table-body-text', // vue: --data-table-cell-font-size --data-table-body-cell-text-color
    selectionCell: 'min-w-13 text-center',
    expandCell: 'min-w-13 text-center',
    expandRow: 'border-b border-outline bg-data-table-background', // vue: --data-table-border-color --data-table-background@background-color
    expandContentCell: 'px-4 py-3 text-sm leading-[inherit] text-data-table-body-text', // vue: --data-table-cell-font-size --data-table-body-cell-text-color
    expandButton:
      'inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-on-surface-variant transition-colors duration-150 hover:text-on-surface focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-[var(--opacity-disabled)]',
    treeCellInner: 'inline-flex max-w-full items-center gap-1',
    treeSpacer: 'inline-block h-6 w-6 shrink-0',
    radioButton:
      'relative inline-flex h-[18px] w-[18px] shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-on-surface-variant bg-transparent p-0 transition-[border-color,opacity] duration-150 outline-none focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 data-[checked]:border-primary disabled:cursor-not-allowed disabled:opacity-[var(--opacity-disabled)]',
    radioIndicator: 'block h-2.5 w-2.5 rounded-full bg-primary',
    tfoot: 'border-t border-outline bg-data-table-background', // vue: --data-table-border-color --data-table-background@background-color
    footRow: 'border-b border-outline last:border-b-0', // vue: --data-table-border-color
    footCell: 'text-sm leading-[inherit] font-medium text-data-table-body-text', // vue: --data-table-cell-font-size --data-table-body-cell-text-color
    empty: 'px-4 py-12 text-center text-sm leading-[inherit] text-text-disabled', // vue: --data-table-empty-padding --data-table-empty-text-color
    loading: 'absolute inset-0 z-20 flex items-center justify-center bg-surface/65',
    pagination:
      'flex items-center justify-end border-t border-outline bg-data-table-background px-4 py-3', // vue: --data-table-border-color --data-table-background@background-color --data-table-footer-padding
  },
  variants: {
    tableLayout: {
      auto: {
        table: 'table-auto',
      },
      fixed: {
        table: 'table-fixed',
      },
    },
    size: {
      small: {
        headerCell: 'h-10 px-4 py-1', // vue: --data-table-row-small-height --data-table-cell-small-padding
        cell: 'h-10 px-4 py-1', // vue: --data-table-row-small-height --data-table-cell-small-padding
        expandContentCell: 'h-10', // vue: --data-table-row-small-height
        footCell: 'h-10 px-4 py-1', // vue: --data-table-row-small-height --data-table-cell-small-padding
        selectionCell: 'px-2 py-1', // vue: --data-table-selection-cell-small-padding
        expandCell: 'px-2 py-1', // vue: --data-table-expand-cell-small-padding
      },
      normal: {
        headerCell: 'h-11.5 px-4 py-2', // vue: --data-table-row-height --data-table-cell-normal-padding
        cell: 'h-11.5 px-4 py-2', // vue: --data-table-row-height --data-table-cell-normal-padding
        expandContentCell: 'h-11.5', // vue: --data-table-row-height
        footCell: 'h-11.5 px-4 py-2', // vue: --data-table-row-height --data-table-cell-normal-padding
        selectionCell: 'p-2', // vue: --data-table-selection-cell-normal-padding
        expandCell: 'p-2', // vue: --data-table-expand-cell-normal-padding
      },
      large: {
        headerCell: 'h-13 px-4 py-2.75', // vue: --data-table-row-large-height --data-table-cell-large-padding
        cell: 'h-13 px-4 py-2.75', // vue: --data-table-row-large-height --data-table-cell-large-padding
        expandContentCell: 'h-13', // vue: --data-table-row-large-height
        footCell: 'h-13 px-4 py-2.75', // vue: --data-table-row-large-height --data-table-cell-large-padding
        selectionCell: 'px-2 py-2.75', // vue: --data-table-selection-cell-large-padding
        expandCell: 'px-2 py-2.75', // vue: --data-table-expand-cell-large-padding
      },
    },
    surface: {
      default: {},
      low: {
        root: 'bg-data-table-surface-low', // vue: --data-table-surface-low-background@background-color
        thead: 'bg-data-table-surface-low', // vue: --data-table-surface-low-background@background-color
        headerCell: 'bg-data-table-surface-low', // vue: --data-table-surface-low-background@background-color
        expandRow: 'bg-data-table-surface-low', // vue: --data-table-surface-low-background@background-color
        tfoot: 'bg-data-table-surface-low', // vue: --data-table-surface-low-background@background-color
        pagination: 'bg-data-table-surface-low', // vue: --data-table-surface-low-background@background-color
      },
    },
    plain: {
      true: {
        root: 'rounded-none bg-transparent',
        thead: 'bg-transparent',
        headerCell: 'bg-transparent',
        expandRow: 'bg-transparent',
        tfoot: 'bg-transparent',
        pagination: 'bg-transparent',
      },
      false: {},
    },
    bordered: {
      true: {
        root: 'border border-outline', // vue: --data-table-border-color
      },
      false: {},
    },
    cellBordered: {
      true: {
        headerCell: 'border-r border-outline last:border-r-0', // vue: --data-table-border-color
        cell: 'border-r border-outline last:border-r-0', // vue: --data-table-border-color
        footCell: 'border-r border-outline last:border-r-0', // vue: --data-table-border-color
      },
      false: {},
    },
    fixedHeader: {
      true: {
        headerCell: 'sticky top-0 z-10',
      },
      false: {},
    },
    hoverable: {
      true: {
        row: 'hover:bg-surface-container-high', // vue: --data-table-row-hover-background@background-color
      },
      false: {},
    },
    striped: {
      true: {
        row: 'even:bg-surface-container/40',
      },
      false: {},
    },
    clickable: {
      true: {
        row: 'cursor-pointer',
      },
      false: {},
    },
  },
  compoundVariants: [
    {
      plain: true,
      bordered: true,
      class: {
        root: 'rounded-xs', // vue: --data-table-border-radius
      },
    },
    {
      surface: 'low',
      hoverable: true,
      class: {
        row: 'hover:bg-surface-container-highest', // vue: --data-table-surface-low-row-hover-background@background-color
      },
    },
    {
      plain: true,
      hoverable: true,
      class: {
        row: 'hover:bg-data-table-plain-row-hover', // vue: --data-table-plain-row-hover-background@background-color
      },
    },
  ],
  defaultVariants: {
    tableLayout: 'auto',
    size: 'normal',
    surface: 'default',
    plain: false,
    bordered: false,
    cellBordered: false,
    fixedHeader: false,
    hoverable: true,
    striped: false,
    clickable: false,
  },
})

export const FIXED_SHADOW_RIGHT =
  'after:pointer-events-none after:absolute after:inset-y-0 after:-right-3.5 after:w-3.5 after:bg-data-table-fixed-shadow after:[mask-image:linear-gradient(to_right,black,transparent)]' // vue: --data-table-fixed-shadow-color

export const FIXED_SHADOW_LEFT =
  'before:pointer-events-none before:absolute before:inset-y-0 before:-left-3.5 before:w-3.5 before:bg-data-table-fixed-shadow before:[mask-image:linear-gradient(to_left,black,transparent)]' // vue: --data-table-fixed-shadow-color

export const ALIGN_CLASS: Record<DataTableAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

export const HEADER_JUSTIFY_CLASS: Record<DataTableAlign, string> = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
}

export interface DataTableSlots {
  root: string
  wrapper: string
  table: string
  thead: string
  headerRow: string
  headerCell: string
  headerInner: string
  sortButton: string
  sortIcons: string
  sortPriority: string
  resizeHandle: string
  body: string
  row: string
  cell: string
  selectionCell: string
  expandCell: string
  expandRow: string
  expandContentCell: string
  expandButton: string
  treeCellInner: string
  treeSpacer: string
  radioButton: string
  radioIndicator: string
  tfoot: string
  footRow: string
  footCell: string
  empty: string
  loading: string
  pagination: string
}

export function getDataTableStyles(options: {
  size: DataTableSize
  tableLayout: DataTableTableLayout
  surface: DataTableSurface | undefined
  plain: boolean
  bordered: boolean
  cellBordered: boolean
  fixedHeader: boolean
  hoverable: boolean
  striped: boolean
  clickable: boolean
}): DataTableSlots {
  const slots = dataTableTv({
    ...options,
    surface: options.surface ?? 'default',
  })
  return {
    root: slots.root(),
    wrapper: slots.wrapper(),
    table: slots.table(),
    thead: slots.thead(),
    headerRow: slots.headerRow(),
    headerCell: slots.headerCell(),
    headerInner: slots.headerInner(),
    sortButton: slots.sortButton(),
    sortIcons: slots.sortIcons(),
    sortPriority: slots.sortPriority(),
    resizeHandle: slots.resizeHandle(),
    body: slots.body(),
    row: slots.row(),
    cell: slots.cell(),
    selectionCell: slots.selectionCell(),
    expandCell: slots.expandCell(),
    expandRow: slots.expandRow(),
    expandContentCell: slots.expandContentCell(),
    expandButton: slots.expandButton(),
    treeCellInner: slots.treeCellInner(),
    treeSpacer: slots.treeSpacer(),
    radioButton: slots.radioButton(),
    radioIndicator: slots.radioIndicator(),
    tfoot: slots.tfoot(),
    footRow: slots.footRow(),
    footCell: slots.footCell(),
    empty: slots.empty(),
    loading: slots.loading(),
    pagination: slots.pagination(),
  }
}
