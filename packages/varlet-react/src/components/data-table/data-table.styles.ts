import { tv } from 'tailwind-variants'

export type DataTableAlign = 'left' | 'center' | 'right'
export type DataTableSize = 'small' | 'normal' | 'large'
export type DataTableTableLayout = 'auto' | 'fixed'
export type DataTableSurface = 'low'

const dataTableTv = tv({
  slots: {
    root: 'relative overflow-hidden rounded-none bg-surface-container-low text-on-surface',
    wrapper: 'w-full overflow-auto',
    table: 'w-full border-collapse text-left',
    thead: 'bg-surface-container',
    headerRow: 'border-b border-outline/60',
    headerCell:
      'relative whitespace-nowrap font-semibold text-[var(--data-table-header-cell-text-color)] transition-colors duration-150',
    headerInner: 'inline-flex items-center gap-1',
    sortButton:
      'inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-inherit text-[var(--data-table-sort-trigger-color)] hover:bg-[var(--data-table-sort-trigger-hover-background)] focus-visible:bg-[var(--data-table-sort-trigger-hover-background)] focus-visible:outline-2 focus-visible:outline-primary',
    sortIcons: 'inline-flex flex-col items-center leading-none',
    sortPriority: 'ml-0.5 text-[10px] font-semibold leading-none text-primary',
    resizeHandle:
      'absolute top-0 right-0 z-20 flex h-full w-2.5 cursor-col-resize touch-none select-none items-center justify-center after:h-4 after:w-[2px] after:rounded-full after:bg-on-surface-variant/35 after:transition-colors hover:after:bg-primary active:after:bg-primary',
    body: 'divide-y divide-outline/40',
    row: 'transition-colors duration-150',
    cell: 'text-[var(--data-table-body-cell-text-color)]',
    selectionCell: 'w-11 text-center',
    expandCell: 'w-11 text-center',
    expandRow: 'bg-surface-container/30',
    expandContentCell: 'text-[var(--data-table-body-cell-text-color)]',
    expandButton:
      'inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-on-surface-variant transition-colors duration-150 hover:bg-on-surface/8 hover:text-on-surface focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-[var(--opacity-disabled)]',
    treeCellInner: 'inline-flex max-w-full items-center gap-1',
    treeSpacer: 'inline-block h-6 w-6 shrink-0',
    radioButton:
      'relative inline-flex h-[18px] w-[18px] shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-on-surface-variant bg-transparent p-0 transition-[border-color,opacity] duration-150 outline-none hover:bg-on-surface/8 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 data-[checked]:border-primary disabled:cursor-not-allowed disabled:opacity-[var(--opacity-disabled)]',
    radioIndicator: 'block h-2.5 w-2.5 rounded-full bg-primary',
    tfoot: 'border-t border-outline/60 bg-surface-container/60 font-medium text-on-surface',
    footRow: 'border-b border-outline/40 last:border-b-0',
    footCell: 'text-[var(--data-table-body-cell-text-color)]',
    empty: 'px-4 py-10 text-center text-sm text-on-surface-variant',
    loading:
      'absolute inset-0 z-20 flex items-center justify-center bg-surface/65 backdrop-blur-[1px]',
    pagination:
      'flex items-center justify-end border-t border-outline/40 bg-surface-container-low px-4 py-2.5',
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
        headerCell: 'px-3 py-2 text-xs',
        cell: 'px-3 py-2 text-xs',
        expandContentCell: 'px-3 py-2 text-xs',
        footCell: 'px-3 py-2 text-xs',
      },
      normal: {
        headerCell: 'px-4 py-3 text-sm',
        cell: 'px-4 py-3 text-sm',
        expandContentCell: 'px-4 py-3 text-sm',
        footCell: 'px-4 py-3 text-sm',
      },
      large: {
        headerCell: 'px-5 py-3.5 text-base',
        cell: 'px-5 py-3.5 text-base',
        expandContentCell: 'px-5 py-3.5 text-base',
        footCell: 'px-5 py-3.5 text-base',
      },
    },
    surface: {
      default: {},
      low: {
        root: 'bg-[var(--data-table-surface-low-background)]',
        thead: 'bg-[var(--data-table-surface-low-background)]',
        tfoot: 'bg-[var(--data-table-surface-low-background)]',
        pagination: 'bg-[var(--data-table-surface-low-background)]',
      },
    },
    plain: {
      true: {
        root: 'rounded-none bg-transparent',
        thead: 'bg-transparent',
        expandRow: 'bg-transparent',
        tfoot: 'bg-transparent',
        pagination: 'bg-transparent',
      },
      false: {},
    },
    bordered: {
      true: {
        root: 'rounded-none border border-outline/70',
      },
      false: {},
    },
    cellBordered: {
      true: {
        headerCell: 'border-r border-outline/40 last:border-r-0',
        cell: 'border-r border-outline/40 last:border-r-0',
        footCell: 'border-r border-outline/40 last:border-r-0',
      },
      false: {},
    },
    fixedHeader: {
      true: {
        headerCell: 'sticky top-0 z-10 bg-surface-container',
      },
      false: {},
    },
    hoverable: {
      true: {
        row: 'hover:bg-on-surface/5',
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
      surface: 'low',
      fixedHeader: true,
      class: {
        headerCell: 'bg-surface-container-low',
      },
    },
    {
      plain: true,
      fixedHeader: true,
      class: {
        headerCell: 'bg-surface',
      },
    },
    {
      plain: true,
      hoverable: true,
      class: {
        row: 'hover:bg-[var(--data-table-plain-row-hover-background)]',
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
