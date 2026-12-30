import { tv } from 'tailwind-variants'

export type DataTableAlign = 'left' | 'center' | 'right'
export type DataTableSize = 'small' | 'normal' | 'large'
export type DataTableTableLayout = 'auto' | 'fixed'

const dataTableTv = tv({
  slots: {
    root: 'relative overflow-hidden rounded-xl bg-surface-container-low text-on-surface',
    wrapper: 'w-full overflow-auto',
    table: 'w-full border-collapse text-left',
    thead: 'bg-surface-container',
    headerRow: 'border-b border-outline/60',
    headerCell:
      'whitespace-nowrap font-semibold text-on-surface-variant transition-colors duration-150',
    headerInner: 'inline-flex items-center gap-1',
    sortButton:
      'inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-inherit text-inherit hover:text-on-surface focus-visible:outline-2 focus-visible:outline-primary',
    sortIcons: 'inline-flex flex-col items-center leading-none',
    sortPriority: 'ml-0.5 text-[10px] font-semibold leading-none text-primary',
    body: 'divide-y divide-outline/40',
    row: 'transition-colors duration-150',
    cell: 'text-on-surface',
    selectionCell: 'w-11 text-center',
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
      },
      normal: {
        headerCell: 'px-4 py-3 text-sm',
        cell: 'px-4 py-3 text-sm',
      },
      large: {
        headerCell: 'px-5 py-3.5 text-base',
        cell: 'px-5 py-3.5 text-base',
      },
    },
    bordered: {
      true: {
        root: 'border border-outline/70',
        headerCell: 'border-r border-outline/40 last:border-r-0',
        cell: 'border-r border-outline/40 last:border-r-0',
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
  defaultVariants: {
    tableLayout: 'auto',
    size: 'normal',
    bordered: false,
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
  body: string
  row: string
  cell: string
  selectionCell: string
  empty: string
  loading: string
  pagination: string
}

export function getDataTableStyles(options: {
  size: DataTableSize
  tableLayout: DataTableTableLayout
  bordered: boolean
  fixedHeader: boolean
  hoverable: boolean
  striped: boolean
  clickable: boolean
}): DataTableSlots {
  const slots = dataTableTv(options)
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
    body: slots.body(),
    row: slots.row(),
    cell: slots.cell(),
    selectionCell: slots.selectionCell(),
    empty: slots.empty(),
    loading: slots.loading(),
    pagination: slots.pagination(),
  }
}
