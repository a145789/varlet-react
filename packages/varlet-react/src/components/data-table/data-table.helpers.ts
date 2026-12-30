import type { ReactNode } from 'react'
import type {
  DataTableCellSpan,
  DataTableColumn,
  DataTableColumnFixed,
  DataTableExpandColumn,
  DataTableFieldColumn,
  DataTableSelectionColumn,
  DataTableSummary,
  DataTableSummaryCell,
} from './data-table'

export interface CellSpanMatrix {
  isCovered: (rowIndex: number, columnIndex: number) => boolean
  cover: (rowIndex: number, columnIndex: number, rowSpan: number, colSpan: number) => void
}

export function createCellSpanMatrix(rowCount: number, columnCount: number): CellSpanMatrix {
  const rawMatrix: boolean[][] = Array.from({ length: rowCount }, () =>
    Array<boolean>(columnCount).fill(false),
  )

  return {
    isCovered: (rowIndex, columnIndex) => rawMatrix[rowIndex][columnIndex],
    cover: (rowIndex, columnIndex, rowSpan, colSpan) => {
      for (let r = 0; r < rowSpan; r += 1) {
        for (let c = 0; c < colSpan; c += 1) {
          if (r === 0 && c === 0) {
            continue
          }
          rawMatrix[rowIndex + r][columnIndex + c] = true
        }
      }
    },
  }
}

export function resolveSpan<Context>(
  span: DataTableCellSpan<never> | number | ((context: Context) => number) | undefined,
  maxSpan: number,
  context?: Context,
): number {
  const raw =
    span === undefined
      ? 1
      : typeof span === 'function'
        ? (span as (ctx: Context) => number)(context as Context)
        : span
  const floored = Math.floor(raw)
  if (!Number.isFinite(floored) || floored <= 0) {
    return 0
  }
  return Math.min(maxSpan, Math.max(1, floored))
}

export function parsePx(width: string | number | undefined): number | undefined {
  if (typeof width === 'number' && Number.isFinite(width)) {
    return width
  }
  if (typeof width === 'string') {
    const match = /^(-?\d+(?:\.\d+)?)(?:px)?$/i.exec(width.trim())
    if (match) {
      return Number(match[1])
    }
  }
  return undefined
}

export function clampWidth(width: number, minWidth?: number, maxWidth?: number): number {
  const min = minWidth ?? 0
  const max = maxWidth ?? Number.POSITIVE_INFINITY
  return Math.min(max, Math.max(min, width))
}

export function getColumnId<T extends Record<string, unknown>>(
  column: DataTableColumn<T>,
  columnIndex: number,
): string {
  return `${column.key ?? column.type ?? 'column'}-${columnIndex}`
}

export function getColumnMinWidth<T extends Record<string, unknown>>(
  column: DataTableColumn<T>,
): number | undefined {
  const minWidth = parsePx(column.minWidth)
  if (minWidth === undefined) {
    return undefined
  }
  const maxWidth = parsePx(column.maxWidth)
  if (maxWidth === undefined) {
    return minWidth
  }
  return Math.min(minWidth, maxWidth)
}

export function getColumnMaxWidth<T extends Record<string, unknown>>(
  column: DataTableColumn<T>,
): number | undefined {
  return parsePx(column.maxWidth)
}

export function isSelectionColumn<T extends Record<string, unknown>>(
  column: DataTableColumn<T>,
): column is DataTableSelectionColumn<T> {
  return column.type === 'selection'
}

export function isExpandColumn<T extends Record<string, unknown>>(
  column: DataTableColumn<T>,
): column is DataTableExpandColumn<T> {
  return column.type === 'expand'
}

export function isGroupColumn<T extends Record<string, unknown>>(
  column: DataTableColumn<T>,
): column is DataTableFieldColumn<T> & { children: readonly DataTableColumn<T>[] } {
  return 'children' in column && Array.isArray(column.children) && column.children.length > 0
}

export function flattenLeafColumns<T extends Record<string, unknown>>(
  columns: readonly DataTableColumn<T>[],
): DataTableColumn<T>[] {
  return columns.flatMap((column) =>
    isGroupColumn(column) ? flattenLeafColumns(column.children) : [column],
  )
}

