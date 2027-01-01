import { Fragment, isValidElement, useEffect, useRef, useState } from 'react'
import type {
  CSSProperties,
  HTMLAttributes,
  PointerEvent as ReactPointerEvent,
  ReactNode,
  Ref,
  TdHTMLAttributes,
} from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useLocale } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { toSizeUnit } from '../../utils/style'
import { Checkbox } from '../checkbox'
import { Pagination } from '../pagination'
import {
  buildBodyRows,
  buildFootRows,
  buildHeaderRows,
  buildTreeData,
  clampWidth,
  collectSelectableBranchKeys,
  computeTreeSelectionStates,
  flattenLeafColumns,
  getColumnId,
  getColumnMaxWidth,
  getColumnMinWidth,
  isExpandColumn,
  isGroupColumn,
  isRowSelectableForColumn,
  isSelectionColumn,
  parsePx,
  syncAncestorSelection,
} from './data-table.helpers'
import {
  ALIGN_CLASS,
  FIXED_SHADOW_LEFT,
  FIXED_SHADOW_RIGHT,
  getDataTableStyles,
  HEADER_JUSTIFY_CLASS,
} from './data-table.styles'
import type {
  DataTableAlign,
  DataTableSize,
  DataTableSurface,
  DataTableTableLayout,
} from './data-table.styles'

export type { DataTableAlign, DataTableSize, DataTableSurface, DataTableTableLayout }

export type DataTableSortMode = 'single' | 'multiple'

export type DataTableSortOrder = 'asc' | 'desc'

export type DataTableColumnFixed = 'left' | 'right'

export interface DataTableSortState {
  /**
   * Key of the sorted column.
   */
  key: string
  /**
   * Active sort direction.
   */
  order: DataTableSortOrder
}

export interface DataTableRowBaseContext<
  T extends Record<string, unknown> = Record<string, unknown>,
> {
  /**
   * Row data record.
   */
  row: T
  /**
   * Row index within the flattened data source.
   */
  rowIndex: number
}

export interface DataTableSummaryContext<
  T extends Record<string, unknown> = Record<string, unknown>,
> {
  /**
   * Active rows currently displayed by the table.
   */
  data: T[]
}

export interface DataTableSummaryCell {
  /**
   * Content rendered inside the summary cell.
   */
  value?: ReactNode
  /**
   * Number of columns spanned by this summary cell.
   * @default 1
   */
  colSpan?: number
  /**
   * Number of rows spanned by this summary cell.
   * @default 1
   */
  rowSpan?: number
}

export type DataTableSummary<T extends Record<string, unknown> = Record<string, unknown>> = (
  context: DataTableSummaryContext<T>,
) =>
  | Record<string, DataTableSummaryCell | undefined>
  | Array<Record<string, DataTableSummaryCell | undefined>>

export type DataTableCellSpan<T extends Record<string, unknown> = Record<string, unknown>> =
  | number
  | ((context: DataTableRowBaseContext<T>) => number)

export type DataTableColumnSelectable<
  T extends Record<string, unknown> = Record<string, unknown>,
> = boolean | ((context: DataTableRowBaseContext<T>) => boolean)

export type DataTableRowProps<T extends Record<string, unknown> = Record<string, unknown>> =
  | HTMLAttributes<HTMLTableRowElement>
  | ((context: DataTableRowBaseContext<T>) => HTMLAttributes<HTMLTableRowElement> | undefined)

export type DataTableRowClass<T extends Record<string, unknown> = Record<string, unknown>> =
  | string
  | ((context: DataTableRowBaseContext<T>) => string | undefined)

export type DataTableColumnCellProps<T extends Record<string, unknown> = Record<string, unknown>> =
  | TdHTMLAttributes<HTMLTableCellElement>
  | ((context: DataTableRowBaseContext<T>) => TdHTMLAttributes<HTMLTableCellElement> | undefined)

export interface DataTableBaseColumn<T extends Record<string, unknown> = Record<string, unknown>> {
  /**
   * Fixed column width (number treated as pixels).
   */
  width?: string | number
  /**
   * Minimum column width (number treated as pixels).
   */
  minWidth?: string | number
  /**
   * Maximum column width (number treated as pixels).
   */
  maxWidth?: string | number
  /**
   * Horizontal text alignment for body cells (and header cells if `titleAlign` is omitted).
   * @default 'left'
   */
  align?: DataTableAlign
  /**
   * Horizontal text alignment override for header cells.
   */
  titleAlign?: DataTableAlign
  /**
   * Header column span for leaf header cells.
   * @default 1
   */
  titleColSpan?: number
  /**
   * Pins the column to the left or right edge while horizontally scrolling.
   */
  fixed?: DataTableColumnFixed
  /**
   * Enables pointer drag resizing via a handle on the right edge of the header cell.
   * @default false
   */
  resizable?: boolean
  /**
   * Column span for body cells (static number or resolver function).
   * @default 1
   */
  colSpan?: DataTableCellSpan<T>
  /**
   * Row span for body cells (static number or resolver function).
   * @default 1
   */
  rowSpan?: DataTableCellSpan<T>
  /**
   * Extra HTML attributes applied to each body `<td>` for this column.
   */
  cellProps?: DataTableColumnCellProps<T>
}

export interface DataTableFieldColumn<
  T extends Record<string, unknown> = Record<string, unknown>,
> extends DataTableBaseColumn<T> {
  /**
   * Column kind omitted for regular field and grouped header columns.
   */
  type?: undefined
  /**
   * Header label rendered in `<thead>`.
   */
  title: ReactNode
  /**
   * Unique key identifying this column (also used as the field name if `dataIndex` is omitted).
   */
  key: string
  /**
   * Optional property name on each row object when different from `key`.
   */
  dataIndex?: keyof T & string
  /**
   * Nested child columns for multi-level grouped headers.
   */
  children?: readonly DataTableColumn<T>[]
  /**
   * Enables sorting on this column (`true` for default comparator, or pass a custom comparator).
   * @default false
   */
  sortable?: boolean | ((a: T, b: T) => number)
  /**
   * Custom renderer for cell contents.
   */
  render?: (value: unknown, record: T, index: number) => ReactNode
}

export interface DataTableSelectionColumn<
  T extends Record<string, unknown> = Record<string, unknown>,
> extends DataTableBaseColumn<T> {
  /**
   * Identifies a selection checkbox/radio column.
   */
  type: 'selection'
  /**
   * Optional unique key for the selection column.
   */
  key?: string
  /**
   * Optional header content (used instead of default select-all checkbox when single-select).
   */
  title?: ReactNode
  /**
   * When `true`, renders checkboxes with select-all; when `false`, renders single-row radios.
   * @default true
   */
  multiple?: boolean
  /**
   * Controls whether rows (or specific rows) can be selected.
   * @default true
   */
  selectable?: DataTableColumnSelectable<T>
}

