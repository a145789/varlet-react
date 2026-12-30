import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useLocale } from '../../provider/varlet-provider'
import { cn } from '../../utils/cn'
import { formatElevation, toSizeUnit } from '../../utils/style'
import { Checkbox } from '../checkbox'
import { ALIGN_CLASS, getDataTableStyles, HEADER_JUSTIFY_CLASS } from './data-table.styles'
import type { DataTableAlign, DataTableSize, DataTableTableLayout } from './data-table.styles'

export type { DataTableAlign, DataTableSize, DataTableTableLayout }

export type DataTableSortMode = 'single' | 'multiple'

export type DataTableSortOrder = 'asc' | 'desc'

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

export interface DataTableColumn<T extends Record<string, unknown> = Record<string, unknown>> {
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
   * Fixed column width (number treated as pixels).
   */
  width?: string | number
  /**
   * Minimum column width (number treated as pixels).
   */
  minWidth?: string | number
  /**
   * Horizontal text alignment for header and body cells.
   * @default 'left'
   */
  align?: DataTableAlign
  /**
   * Pins the column to the left or right edge while horizontally scrolling.
   */
  fixed?: 'left' | 'right'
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
   * Custom class name for each body `<tr>`.
   */
  row?: string
  /**
   * Custom class name for each body `<td>`.
   */
  cell?: string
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
   * Column configuration array describing headers, alignment, sorting, and rendering.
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
   * Prepends a checkbox column for row selection.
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
   * Disables built-in client-side sorting when sorting is performed on the server.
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
   * Displays a translucent loading overlay with an inline SVG spinner.
   * @default false
   */
  loading?: boolean
  /**
   * Custom empty state content. Defaults to `useLocale().dataTableEmptyText`.
   */
  emptyText?: ReactNode
  /**
   * Displays vertical cell borders and an outer border.
   * @default false
   */
  bordered?: boolean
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
   * Elevation shadow level (`0`–`24`).
   * @default true
   */
  elevation?: boolean | number
  /**
   * Optional pagination element rendered in the footer slot.
   */
  pagination?: ReactNode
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
const SELECTION_COL_WIDTH = 44

function parseNumericWidth(width: string | number | undefined): number {
  if (typeof width === 'number' && Number.isFinite(width)) {
    return width
  }
  if (typeof width === 'string') {
    const match = /^(\d+(?:\.\d+)?)px$/i.exec(width.trim())
    if (match) {
      return Number(match[1])
    }
  }
  return 120
}

function resolveRowKey<T extends Record<string, unknown>>(
  row: T,
  index: number,
  rowKey: (keyof T & string) | ((row: T, index: number) => string | number),
): string | number {
  if (typeof rowKey === 'function') {
    return rowKey(row, index)
  }
  const value = row[rowKey]
  if (typeof value === 'string' || typeof value === 'number') {
    return value
  }
  return index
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
            order === 'asc' ? 'text-primary' : 'text-on-surface-variant/45',
          )}
          viewBox="0 0 12 8"
          fill="currentColor"
        >
          <path d="M6 1 11 7H1L6 1Z" />
        </svg>
        <svg
          className={cn(
            'h-2.5 w-2.5 -mt-0.5',
            order === 'desc' ? 'text-primary' : 'text-on-surface-variant/45',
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
 * MD3 data table supporting typed columns, custom cell renderers, client/remote sorting,
 * multi-row checkbox selection, sticky headers, loading overlay, empty state, and pagination slot.
 */
export function DataTable<T extends Record<string, unknown> = Record<string, unknown>>({
  columns,
  data,
  rowKey = 'id' as keyof T & string,
  selectable = false,
  selectedRowKeys: selectedRowKeysProp,
  defaultSelectedRowKeys = EMPTY_KEYS,
  onSelectedRowKeysChange,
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
  loading = false,
  emptyText,
  bordered = false,
  striped = false,
  hoverable = true,
  size = 'normal',
  elevation = true,
  pagination,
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

  const sortableColumnMap = new Map<string, DataTableColumn<T>>()
  for (const col of columns) {
    if (col.sortable) {
      sortableColumnMap.set(col.key, col)
    }
  }

  const applicableSorters = activeSorters.filter((sorter) => sortableColumnMap.has(sorter.key))
  const displayedData: readonly T[] =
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

  const rowKeys = displayedData.map((row, idx) => resolveRowKey(row, idx, rowKey))
  const selectedKeySet = new Set(selectedKeys)
  const selectedCountInView = rowKeys.filter((k) => selectedKeySet.has(k)).length
  const allSelected = rowKeys.length > 0 && selectedCountInView === rowKeys.length
  const someSelected = selectedCountInView > 0 && !allSelected

  // Compute sticky left/right offsets for fixed columns
  const fixedLeftOffsets = new Map<string, number>()
  const fixedRightOffsets = new Map<string, number>()
  let lastFixedLeftKey: string | undefined
  let firstFixedRightKey: string | undefined
  let leftAcc = selectable ? SELECTION_COL_WIDTH : 0
  for (const col of columns) {
    if (col.fixed === 'left') {
      fixedLeftOffsets.set(col.key, leftAcc)
      leftAcc += parseNumericWidth(col.width)
      lastFixedLeftKey = col.key
    }
  }
  let rightAcc = 0
  for (let i = columns.length - 1; i >= 0; i -= 1) {
    const col = columns[i]
    if (col.fixed === 'right') {
      fixedRightOffsets.set(col.key, rightAcc)
      rightAcc += parseNumericWidth(col.width)
      firstFixedRightKey = col.key
    }
  }

  function emitSelection(nextKeys: (string | number)[]): void {
    const nextKeySet = new Set(nextKeys)
    const nextRows = data.filter((row, idx) => nextKeySet.has(resolveRowKey(row, idx, rowKey)))
    setSelectedKeys(nextKeys)
    onSelectedRowKeysChange?.(nextKeys, nextRows)
  }

  function handleToggleAll(checked: boolean): void {
    if (checked) {
      const merged = new Set<string | number>(selectedKeys)
      for (const k of rowKeys) {
        merged.add(k)
      }
      emitSelection(Array.from(merged))
    } else {
      const viewSet = new Set(rowKeys)
      emitSelection(selectedKeys.filter((k) => !viewSet.has(k)))
    }
  }

  function handleToggleRow(key: string | number, checked: boolean): void {
    if (checked) {
      if (selectedKeySet.has(key)) {
        return
      }
      emitSelection([...selectedKeys, key])
    } else {
      emitSelection(selectedKeys.filter((k) => k !== key))
    }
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

  const effectiveFixedHeader = fixedHeader || height !== undefined
  const styles = getDataTableStyles({
    size,
    tableLayout,
    bordered,
    fixedHeader: effectiveFixedHeader,
    hoverable,
    striped,
    clickable: Boolean(onRowClick),
  })
  const elevationClass = formatElevation(elevation, 1)
  const wrapperStyle: CSSProperties | undefined =
    height !== undefined ? { maxHeight: toSizeUnit(height) } : undefined
  const colSpan = columns.length + (selectable ? 1 : 0)
  const hasFixedLeft = fixedLeftOffsets.size > 0

  return (
    <div
      {...rest}
      ref={ref}
      style={style}
      data-table-layout={tableLayout}
      data-sort-mode={sortMode}
      aria-busy={loading || undefined}
      className={cn(styles.root, elevationClass, classNames?.root, className)}
    >
      <div className={cn(styles.wrapper, classNames?.wrapper)} style={wrapperStyle}>
        <table className={cn(styles.table, classNames?.table)}>
          <thead className={cn(styles.thead, classNames?.header)}>
            <tr className={styles.headerRow}>
              {selectable && (
                <th
                  className={cn(
                    styles.headerCell,
                    styles.selectionCell,
                    hasFixedLeft && 'sticky left-0 z-[15] bg-surface-container',
                  )}
                >
                  <Checkbox
                    size="small"
                    aria-label="Select all rows"
                    checked={allSelected}
                    indeterminate={someSelected}
                    disabled={displayedData.length === 0}
                    onCheckedChange={handleToggleAll}
                  />
                </th>
              )}
              {columns.map((column) => {
                const align: DataTableAlign = column.align ?? 'left'
                const sorterIndex = activeSorters.findIndex((sorter) => sorter.key === column.key)
                const sortOrder = sorterIndex >= 0 ? activeSorters[sorterIndex].order : undefined
                const showPriority =
                  sortMode === 'multiple' && activeSorters.length > 1 && sorterIndex >= 0
                const leftOffset = fixedLeftOffsets.get(column.key)
                const rightOffset = fixedRightOffsets.get(column.key)
                const cellStyle: CSSProperties | undefined =
                  column.width !== undefined ||
                  column.minWidth !== undefined ||
                  leftOffset !== undefined ||
                  rightOffset !== undefined
                    ? {
                        width: toSizeUnit(column.width),
                        minWidth: toSizeUnit(column.minWidth),
                        left: leftOffset !== undefined ? `${leftOffset}px` : undefined,
                        right: rightOffset !== undefined ? `${rightOffset}px` : undefined,
                      }
                    : undefined

                return (
                  <th
                    key={column.key}
                    style={cellStyle}
                    aria-sort={
                      column.sortable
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
                      (leftOffset !== undefined || rightOffset !== undefined) &&
                        'sticky z-[15] bg-surface-container',
                      column.key === lastFixedLeftKey && 'shadow-[2px_0_6px_-2px_rgba(0,0,0,0.08)]',
                      column.key === firstFixedRightKey &&
                        'shadow-[-2px_0_6px_-2px_rgba(0,0,0,0.08)]',
                    )}
                  >
                    {column.sortable ? (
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
                  </th>
                )
              })}
            </tr>
          </thead>

          <tbody className={cn(styles.body, classNames?.body)}>
            {displayedData.length === 0 ? (
              <tr>
                <td colSpan={colSpan} className={cn(styles.empty, classNames?.empty)}>
                  {emptyText ?? locale.dataTableEmptyText}
                </td>
              </tr>
            ) : (
              displayedData.map((row, rowIndex) => {
                const key = rowKeys[rowIndex]
                const isSelected = selectedKeySet.has(key)

                return (
                  <tr
                    key={key}
                    data-selected={isSelected ? '' : undefined}
                    onClick={onRowClick ? () => onRowClick(row, rowIndex) : undefined}
                    className={cn(
                      styles.row,
                      isSelected && 'bg-primary-container/25',
                      classNames?.row,
                    )}
                  >
                    {selectable && (
                      <td
                        className={cn(
                          styles.cell,
                          styles.selectionCell,
                          hasFixedLeft && 'sticky left-0 z-[5] bg-surface-container-low',
                          classNames?.cell,
                        )}
                        onClick={(event) => event.stopPropagation()}
                      >
                        <Checkbox
                          size="small"
                          aria-label={`Select row ${rowIndex + 1}`}
                          checked={isSelected}
                          onCheckedChange={(checked) => handleToggleRow(key, checked)}
                        />
                      </td>
                    )}
                    {columns.map((column) => {
                      const align: DataTableAlign = column.align ?? 'left'
                      const field = column.dataIndex ?? column.key
                      const value = row[field]
                      const content: ReactNode = column.render
                        ? column.render(value, row, rowIndex)
                        : (value as ReactNode)
                      const leftOffset = fixedLeftOffsets.get(column.key)
                      const rightOffset = fixedRightOffsets.get(column.key)
                      const tdStyle: CSSProperties | undefined =
                        leftOffset !== undefined || rightOffset !== undefined
                          ? {
                              left: leftOffset !== undefined ? `${leftOffset}px` : undefined,
                              right: rightOffset !== undefined ? `${rightOffset}px` : undefined,
                            }
                          : undefined

                      return (
                        <td
                          key={column.key}
                          style={tdStyle}
                          className={cn(
                            styles.cell,
                            ALIGN_CLASS[align],
                            (leftOffset !== undefined || rightOffset !== undefined) &&
                              'sticky z-[5] bg-surface-container-low',
                            column.key === lastFixedLeftKey &&
                              'shadow-[2px_0_6px_-2px_rgba(0,0,0,0.08)]',
                            column.key === firstFixedRightKey &&
                              'shadow-[-2px_0_6px_-2px_rgba(0,0,0,0.08)]',
                            classNames?.cell,
                          )}
                        >
                          {content}
                        </td>
                      )
                    })}
                  </tr>
                )
              })
            )}
          </tbody>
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

      {pagination !== undefined && pagination !== null && pagination !== false && (
        <div className={cn(styles.pagination, classNames?.pagination)}>{pagination}</div>
      )}
    </div>
  )
}