function getColumnsMaxDepth<T extends Record<string, unknown>>(
  columns: readonly DataTableColumn<T>[],
): number {
  if (columns.length === 0) {
    return 0
  }
  return Math.max(
    ...columns.map((column) =>
      isGroupColumn(column) ? 1 + getColumnsMaxDepth(column.children) : 1,
    ),
  )
}

function resolveHeaderCellFixed<T extends Record<string, unknown>>(
  columns: readonly DataTableColumn<T>[],
): DataTableColumnFixed | undefined {
  if (columns.length === 0) {
    return undefined
  }
  if (columns.every((column) => column.fixed === 'left')) {
    return 'left'
  }
  if (columns.every((column) => column.fixed === 'right')) {
    return 'right'
  }
  return undefined
}

export interface DataTableHeaderCell<T extends Record<string, unknown>> {
  key: string
  column: DataTableColumn<T>
  startLeafColumnIndex: number
  endLeafColumnIndex: number
  colSpan?: number
  rowSpan?: number
  fixed?: DataTableColumnFixed
  isLeaf: boolean
}

export function buildHeaderRows<T extends Record<string, unknown>>(
  rawColumns: readonly DataTableColumn<T>[],
  leafColumns: readonly DataTableColumn<T>[],
): DataTableHeaderCell<T>[][] {
  const rows: DataTableHeaderCell<T>[][] = []
  const maxDepth = getColumnsMaxDepth(rawColumns)
  let nextLeafColumnIndex = 0

  function buildRows(columns: readonly DataTableColumn<T>[], rowIndex: number): number {
    if (!rows[rowIndex]) {
      rows[rowIndex] = []
    }
    const headerRow = rows[rowIndex]
    const leafRangeStart = nextLeafColumnIndex
    const leafRangeEnd = leafRangeStart + flattenLeafColumns(columns).length - 1
    let coveredUntilLeafColumnIndex = leafRangeStart
    let visibleLeafColSpan = 0

    columns.forEach((column, columnIndex) => {
      if (isGroupColumn(column)) {
        const startLeafColumnIndex = nextLeafColumnIndex
        const colSpan = buildRows(column.children, rowIndex + 1)
        const endLeafColumnIndex = nextLeafColumnIndex - 1

        if (colSpan > 0) {
          headerRow.push({
            key: `${column.key ?? 'group'}-header-${rowIndex}-${columnIndex}`,
            column,
            colSpan,
            startLeafColumnIndex,
            endLeafColumnIndex,
            fixed: resolveHeaderCellFixed(
              leafColumns.slice(startLeafColumnIndex, endLeafColumnIndex + 1),
            ),
            isLeaf: false,
          })
          visibleLeafColSpan += colSpan
        }
        return
      }

      if (nextLeafColumnIndex < coveredUntilLeafColumnIndex) {
        nextLeafColumnIndex += 1
        return
      }

      const startLeafColumnIndex = nextLeafColumnIndex
      const maxColSpan = leafRangeEnd - startLeafColumnIndex + 1
      const colSpan = resolveSpan(column.titleColSpan, maxColSpan)
      nextLeafColumnIndex += 1

      if (colSpan === 0) {
        return
      }

      if (colSpan > 1) {
        coveredUntilLeafColumnIndex = nextLeafColumnIndex - 1 + colSpan
      }

      const rowSpan = maxDepth - rowIndex
      headerRow.push({
        key: `${column.key ?? column.type ?? 'col'}-header-${rowIndex}-${startLeafColumnIndex}`,
        column,
        colSpan: colSpan > 1 ? colSpan : undefined,
        rowSpan: rowSpan > 1 ? rowSpan : undefined,
        startLeafColumnIndex,
        endLeafColumnIndex: startLeafColumnIndex + colSpan - 1,
        fixed: resolveHeaderCellFixed(
          leafColumns.slice(startLeafColumnIndex, startLeafColumnIndex + colSpan),
        ),
        isLeaf: true,
      })

      visibleLeafColSpan += colSpan
    })

    return visibleLeafColSpan
  }

  buildRows(rawColumns, 0)
  return rows
}

export interface DataTableFlatRow<T extends Record<string, unknown>> {
  key: string | number
  row: T
  rowIndex: number
  level: number
  parentKey?: string | number
  expandable: boolean
  treeExpanded: boolean
}