export interface DataTableExpandColumn<
  T extends Record<string, unknown> = Record<string, unknown>,
> extends DataTableBaseColumn<T> {
  /**
   * Identifies an expandable row toggle column.
   */
  type: 'expand'
  /**
   * Optional unique key for the expand column.
   */
  key?: string
  /**
   * Optional header content rendered above the expand toggle buttons.
   */
  title?: ReactNode
  /**
   * Determines whether a given row shows an expand toggle.
   */
  expandable?: (context: DataTableRowBaseContext<T>) => boolean
  /**
   * Renders the content displayed inside the expanded row panel.
   */
  renderExpand?: (context: DataTableRowBaseContext<T>) => ReactNode
}

export type DataTableColumn<T extends Record<string, unknown> = Record<string, unknown>> =
  | DataTableFieldColumn<T>
  | DataTableSelectionColumn<T>
  | DataTableExpandColumn<T>

export interface DataTablePaginationConfig {
  /**
   * Renders a compact mobile pagination layout.
   * @default false
   */
  simple?: boolean
  /**
   * Elevation level passed to the pagination bar.
   * @default false
   */
  elevation?: boolean | number
  /**
   * Disables all pagination controls.
   * @default false
   */
  disabled?: boolean
  /**
   * Displays a page-size selector dropdown.
   * @default false
   */
  showSizeChanger?: boolean
  /**
   * Displays a quick jump-to-page input.
   * @default false
   */
  showQuickJumper?: boolean
  /**
   * Maximum number of numbered pager buttons rendered between prev/next controls.
   * @default 5
   */
  maxPagerCount?: number
  /**
   * Selectable page size options for the size changer.
   * @default [10, 20, 50, 100]
   */
  sizeOption?: readonly number[]
  /**
   * Optional formatter displaying the total item count and active `[start, end]` range.
   */
  showTotal?: (total: number, range: readonly [number, number]) => ReactNode
}

export interface DataTableClassNames {
  /**
   * Custom class name for the outer container.
   */
  root?: string
  /**
   * Custom class name for the horizontal/vertical scroll wrapper.
   */
  wrapper?: string
  /**
   * Custom class name for the `<table>` element.
   */
  table?: string
  /**
   * Custom class name for the `<thead>` element.
   */
  header?: string
  /**
   * Custom class name for the `<tbody>` element.
   */
  body?: string
  /**
   * Custom class name for the `<tfoot>` element.
   */
  footer?: string
  /**
   * Custom class name for each body `<tr>`.
   */
  row?: string
  /**
   * Custom class name for each body `<td>`.
   */
  cell?: string
  /**
   * Custom class name for expanded detail rows.
   */
  expandRow?: string
  /**
   * Custom class name for the empty state cell.
   */
  empty?: string
  /**
   * Custom class name for the loading overlay.
   */
  loading?: string
  /**
   * Custom class name for the pagination slot container.
   */
  pagination?: string
}

export interface DataTableProps<
  T extends Record<string, unknown> = Record<string, unknown>,
> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Column configuration array describing headers, alignment, sorting, grouping, and rendering.
   */
  columns: readonly DataTableColumn<T>[]
  /**
   * Array of row records rendered in the table body.
   */
  data: readonly T[]
  /**
   * Property name or getter function producing a stable unique key for each row.
   * @default 'id'
   */
  rowKey?: (keyof T & string) | ((row: T, index: number) => string | number)
  /**
   * Extra HTML attributes applied to each body `<tr>`.
   */
  rowProps?: DataTableRowProps<T>
  /**
   * Extra class name applied to each body `<tr>` (string or resolver function).
   */
  rowClass?: DataTableRowClass<T>
  /**
   * Prepends a checkbox column for row selection when no `type: 'selection'` column is defined.
   * @default false
   */
  selectable?: boolean
  /**
   * Controlled array of selected row keys.
   */
  selectedRowKeys?: readonly (string | number)[]
  /**
   * Initial selected row keys when uncontrolled.
   * @default []
   */
  defaultSelectedRowKeys?: readonly (string | number)[]
  /**
   * Callback fired when row selection changes.
   */
  onSelectedRowKeysChange?: (keys: (string | number)[], rows: T[]) => void
  /**
   * Controlled array of expanded row keys for `type: 'expand'` columns.
   */
  expandedRowKeys?: readonly (string | number)[]
  /**
   * Initial expanded row keys when uncontrolled.
   * @default []
   */
  defaultExpandedRowKeys?: readonly (string | number)[]
  /**
   * Callback fired when expanded rows change.
   */
  onExpandedRowKeysChange?: (keys: (string | number)[]) => void
  /**
   * Enables hierarchical tree row rendering using `childrenKey`.
   * @default false
   */
  tree?: boolean
  /**
   * Enables parent-child cascading selection when `tree` and multiple selection are active.
   * @default true
   */
  cascade?: boolean
  /**
   * Row property name storing nested child rows in tree mode.
   * @default 'children'
   */
  childrenKey?: string
  /**
   * Controlled array of expanded tree node keys.
   */
  expandedTreeRowKeys?: readonly (string | number)[]
  /**
   * Initial expanded tree node keys when uncontrolled.
   * @default []
   */
  defaultExpandedTreeRowKeys?: readonly (string | number)[]
  /**
   * Callback fired when expanded tree row keys change.
   */
  onExpandedTreeRowKeysChange?: (keys: (string | number)[]) => void
  /**
   * Renders one or more summary rows inside `<tfoot>`.
   */
  summary?: DataTableSummary<T>
  /**
   * Controlled sort state (`{ key, order } | null`). Used in single-sort mode or as fallback for the primary sorter.
   */
  sort?: DataTableSortState | null
  /**
   * Initial sort state when uncontrolled.
   * @default null
   */
  defaultSort?: DataTableSortState | null
  /**
   * Callback fired when the primary sort state changes.
   */
  onSortChange?: (sort: DataTableSortState | null) => void
  /**
   * Controlled list of active sorters (ordered by priority) for `sortMode="multiple"`.
   */
  sorters?: readonly DataTableSortState[]
  /**
   * Initial list of active sorters when uncontrolled.
   * @default []
   */
  defaultSorters?: readonly DataTableSortState[]
  /**
   * Callback fired whenever the active sorters array changes.
   */
  onSortersChange?: (sorters: DataTableSortState[]) => void
  /**
   * Sorting strategy: `'single'` allows one sorted column at a time, `'multiple'` allows stacked multi-column sorting.
   * @default 'single'
   */
  sortMode?: DataTableSortMode
  /**
   * CSS `table-layout` strategy (`'auto'` or `'fixed'`).
   * @default 'auto'
   */
  tableLayout?: DataTableTableLayout
  /**
   * Disables built-in client-side sorting and pagination slicing when handled on the server.
   * @default false
   */
  remote?: boolean
  /**
   * Sticks the table header row to the top of the scroll container.
   * @default false
   */
  fixedHeader?: boolean
  /**
   * Fixed/maximum height of the scroll container (number treated as pixels).
   */
  height?: string | number
  /**
   * Maximum height of the scroll container (number treated as pixels). Takes precedence over `height`.
   */
  maxHeight?: string | number
  /**
   * Minimum width of the `<table>` element to enable horizontal scrolling (number treated as pixels).
   */
  scrollX?: string | number
  /**
   * Optional MD3 surface preset (`'low'`).
   */
  surface?: DataTableSurface
  /**
   * Renders a transparent, borderless flat table without container rounding or default elevation.
   * @default false
   */
  plain?: boolean
  /**
   * Displays a translucent loading overlay with an inline SVG spinner.
   * @default false
   */
  loading?: boolean
  /**
   * Custom empty state content. Defaults to `useLocale().dataTableEmptyText`.
   */
  emptyText?: ReactNode
  /**
   * Displays an outer border around the table container.
   * @default false
   */
  bordered?: boolean
  /**
   * Displays vertical borders between table cells.
   * @default false
   */
  cellBordered?: boolean
  /**
   * Applies subtle alternating row background shading.
   * @default false
   */
  striped?: boolean
  /**
   * Highlights rows on pointer hover.
   * @default true
   */
  hoverable?: boolean
  /**
   * Padding and typography density preset.
   * @default 'normal'
   */
  size?: DataTableSize
  /**
   * Elevation shadow level (`0`–`24`). Defaults to `true` unless `plain` is enabled.
   * @default true
   */
  elevation?: boolean | number
  /**
   * Built-in pagination (`true` or config object) or a custom `ReactNode` footer element.
   */
  pagination?: boolean | DataTablePaginationConfig | ReactNode
  /**
   * Controlled current page number (1-based) for built-in pagination.
   */
  page?: number
  /**
   * Initial page number when uncontrolled.
   * @default 1
   */
  defaultPage?: number
  /**
   * Callback fired when the current page changes.
   */
  onPageChange?: (page: number) => void
  /**
   * Controlled number of rows per page for built-in pagination.
   */
  pageSize?: number
  /**
   * Initial page size when uncontrolled.
   * @default 10
   */
  defaultPageSize?: number
  /**
   * Callback fired when the page size changes.
   */
  onPageSizeChange?: (pageSize: number) => void
  /**
   * Total record count used by built-in pagination when `remote` is enabled.
   */
  total?: number
  /**
   * Callback invoked when a body row is clicked.
   */
  onRowClick?: (row: T, index: number) => void
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: DataTableClassNames
  /**
   * Native React 19 ref to the root container element.
   */
  ref?: Ref<HTMLDivElement>
}

const EMPTY_KEYS: readonly (string | number)[] = []
const EMPTY_SORTERS: readonly DataTableSortState[] = []
const CONTROL_COL_WIDTH = 44

function isPaginationConfig(
  value: boolean | DataTablePaginationConfig | ReactNode,
): value is DataTablePaginationConfig {
  if (
    typeof value !== 'object' ||
    value === null ||
    isValidElement(value) ||
    Array.isArray(value)
  ) {
    return false
  }
  const proto: unknown = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

function defaultCompare(a: unknown, b: unknown): number {
  if (a === b) {
    return 0
  }
  if (a === undefined || a === null) {
    return -1
  }
  if (b === undefined || b === null) {
    return 1
  }
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b
  }
  return String(a).localeCompare(String(b))
}

function SortIcon({
  order,
  priority,
  priorityClassName,
}: {
  order: DataTableSortOrder | undefined
  priority?: number
  priorityClassName?: string
}): ReactNode {
  return (
    <span className="inline-flex items-center" aria-hidden="true">
      <span className="inline-flex flex-col items-center justify-center">
        <svg
          className={cn(
            'h-2.5 w-2.5 -mb-0.5',
            order === 'asc' && 'text-primary', // vue: --data-table-sort-trigger-active-color@color
            order !== 'asc' && 'text-data-table-sort-trigger', // vue: --data-table-sort-trigger-color@color
          )}
          viewBox="0 0 12 8"
          fill="currentColor"
        >
          <path d="M6 1 11 7H1L6 1Z" />
        </svg>
        <svg
          className={cn(
            'h-2.5 w-2.5 -mt-0.5',
            order === 'desc' && 'text-primary', // vue: --data-table-sort-trigger-active-color@color
            order !== 'desc' && 'text-data-table-sort-trigger', // vue: --data-table-sort-trigger-color@color
          )}
          viewBox="0 0 12 8"
          fill="currentColor"
        >
          <path d="M6 7 1 1h10L6 7Z" />
        </svg>
      </span>
      {priority !== undefined && <span className={priorityClassName}>{priority}</span>}
    </span>
  )
}