export interface DataTableBodyCell<T extends Record<string, unknown>> {
  key: string
  columnIndex: number
  column: DataTableColumn<T>
  treeLevel?: number
  treeExpandable?: boolean
  treeExpanded?: boolean
  colSpan?: number
  rowSpan?: number
}

export interface DataTableBodyRow<T extends Record<string, unknown>> extends DataTableFlatRow<T> {
  expanded: boolean
  cells: DataTableBodyCell<T>[]
}

export interface DataTableTreeRowMeta<T extends Record<string, unknown>> {
  rowByKey: Map<string | number, DataTableFlatRow<T>>
  rowByObject: Map<T, DataTableFlatRow<T>>
  parentKeyByChild: Map<string | number, string | number>
}

export function getTreeChildren<T extends Record<string, unknown>>(
  row: T,
  childrenKey: string,
): T[] {
  const value = row[childrenKey]
  return Array.isArray(value) ? (value as T[]) : []
}

export function resolveRowKey<T extends Record<string, unknown>>(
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

export function collectExpandableTreeRowKeys<T extends Record<string, unknown>>(
  rows: readonly T[],
  childrenKey: string,
  rowKey: (keyof T & string) | ((row: T, index: number) => string | number),
): Set<string | number> {
  const keys = new Set<string | number>()
  let rowIndex = 0

  function visit(source: readonly T[]): void {
    for (const row of source) {
      const currentRowIndex = rowIndex
      rowIndex += 1
      const children = getTreeChildren(row, childrenKey)
      if (children.length > 0) {
        keys.add(resolveRowKey(row, currentRowIndex, rowKey))
        visit(children)
      }
    }
  }

  visit(rows)
  return keys
}

export function buildTreeData<T extends Record<string, unknown>>(
  sourceRows: readonly T[],
  tree: boolean,
  childrenKey: string,
  rowKey: (keyof T & string) | ((row: T, index: number) => string | number),
  expandedTreeRowKeySet: Set<string | number>,
): {
  allFlatRows: DataTableFlatRow<T>[]
  visibleFlatRows: DataTableFlatRow<T>[]
  meta: DataTableTreeRowMeta<T>
  hasAnyTreeChildren: boolean
} {
  if (!tree) {
    const flatRows: DataTableFlatRow<T>[] = sourceRows.map((row, rowIndex) => ({
      key: resolveRowKey(row, rowIndex, rowKey),
      row,
      rowIndex,
      level: 0,
      expandable: false,
      treeExpanded: true,
    }))
    const rowByKey = new Map<string | number, DataTableFlatRow<T>>()
    const rowByObject = new Map<T, DataTableFlatRow<T>>()
    for (const flatRow of flatRows) {
      rowByKey.set(flatRow.key, flatRow)
      rowByObject.set(flatRow.row, flatRow)
    }
    return {
      allFlatRows: flatRows,
      visibleFlatRows: flatRows,
      meta: { rowByKey, rowByObject, parentKeyByChild: new Map() },
      hasAnyTreeChildren: false,
    }
  }

  const allFlatRows: DataTableFlatRow<T>[] = []
  const visibleFlatRows: DataTableFlatRow<T>[] = []
  const rowByKey = new Map<string | number, DataTableFlatRow<T>>()
  const rowByObject = new Map<T, DataTableFlatRow<T>>()
  const parentKeyByChild = new Map<string | number, string | number>()
  let hasAnyTreeChildren = false
  let rowIndex = 0

  function visit(
    source: readonly T[],
    level: number,
    parentKey: string | number | undefined,
    visible: boolean,
  ): void {
    for (const row of source) {
      const currentRowIndex = rowIndex
      rowIndex += 1
      const key = resolveRowKey(row, currentRowIndex, rowKey)
      const children = getTreeChildren(row, childrenKey)
      const expandable = children.length > 0
      if (expandable) {
        hasAnyTreeChildren = true
      }
      const treeExpanded = !expandable || expandedTreeRowKeySet.has(key)

      const flatRow: DataTableFlatRow<T> = {
        key,
        row,
        rowIndex: currentRowIndex,
        level,
        parentKey,
        expandable,
        treeExpanded,
      }
      allFlatRows.push(flatRow)
      rowByKey.set(key, flatRow)
      rowByObject.set(row, flatRow)
      if (parentKey !== undefined) {
        parentKeyByChild.set(key, parentKey)
      }
      if (visible) {
        visibleFlatRows.push(flatRow)
      }
      if (children.length > 0) {
        visit(children, level + 1, key, visible && treeExpanded)
      }
    }
  }

  visit(sourceRows, 0, undefined, true)

  return {
    allFlatRows,
    visibleFlatRows,
    meta: { rowByKey, rowByObject, parentKeyByChild },
    hasAnyTreeChildren,
  }
}

export function buildBodyRows<T extends Record<string, unknown>>(
  visibleFlatRows: readonly DataTableFlatRow<T>[],
  leafColumns: readonly DataTableColumn<T>[],
  expandedRowKeySet: Set<string | number>,
  firstTreeColumnIndex: number,
): DataTableBodyRow<T>[] {
  const rowCount = visibleFlatRows.length
  const columnCount = leafColumns.length
  const matrix = createCellSpanMatrix(rowCount, columnCount)

  return visibleFlatRows.map((flatRow, visibleRowIndex) => {
    const cells: DataTableBodyCell<T>[] = []

    leafColumns.forEach((column, columnIndex) => {
      if (matrix.isCovered(visibleRowIndex, columnIndex)) {
        return
      }

      const context = { row: flatRow.row, rowIndex: flatRow.rowIndex }
      const maxColSpan = columnCount - columnIndex
      const maxRowSpan = rowCount - visibleRowIndex
      const colSpan = resolveSpan(column.colSpan, maxColSpan, context)
      const rowSpan = resolveSpan(column.rowSpan, maxRowSpan, context)

      if (colSpan === 0 || rowSpan === 0) {
        return
      }

      matrix.cover(visibleRowIndex, columnIndex, rowSpan, colSpan)

      const isTreeColumn = columnIndex === firstTreeColumnIndex
      cells.push({
        key: `${column.key ?? column.type ?? columnIndex}-${visibleRowIndex}-${columnIndex}`,
        columnIndex,
        column,
        treeLevel: isTreeColumn ? flatRow.level : undefined,
        treeExpandable: isTreeColumn ? flatRow.expandable : undefined,
        treeExpanded: isTreeColumn ? flatRow.treeExpanded : undefined,
        colSpan: colSpan > 1 ? colSpan : undefined,
        rowSpan: rowSpan > 1 ? rowSpan : undefined,
      })
    })

    return {
      ...flatRow,
      expanded: expandedRowKeySet.has(flatRow.key),
      cells,
    }
  })
}

export interface DataTableFootCell<T extends Record<string, unknown>> {
  key: string
  columnIndex: number
  column: DataTableColumn<T>
  value?: ReactNode
  colSpan?: number
  rowSpan?: number
}

export function buildFootRows<T extends Record<string, unknown>>(
  summary: DataTableSummary<T> | undefined,
  sourceRows: readonly T[],
  leafColumns: readonly DataTableColumn<T>[],
): DataTableFootCell<T>[][] {
  if (!summary) {
    return []
  }
  const result = summary({ data: [...sourceRows] })
  const summaryRecords: Record<string, DataTableSummaryCell | undefined>[] = Array.isArray(result)
    ? result
    : [result]
  const matrix = createCellSpanMatrix(summaryRecords.length, leafColumns.length)

  return summaryRecords.map((summaryRecord, rowIndex) =>
    leafColumns.flatMap((column, columnIndex) => {
      if (matrix.isCovered(rowIndex, columnIndex)) {
        return []
      }
      const key = column.key ?? column.type ?? String(columnIndex)
      const summaryCell = summaryRecord[key]
      const maxColSpan = leafColumns.length - columnIndex
      const maxRowSpan = summaryRecords.length - rowIndex
      const colSpan = resolveSpan(summaryCell?.colSpan, maxColSpan)
      const rowSpan = resolveSpan(summaryCell?.rowSpan, maxRowSpan)

      if (colSpan === 0 || rowSpan === 0) {
        return []
      }

      matrix.cover(rowIndex, columnIndex, rowSpan, colSpan)

      return [
        {
          key: `${rowIndex}-${key}`,
          columnIndex,
          column,
          value: summaryCell?.value,
          colSpan: colSpan > 1 ? colSpan : undefined,
          rowSpan: rowSpan > 1 ? rowSpan : undefined,
        },
      ]
    }),
  )
}

export interface TreeSelectionState {
  checked: boolean
  indeterminate: boolean
}

export function isRowSelectableForColumn<T extends Record<string, unknown>>(
  row: T,
  rowIndex: number,
  column: DataTableSelectionColumn<T> | undefined,
): boolean {
  if (!column || column.selectable === undefined || column.selectable === true) {
    return true
  }
  if (column.selectable === false) {
    return false
  }
  return column.selectable({ row, rowIndex })
}

export function computeTreeSelectionStates<T extends Record<string, unknown>>(
  sourceRows: readonly T[],
  selectionColumn: DataTableSelectionColumn<T> | undefined,
  cascadeSelectionEnabled: boolean,
  selectedKeySet: Set<string | number>,
  childrenKey: string,
  meta: DataTableTreeRowMeta<T>,
): Map<string | number, TreeSelectionState> {
  const states = new Map<string | number, TreeSelectionState>()
  if (!selectionColumn) {
    return states
  }

  function visit(row: T): { checked: boolean; indeterminate: boolean; selectable: boolean } {
    const flatRow = meta.rowByObject.get(row)
    if (!flatRow) {
      return { checked: false, indeterminate: false, selectable: false }
    }

    const children = getTreeChildren(row, childrenKey)
    const childStates = children.map(visit)
    const selectable = isRowSelectableForColumn(row, flatRow.rowIndex, selectionColumn)
    const selfChecked = selectedKeySet.has(flatRow.key)

    if (!cascadeSelectionEnabled || childStates.length === 0) {
      const state = { checked: selfChecked, indeterminate: false }
      states.set(flatRow.key, state)
      return { ...state, selectable }
    }

    const selectableChildren = childStates.filter((child) => child.selectable)
    const allChildrenChecked =
      selectableChildren.length > 0
        ? selectableChildren.every((child) => child.checked)
        : selfChecked
    const someChildrenSelected = selectableChildren.some(
      (child) => child.checked || child.indeterminate,
    )

    const state = {
      checked: selectable ? allChildrenChecked : false,
      indeterminate: selectableChildren.length > 0 && !allChildrenChecked && someChildrenSelected,
    }
    states.set(flatRow.key, state)
    return { ...state, selectable: selectable || selectableChildren.length > 0 }
  }

  for (const row of sourceRows) {
    visit(row)
  }

  return states
}

export function collectSelectableBranchKeys<T extends Record<string, unknown>>(
  row: T,
  selectionColumn: DataTableSelectionColumn<T>,
  childrenKey: string,
  meta: DataTableTreeRowMeta<T>,
): (string | number)[] {
  const keys: (string | number)[] = []

  function visit(currentRow: T): void {
    const flatRow = meta.rowByObject.get(currentRow)
    if (!flatRow) {
      return
    }
    if (isRowSelectableForColumn(currentRow, flatRow.rowIndex, selectionColumn)) {
      keys.push(flatRow.key)
    }
    for (const child of getTreeChildren(currentRow, childrenKey)) {
      visit(child)
    }
  }

  visit(row)
  return keys
}

export function syncAncestorSelection<T extends Record<string, unknown>>(
  nextKeys: Set<string | number>,
  startKey: string | number,
  selectionColumn: DataTableSelectionColumn<T>,
  childrenKey: string,
  meta: DataTableTreeRowMeta<T>,
): void {
  function shouldAncestorBeChecked(row: T): boolean {
    const flatRow = meta.rowByObject.get(row)
    if (!flatRow) {
      return false
    }
    const selectable = isRowSelectableForColumn(row, flatRow.rowIndex, selectionColumn)
    const children = getTreeChildren(row, childrenKey)
    if (children.length === 0) {
      return selectable ? nextKeys.has(flatRow.key) : true
    }
    return selectable && children.every(shouldAncestorBeChecked)
  }

  let parentKey = meta.parentKeyByChild.get(startKey)
  while (parentKey !== undefined) {
    const parentRow = meta.rowByKey.get(parentKey)
    if (!parentRow) {
      break
    }
    if (shouldAncestorBeChecked(parentRow.row)) {
      nextKeys.add(parentKey)
    } else {
      nextKeys.delete(parentKey)
    }
    parentKey = meta.parentKeyByChild.get(parentKey)
  }
}