function ExpandChevronIcon({ expanded }: { expanded: boolean }): ReactNode {
  return (
    <svg
      className={cn(
        'h-4 w-4 transition-transform duration-150',
        expanded && 'rotate-90 text-primary',
      )}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 3.5 10.5 8 6 12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SpinnerIcon(): ReactNode {
  return (
    <svg
      className="h-7 w-7 animate-[var-spin_0.75s_linear_infinite] text-primary"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/**
 * MD3 data table supporting typed columns, grouped headers, cell spans, tree rows with cascade
 * selection, expandable rows, summary footers, single/multiple sorting, sticky/fixed columns,
 * resizable columns, built-in/custom pagination, loading overlay, and empty state.
 */
export function DataTable<T extends Record<string, unknown> = Record<string, unknown>>({
  columns,
  data,
  rowKey = 'id' as keyof T & string,
  rowProps,
  rowClass,
  selectable = false,
  selectedRowKeys: selectedRowKeysProp,
  defaultSelectedRowKeys = EMPTY_KEYS,
  onSelectedRowKeysChange,
  expandedRowKeys: expandedRowKeysProp,
  defaultExpandedRowKeys = EMPTY_KEYS,
  onExpandedRowKeysChange,
  tree = false,
  cascade = true,
  childrenKey = 'children',
  expandedTreeRowKeys: expandedTreeRowKeysProp,
  defaultExpandedTreeRowKeys = EMPTY_KEYS,
  onExpandedTreeRowKeysChange,
  summary,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  sorters: sortersProp,
  defaultSorters = EMPTY_SORTERS,
  onSortersChange,
  sortMode = 'single',
  tableLayout = 'auto',
  remote = false,
  fixedHeader = false,
  height,
  maxHeight,
  scrollX,
  surface,
  plain = false,
  loading = false,
  emptyText,
  bordered = false,
  cellBordered = false,
  striped = false,
  hoverable = true,
  size = 'normal',
  elevation,
  pagination,
  page: pageProp,
  defaultPage = 1,
  onPageChange,
  pageSize: pageSizeProp,
  defaultPageSize = 10,
  onPageSizeChange,
  total,
  onRowClick,
  className,
  classNames,
  style,
  ref,
  ...rest
}: DataTableProps<T>): ReactNode {
  const locale = useLocale()
  const [selectedKeys, setSelectedKeys] = useControllableState<readonly (string | number)[]>({
    value: selectedRowKeysProp,
    defaultValue: defaultSelectedRowKeys,
  })
  const [expandedRowKeys, setExpandedRowKeys] = useControllableState<readonly (string | number)[]>({
    value: expandedRowKeysProp,
    defaultValue: defaultExpandedRowKeys,
    onChange: (next) => {
      onExpandedRowKeysChange?.([...next])
    },
  })
  const [expandedTreeRowKeys, setExpandedTreeRowKeys] = useControllableState<
    readonly (string | number)[]
  >({
    value: expandedTreeRowKeysProp,
    defaultValue: defaultExpandedTreeRowKeys,
    onChange: (next) => {
      onExpandedTreeRowKeysChange?.([...next])
    },
  })
  const [page, setPage] = useControllableState<number>({
    value: pageProp,
    defaultValue: defaultPage,
    onChange: onPageChange,
  })
  const [pageSize, setPageSize] = useControllableState<number>({
    value: pageSizeProp,
    defaultValue: defaultPageSize,
    onChange: onPageSizeChange,
  })
  const [resizedColumnWidths, setResizedColumnWidths] = useState<Record<string, number>>({})
  const stopResizeRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    return () => {
      stopResizeRef.current?.()
    }
  }, [])

  const controlledSorters: readonly DataTableSortState[] | undefined =
    sortersProp !== undefined
      ? sortersProp
      : sortProp !== undefined
        ? sortProp
          ? [sortProp]
          : []
        : undefined
  const initialSorters: readonly DataTableSortState[] =
    defaultSorters.length > 0 ? defaultSorters : defaultSort ? [defaultSort] : EMPTY_SORTERS
  const [activeSorters, setActiveSorters] = useControllableState<readonly DataTableSortState[]>({
    value: controlledSorters,
    defaultValue: initialSorters,
    onChange: (next) => {
      onSortersChange?.([...next])
      onSortChange?.(next[0] ?? null)
    },
  })

  // Normalize columns: prepend synthetic checkbox column when legacy `selectable` prop is used
  const rawLeafColumns = flattenLeafColumns(columns)
  const hasExplicitSelectionColumn = rawLeafColumns.some(isSelectionColumn)
  const effectiveColumns: readonly DataTableColumn<T>[] =
    selectable && !hasExplicitSelectionColumn
      ? [
          {
            type: 'selection',
            key: '__selection__',
            width: CONTROL_COL_WIDTH,
          },
          ...columns,
        ]
      : columns
  const leafColumns = flattenLeafColumns(effectiveColumns)
  const headerRows = buildHeaderRows(effectiveColumns, leafColumns)
  const selectionColumn = leafColumns.find(isSelectionColumn)
  const expandColumn = leafColumns.find(isExpandColumn)
  const isMultipleSelection = selectionColumn ? selectionColumn.multiple !== false : true
  const isSelectionColSelectable = selectionColumn ? selectionColumn.selectable !== false : false

  // Sorting operates across all leaf columns (including grouped headers)
  const sortableColumnMap = new Map<string, DataTableFieldColumn<T>>()
  for (const col of leafColumns) {
    if (!isSelectionColumn(col) && !isExpandColumn(col) && col.sortable) {
      sortableColumnMap.set(col.key, col)
    }
  }

  const applicableSorters = activeSorters.filter((sorter) => sortableColumnMap.has(sorter.key))
  const sortedData: readonly T[] =
    !remote && applicableSorters.length > 0
      ? [...data].sort((a, b) => {
          for (const sorter of applicableSorters) {
            const col = sortableColumnMap.get(sorter.key)
            if (!col) {
              continue
            }
            const factor = sorter.order === 'asc' ? 1 : -1
            const result =
              typeof col.sortable === 'function'
                ? col.sortable(a, b)
                : defaultCompare(a[col.dataIndex ?? col.key], b[col.dataIndex ?? col.key])
            if (result !== 0) {
              return result * factor
            }
          }
          return 0
        })
      : data

  // Pagination: built-in when `pagination` is `true` or a plain config object
  const isBuiltInPagination = pagination === true || isPaginationConfig(pagination)
  const paginationConfig = isPaginationConfig(pagination) ? pagination : undefined
  const safePageSize = Math.max(1, pageSize)
  const paginationTotal = isBuiltInPagination
    ? remote
      ? (total ?? 0)
      : sortedData.length
    : sortedData.length
  const showBuiltInPagination = isBuiltInPagination && paginationTotal > 0
  const totalPages = showBuiltInPagination
    ? Math.max(1, Math.ceil(paginationTotal / safePageSize))
    : 1
  const normalizedPage = Math.max(1, Math.min(totalPages, Math.floor(page)))
  const pagedData: readonly T[] =
    showBuiltInPagination && !remote
      ? sortedData.slice((normalizedPage - 1) * safePageSize, normalizedPage * safePageSize)
      : sortedData

  // Tree rows & body rows
  const expandedRowKeySet = new Set(expandedRowKeys)
  const expandedTreeRowKeySet = new Set(expandedTreeRowKeys)
  const treeData = buildTreeData(pagedData, tree, childrenKey, rowKey, expandedTreeRowKeySet)
  const firstTreeColumnIndex = tree
    ? leafColumns.findIndex((col) => !isSelectionColumn(col) && !isExpandColumn(col))
    : -1
  const bodyRows = buildBodyRows(
    treeData.visibleFlatRows,
    leafColumns,
    expandedRowKeySet,
    firstTreeColumnIndex,
  )
  const footRows = buildFootRows(summary, pagedData, leafColumns)

  // Selection state (supports tree cascade, single radio, and per-row selectable predicate)
  const cascadeSelectionEnabled =
    tree && cascade && selectionColumn !== undefined && isMultipleSelection
  const selectedKeySet = new Set(selectedKeys)
  const treeSelectionStates = computeTreeSelectionStates(
    pagedData,
    selectionColumn,
    cascadeSelectionEnabled,
    selectedKeySet,
    childrenKey,
    treeData.meta,
  )

  function isRowKeySelected(key: string | number): boolean {
    return treeSelectionStates.get(key)?.checked ?? selectedKeySet.has(key)
  }

  function isRowKeyIndeterminate(key: string | number): boolean {
    return treeSelectionStates.get(key)?.indeterminate ?? false
  }

  const currentSelectableRows = selectionColumn
    ? treeData.allFlatRows.filter((flatRow) =>
        isRowSelectableForColumn(flatRow.row, flatRow.rowIndex, selectionColumn),
      )
    : []
  const allSelected =
    currentSelectableRows.length > 0 &&
    currentSelectableRows.every((flatRow) => isRowKeySelected(flatRow.key))
  const someSelected =
    !allSelected &&
    currentSelectableRows.some(
      (flatRow) => isRowKeySelected(flatRow.key) || isRowKeyIndeterminate(flatRow.key),
    )

  function emitSelection(nextKeys: (string | number)[]): void {
    const nextKeySet = new Set(nextKeys)
    const sourcePool =
      showBuiltInPagination && !remote
        ? buildTreeData(sortedData, tree, childrenKey, rowKey, expandedTreeRowKeySet).allFlatRows
        : treeData.allFlatRows
    const nextRows = sourcePool
      .filter((flatRow) => nextKeySet.has(flatRow.key))
      .map((flatRow) => flatRow.row)
    setSelectedKeys(nextKeys)
    onSelectedRowKeysChange?.(nextKeys, nextRows)
  }

  function handleToggleAll(checked: boolean): void {
    if (!selectionColumn || !isSelectionColSelectable || !isMultipleSelection) {
      return
    }
    const nextKeys = new Set<string | number>(selectedKeys)
    for (const flatRow of currentSelectableRows) {
      if (checked) {
        nextKeys.add(flatRow.key)
      } else {
        nextKeys.delete(flatRow.key)
      }
    }
    emitSelection(Array.from(nextKeys))
  }

  function handleToggleRow(key: string | number, row: T, rowIndex: number, checked: boolean): void {
    if (
      !selectionColumn ||
      !isSelectionColSelectable ||
      !isRowSelectableForColumn(row, rowIndex, selectionColumn)
    ) {
      return
    }

    if (!isMultipleSelection) {
      emitSelection(checked ? [key] : selectedKeys.filter((k) => k !== key))
      return
    }

    const nextKeys = new Set<string | number>(selectedKeys)
    if (cascadeSelectionEnabled) {
      for (const branchKey of collectSelectableBranchKeys(
        row,
        selectionColumn,
        childrenKey,
        treeData.meta,
      )) {
        if (checked) {
          nextKeys.add(branchKey)
        } else {
          nextKeys.delete(branchKey)
        }
      }
      syncAncestorSelection(nextKeys, key, selectionColumn, childrenKey, treeData.meta)
    } else if (checked) {
      nextKeys.add(key)
    } else {
      nextKeys.delete(key)
    }
    emitSelection(Array.from(nextKeys))
  }

  function handleToggleExpandRow(key: string | number, row: T, rowIndex: number): void {
    if (!expandColumn) {
      return
    }
    if (expandColumn.expandable && !expandColumn.expandable({ row, rowIndex })) {
      return
    }
    const next = new Set(expandedRowKeys)
    if (next.has(key)) {
      next.delete(key)
    } else {
      next.add(key)
    }
    setExpandedRowKeys(Array.from(next))
  }

  function handleToggleTreeRow(key: string | number, expandable: boolean): void {
    if (!tree || !expandable) {
      return
    }
    const next = new Set(expandedTreeRowKeys)
    if (next.has(key)) {
      next.delete(key)
    } else {
      next.add(key)
    }
    setExpandedTreeRowKeys(Array.from(next))
  }

  function handleSortClick(columnKey: string): void {
    const existing = activeSorters.find((sorter) => sorter.key === columnKey)

    if (sortMode === 'multiple') {
      if (!existing) {
        setActiveSorters([...activeSorters, { key: columnKey, order: 'asc' }])
      } else if (existing.order === 'asc') {
        setActiveSorters(
          activeSorters.map((sorter) =>
            sorter.key === columnKey ? { ...sorter, order: 'desc' } : sorter,
          ),
        )
      } else {
        setActiveSorters(activeSorters.filter((sorter) => sorter.key !== columnKey))
      }
      return
    }

    if (!existing) {
      setActiveSorters([{ key: columnKey, order: 'asc' }])
    } else if (existing.order === 'asc') {
      setActiveSorters([{ key: columnKey, order: 'desc' }])
    } else {
      setActiveSorters([])
    }
  }

  function getResolvedColumnWidth(column: DataTableColumn<T>, columnIndex: number): number {
    const columnId = getColumnId(column, columnIndex)
    const resized = resizedColumnWidths[columnId]
    if (resized !== undefined) {
      return resized
    }
    const explicit = parsePx(column.width)
    if (explicit !== undefined) {
      return clampWidth(explicit, getColumnMinWidth(column), getColumnMaxWidth(column))
    }
    if (isSelectionColumn(column) || isExpandColumn(column)) {
      return CONTROL_COL_WIDTH
    }
    const minWidth = getColumnMinWidth(column)
    if (minWidth !== undefined) {
      return minWidth
    }
    return 120
  }

  function handleResizeStart(
    event: ReactPointerEvent<HTMLSpanElement>,
    column: DataTableColumn<T>,
    columnIndex: number,
  ): void {
    if (!column.resizable || event.button !== 0) {
      return
    }
    event.preventDefault()
    event.stopPropagation()

    const thElement = event.currentTarget.closest('th')
    const measuredWidth = thElement ? thElement.getBoundingClientRect().width : 0
    const startWidth =
      measuredWidth > 0 ? measuredWidth : getResolvedColumnWidth(column, columnIndex)
    const startX = event.clientX
    const columnId = getColumnId(column, columnIndex)
    const minWidth = getColumnMinWidth(column)
    const maxWidth = getColumnMaxWidth(column)

    stopResizeRef.current?.()

    function handleMove(moveEvent: PointerEvent): void {
      const nextWidth = clampWidth(startWidth + (moveEvent.clientX - startX), minWidth, maxWidth)
      setResizedColumnWidths((prev) => ({
        ...prev,
        [columnId]: nextWidth,
      }))
    }

    function detach(): void {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerup', detach)
      window.removeEventListener('pointercancel', detach)
      stopResizeRef.current = null
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerup', detach)
    window.addEventListener('pointercancel', detach)
    stopResizeRef.current = detach
  }

  // Compute sticky left/right offsets by leaf column index
  const fixedLeftOffsets = new Map<number, number>()
  const fixedRightOffsets = new Map<number, number>()
  let lastFixedLeftIndex = -1
  let firstFixedRightIndex = -1
  let leftAcc = 0
  for (let i = 0; i < leafColumns.length; i += 1) {
    const col = leafColumns[i]
    if (col.fixed === 'left') {
      fixedLeftOffsets.set(i, leftAcc)
      leftAcc += getResolvedColumnWidth(col, i)
      lastFixedLeftIndex = i
    }
  }
  let rightAcc = 0
  for (let i = leafColumns.length - 1; i >= 0; i -= 1) {
    const col = leafColumns[i]
    if (col.fixed === 'right') {
      fixedRightOffsets.set(i, rightAcc)
      rightAcc += getResolvedColumnWidth(col, i)
      firstFixedRightIndex = i
    }
  }

  const hasColWidths = leafColumns.some((col, idx) => {
    const columnId = getColumnId(col, idx)
    return (
      resizedColumnWidths[columnId] !== undefined ||
      col.width !== undefined ||
      col.minWidth !== undefined ||
      col.maxWidth !== undefined ||
      isSelectionColumn(col) ||
      isExpandColumn(col)
    )
  })

  const resolvedMaxHeight = maxHeight ?? height
  const effectiveFixedHeader = fixedHeader || resolvedMaxHeight !== undefined
  const styles = getDataTableStyles({
    size,
    tableLayout,
    surface,
    plain,
    bordered,
    cellBordered,
    fixedHeader: effectiveFixedHeader,
    hoverable,
    striped,
    clickable: Boolean(onRowClick),
  })
  const resolvedElevation = elevation ?? (plain ? false : true)
  const elevationClass = formatElevation(resolvedElevation, 1)
  const wrapperStyle: CSSProperties | undefined =
    resolvedMaxHeight !== undefined ? { maxHeight: toSizeUnit(resolvedMaxHeight) } : undefined
  const tableStyle: CSSProperties | undefined =
    scrollX !== undefined ? { minWidth: toSizeUnit(scrollX) } : undefined

  const stickyHeaderBg = plain
    ? 'bg-transparent'
    : surface === 'low'
      ? 'bg-data-table-surface-low' // vue: --data-table-surface-low-background@background-color
      : 'bg-data-table-background' // vue: --data-table-header-cell-background@background-color
  const stickyBodyBg = plain
    ? 'bg-transparent'
    : surface === 'low'
      ? 'bg-data-table-surface-low' // vue: --data-table-surface-low-background@background-color
      : 'bg-data-table-background' // vue: --data-table-background@background-color
  const customPaginationNode =
    !isBuiltInPagination && pagination !== undefined && pagination !== null && pagination !== false
      ? pagination
      : null

  return (
    <div
      {...rest}
      ref={ref}
      style={style}
      data-table-layout={tableLayout}
      data-sort-mode={sortMode}
      data-surface={surface}
      data-plain={plain ? '' : undefined}
      data-bordered={bordered ? '' : undefined}
      data-cell-bordered={cellBordered ? '' : undefined}
      aria-busy={loading || undefined}
      className={cn(styles.root, elevationClass, classNames?.root, className)}
    >
      <div className={cn(styles.wrapper, classNames?.wrapper)} style={wrapperStyle}>
        <table className={cn(styles.table, classNames?.table)} style={tableStyle}>
          {hasColWidths && (
            <colgroup>
              {leafColumns.map((column, colIndex) => {
                const columnId = getColumnId(column, colIndex)
                const resized = resizedColumnWidths[columnId]
                const colStyle: CSSProperties =
                  resized !== undefined
                    ? {
                        width: toSizeUnit(resized),
                        minWidth: toSizeUnit(resized),
                        maxWidth: toSizeUnit(resized),
                      }
                    : {
                        width:
                          column.width !== undefined
                            ? toSizeUnit(column.width)
                            : isSelectionColumn(column) || isExpandColumn(column)
                              ? `${CONTROL_COL_WIDTH}px`
                              : undefined,
                        minWidth: toSizeUnit(column.minWidth),
                        maxWidth: toSizeUnit(column.maxWidth),
                      }
                return <col key={columnId} style={colStyle} />
              })}
            </colgroup>
          )}

          <thead className={cn(styles.thead, classNames?.header)}>
            {headerRows.map((headerRow, headerRowIndex) => (
              <tr key={`header-row-${headerRowIndex}`} className={styles.headerRow}>
                {headerRow.map((headerCell) => {
                  const column = headerCell.column
                  const isSelection = isSelectionColumn(column)
                  const isExpand = isExpandColumn(column)
                  const isGroup = isGroupColumn(column)
                  const align: DataTableAlign =
                    column.titleAlign ??
                    column.align ??
                    (isGroup || isSelection || isExpand ? 'center' : 'left')
                  const leafIndex = headerCell.startLeafColumnIndex
                  const columnId = getColumnId(column, leafIndex)
                  const resized = headerCell.isLeaf ? resizedColumnWidths[columnId] : undefined
                  const leftOffset =
                    headerCell.fixed === 'left' ? fixedLeftOffsets.get(leafIndex) : undefined
                  const rightOffset =
                    headerCell.fixed === 'right'
                      ? fixedRightOffsets.get(headerCell.endLeafColumnIndex)
                      : undefined
                  const isLastLeft =
                    headerCell.fixed === 'left' &&
                    headerCell.endLeafColumnIndex === lastFixedLeftIndex
                  const isFirstRight =
                    headerCell.fixed === 'right' &&
                    headerCell.startLeafColumnIndex === firstFixedRightIndex

                  const sortable = !isSelection && !isExpand && !isGroup && Boolean(column.sortable)
                  const sorterIndex = sortable
                    ? activeSorters.findIndex((sorter) => sorter.key === column.key)
                    : -1
                  const sortOrder = sorterIndex >= 0 ? activeSorters[sorterIndex].order : undefined
                  const showPriority =
                    sortMode === 'multiple' && activeSorters.length > 1 && sorterIndex >= 0

                  const cellStyle: CSSProperties = {
                    width:
                      resized !== undefined
                        ? toSizeUnit(resized)
                        : headerCell.isLeaf
                          ? toSizeUnit(column.width)
                          : undefined,
                    minWidth:
                      resized !== undefined
                        ? toSizeUnit(resized)
                        : headerCell.isLeaf
                          ? toSizeUnit(column.minWidth)
                          : undefined,
                    maxWidth:
                      resized !== undefined
                        ? toSizeUnit(resized)
                        : headerCell.isLeaf
                          ? toSizeUnit(column.maxWidth)
                          : undefined,
                    left: leftOffset !== undefined ? `${leftOffset}px` : undefined,
                    right: rightOffset !== undefined ? `${rightOffset}px` : undefined,
                  }
                  const hasStyle = Object.values(cellStyle).some((v) => v !== undefined)

                  return (
                    <th
                      key={headerCell.key}
                      colSpan={headerCell.colSpan}
                      rowSpan={headerCell.rowSpan}
                      style={hasStyle ? cellStyle : undefined}
                      data-resizable={headerCell.isLeaf && column.resizable ? '' : undefined}
                      aria-sort={
                        sortable
                          ? sortOrder === 'asc'
                            ? 'ascending'
                            : sortOrder === 'desc'
                              ? 'descending'
                              : 'none'
                          : undefined
                      }
                      className={cn(
                        styles.headerCell,
                        ALIGN_CLASS[align],
                        isSelection && styles.selectionCell,
                        isExpand && styles.expandCell,
                        (leftOffset !== undefined || rightOffset !== undefined) &&
                          cn('sticky z-20', stickyHeaderBg),
                        isLastLeft && FIXED_SHADOW_RIGHT,
                        isFirstRight && FIXED_SHADOW_LEFT,
                      )}
                    >
                      {isSelection ? (
                        column.title !== undefined ? (
                          <span className={cn(styles.headerInner, HEADER_JUSTIFY_CLASS[align])}>
                            {column.title}
                          </span>
                        ) : isMultipleSelection ? (
                          <Checkbox
                            size="small"
                            aria-label="Select all rows"
                            checked={allSelected}
                            indeterminate={someSelected}
                            disabled={
                              !isSelectionColSelectable || currentSelectableRows.length === 0
                            }
                            onCheckedChange={handleToggleAll}
                          />
                        ) : null
                      ) : isExpand ? (
                        column.title !== undefined ? (
                          <span className={cn(styles.headerInner, HEADER_JUSTIFY_CLASS[align])}>
                            {column.title}
                          </span>
                        ) : null
                      ) : sortable ? (
                        <button
                          type="button"
                          onClick={() => handleSortClick(column.key)}
                          className={cn(styles.sortButton, HEADER_JUSTIFY_CLASS[align])}
                        >
                          <span>{column.title}</span>
                          <SortIcon
                            order={sortOrder}
                            priority={showPriority ? sorterIndex + 1 : undefined}
                            priorityClassName={styles.sortPriority}
                          />
                        </button>
                      ) : (
                        <span className={cn(styles.headerInner, HEADER_JUSTIFY_CLASS[align])}>
                          {column.title}
                        </span>
                      )}

                      {headerCell.isLeaf && column.resizable && (
                        <span
                          aria-hidden="true"
                          data-resize-handle=""
                          onPointerDown={(event) => handleResizeStart(event, column, leafIndex)}
                          onClick={(event) => event.stopPropagation()}
                          className={styles.resizeHandle}
                        />
                      )}
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>

          <tbody className={cn(styles.body, classNames?.body)}>
            {bodyRows.length === 0 ? (
              <tr>
                <td colSpan={leafColumns.length} className={cn(styles.empty, classNames?.empty)}>
                  {emptyText ?? locale.dataTableEmptyText}
                </td>
              </tr>
            ) : (
              bodyRows.map((bodyRow) => {
                const { key, row, rowIndex } = bodyRow
                const isSelected = isRowKeySelected(key)
                const baseCtx = { row, rowIndex }
                const resolvedRowProps =
                  typeof rowProps === 'function' ? rowProps(baseCtx) : rowProps
                const resolvedRowClass =
                  typeof rowClass === 'function' ? rowClass(baseCtx) : rowClass
                const rowHasClick = Boolean(onRowClick || resolvedRowProps?.onClick)

                return (
                  <Fragment key={key}>
                    <tr
                      {...resolvedRowProps}
                      data-selected={isSelected ? '' : undefined}
                      data-level={tree ? bodyRow.level : undefined}
                      onClick={
                        rowHasClick
                          ? (event) => {
                              resolvedRowProps?.onClick?.(event)
                              onRowClick?.(row, rowIndex)
                            }
                          : undefined
                      }
                      className={cn(
                        styles.row,
                        isSelected && 'bg-primary-container/25',
                        resolvedRowClass,
                        resolvedRowProps?.className,
                        classNames?.row,
                      )}
                    >
                      {bodyRow.cells.map((bodyCell) => {
                        const column = bodyCell.column
                        const isSelection = isSelectionColumn(column)
                        const isExpand = isExpandColumn(column)
                        const align: DataTableAlign =
                          column.align ?? (isSelection || isExpand ? 'center' : 'left')
                        const leftOffset =
                          column.fixed === 'left'
                            ? fixedLeftOffsets.get(bodyCell.columnIndex)
                            : undefined
                        const rightOffset =
                          column.fixed === 'right'
                            ? fixedRightOffsets.get(bodyCell.columnIndex)
                            : undefined
                        const isLastLeft =
                          column.fixed === 'left' && bodyCell.columnIndex === lastFixedLeftIndex
                        const isFirstRight =
                          column.fixed === 'right' && bodyCell.columnIndex === firstFixedRightIndex

                        const resolvedCellProps =
                          typeof column.cellProps === 'function'
                            ? column.cellProps(baseCtx)
                            : column.cellProps
                        const maxWidthStyle = toSizeUnit(column.maxWidth)
                        const tdStyle: CSSProperties = {
                          ...resolvedCellProps?.style,
                          maxWidth: maxWidthStyle ?? resolvedCellProps?.style?.maxWidth,
                          left: leftOffset !== undefined ? `${leftOffset}px` : undefined,
                          right: rightOffset !== undefined ? `${rightOffset}px` : undefined,
                        }
                        const hasTdStyle = Object.values(tdStyle).some((v) => v !== undefined)

                        let cellContent: ReactNode
                        if (isSelection) {
                          const rowSelectable =
                            isSelectionColSelectable &&
                            isRowSelectableForColumn(row, rowIndex, column)
                          cellContent = isMultipleSelection ? (
                            <Checkbox
                              size="small"
                              aria-label={`Select row ${rowIndex + 1}`}
                              checked={isSelected}
                              indeterminate={isRowKeyIndeterminate(key)}
                              disabled={!rowSelectable}
                              onCheckedChange={(checked) =>
                                handleToggleRow(key, row, rowIndex, checked)
                              }
                            />
                          ) : (
                            <button
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              aria-label={`Select row ${rowIndex + 1}`}
                              data-checked={isSelected ? '' : undefined}
                              disabled={!rowSelectable}
                              onClick={() => handleToggleRow(key, row, rowIndex, !isSelected)}
                              className={styles.radioButton}
                            >
                              {isSelected && <span className={styles.radioIndicator} />}
                            </button>
                          )
                        } else if (isExpand) {
                          const canExpand = column.expandable ? column.expandable(baseCtx) : true
                          cellContent = canExpand ? (
                            <button
                              type="button"
                              aria-label={bodyRow.expanded ? 'Collapse row' : 'Expand row'}
                              aria-expanded={bodyRow.expanded}
                              data-expanded={bodyRow.expanded ? '' : undefined}
                              onClick={() => handleToggleExpandRow(key, row, rowIndex)}
                              className={styles.expandButton}
                            >
                              <ExpandChevronIcon expanded={bodyRow.expanded} />
                            </button>
                          ) : null
                        } else {
                          const field = column.dataIndex ?? column.key
                          const value = row[field]
                          const rendered: ReactNode = column.render
                            ? column.render(value, row, rowIndex)
                            : (value as ReactNode)

                          if (bodyCell.treeLevel !== undefined) {
                            const indentPx = bodyCell.treeLevel * 20
                            cellContent = (
                              <span
                                className={styles.treeCellInner}
                                style={indentPx > 0 ? { paddingLeft: `${indentPx}px` } : undefined}
                              >
                                {bodyCell.treeExpandable ? (
                                  <button
                                    type="button"
                                    aria-label={
                                      bodyCell.treeExpanded
                                        ? 'Collapse tree row'
                                        : 'Expand tree row'
                                    }
                                    aria-expanded={bodyCell.treeExpanded}
                                    data-tree-toggle=""
                                    data-expanded={bodyCell.treeExpanded ? '' : undefined}
                                    onClick={(event) => {
                                      event.stopPropagation()
                                      handleToggleTreeRow(key, Boolean(bodyCell.treeExpandable))
                                    }}
                                    className={styles.expandButton}
                                  >
                                    <ExpandChevronIcon expanded={Boolean(bodyCell.treeExpanded)} />
                                  </button>
                                ) : treeData.hasAnyTreeChildren ? (
                                  <span className={styles.treeSpacer} aria-hidden="true" />
                                ) : null}
                                <span>{rendered}</span>
                              </span>
                            )
                          } else {
                            cellContent = rendered
                          }
                        }

                        return (
                          <td
                            {...resolvedCellProps}
                            key={bodyCell.key}
                            colSpan={bodyCell.colSpan}
                            rowSpan={bodyCell.rowSpan}
                            style={hasTdStyle ? tdStyle : undefined}
                            onClick={(event) => {
                              if (isSelection || isExpand) {
                                event.stopPropagation()
                              }
                              resolvedCellProps?.onClick?.(event)
                            }}
                            className={cn(
                              styles.cell,
                              ALIGN_CLASS[align],
                              isSelection && styles.selectionCell,
                              isExpand && styles.expandCell,
                              (leftOffset !== undefined || rightOffset !== undefined) &&
                                cn('sticky z-10', stickyBodyBg),
                              isLastLeft && FIXED_SHADOW_RIGHT,
                              isFirstRight && FIXED_SHADOW_LEFT,
                              resolvedCellProps?.className,
                              classNames?.cell,
                            )}
                          >
                            {cellContent}
                          </td>
                        )
                      })}
                    </tr>

                    {expandColumn && bodyRow.expanded && (
                      <tr
                        data-expanded-row=""
                        className={cn(styles.expandRow, classNames?.expandRow)}
                      >
                        <td colSpan={leafColumns.length} className={styles.expandContentCell}>
                          {expandColumn.renderExpand?.(baseCtx)}
                        </td>
                      </tr>
                    )}
                  </Fragment>
                )
              })
            )}
          </tbody>

          {footRows.length > 0 && (
            <tfoot className={cn(styles.tfoot, classNames?.footer)}>
              {footRows.map((footRow, footRowIndex) => (
                <tr key={`foot-row-${footRowIndex}`} className={styles.footRow}>
                  {footRow.map((footCell) => {
                    const align: DataTableAlign = footCell.column.align ?? 'left'
                    const leftOffset =
                      footCell.column.fixed === 'left'
                        ? fixedLeftOffsets.get(footCell.columnIndex)
                        : undefined
                    const rightOffset =
                      footCell.column.fixed === 'right'
                        ? fixedRightOffsets.get(footCell.columnIndex)
                        : undefined
                    const footStyle: CSSProperties | undefined =
                      leftOffset !== undefined || rightOffset !== undefined
                        ? {
                            left: leftOffset !== undefined ? `${leftOffset}px` : undefined,
                            right: rightOffset !== undefined ? `${rightOffset}px` : undefined,
                          }
                        : undefined

                    return (
                      <td
                        key={footCell.key}
                        colSpan={footCell.colSpan}
                        rowSpan={footCell.rowSpan}
                        style={footStyle}
                        className={cn(
                          styles.footCell,
                          ALIGN_CLASS[align],
                          (leftOffset !== undefined || rightOffset !== undefined) &&
                            cn('sticky z-10', stickyBodyBg),
                        )}
                      >
                        {footCell.value}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tfoot>
          )}
        </table>
      </div>

      {loading && (
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading"
          className={cn(styles.loading, classNames?.loading)}
        >
          <SpinnerIcon />
        </div>
      )}

      {showBuiltInPagination && (
        <div className={cn(styles.pagination, classNames?.pagination)}>
          <Pagination
            current={normalizedPage}
            size={safePageSize}
            total={paginationTotal}
            simple={paginationConfig?.simple ?? false}
            elevation={paginationConfig?.elevation ?? false}
            disabled={loading || paginationConfig?.disabled === true}
            showSizeChanger={paginationConfig?.showSizeChanger}
            showQuickJumper={paginationConfig?.showQuickJumper}
            maxPagerCount={paginationConfig?.maxPagerCount}
            sizeOption={paginationConfig?.sizeOption}
            showTotal={paginationConfig?.showTotal}
            onCurrentChange={setPage}
            onSizeChange={setPageSize}
          />
        </div>
      )}

      {customPaginationNode !== null && (
        <div className={cn(styles.pagination, classNames?.pagination)}>{customPaginationNode}</div>
      )}
    </div>
  )
}
