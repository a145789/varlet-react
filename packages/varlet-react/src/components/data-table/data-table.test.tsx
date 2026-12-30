import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { enUS } from '../../locale/en-US'
import { zhCN } from '../../locale/zh-CN'
import { VarletProvider } from '../../provider'
import { DataTable } from './index'
import type { DataTableColumn } from './index'

interface UserRow extends Record<string, unknown> {
  id: number
  name: string
  age: number
  role?: string
  note?: string
  children?: UserRow[]
}

const COLUMNS: DataTableColumn<UserRow>[] = [
  { key: 'name', title: 'Name', sortable: true },
  {
    key: 'age',
    title: 'Age',
    align: 'right',
    sortable: true,
    render: (value) => `${String(value)} yrs`,
  },
]

const DATA: UserRow[] = [
  { id: 1, name: 'Charlie', age: 30 },
  { id: 2, name: 'Alice', age: 24 },
  { id: 3, name: 'Bob', age: 28 },
]

describe('DataTable', () => {
  it('renders rows, headers, custom render output, and custom pagination ReactNode slot', () => {
    render(
      <DataTable columns={COLUMNS} data={DATA} pagination={<div data-testid="pager">Pager</div>} />,
    )

    expect(screen.getByText('Charlie')).toBeInTheDocument()
    expect(screen.getByText('24 yrs')).toBeInTheDocument()
    expect(screen.getByTestId('pager')).toBeInTheDocument()
  })

  it('cycles client-side sorting asc -> desc -> null', () => {
    const onSortChange = vi.fn()
    render(<DataTable columns={COLUMNS} data={DATA} onSortChange={onSortChange} />)

    const ageHeaderBtn = screen.getByRole('button', { name: 'Age' })
    fireEvent.click(ageHeaderBtn)
    expect(onSortChange).toHaveBeenLastCalledWith({ key: 'age', order: 'asc' })

    let rows = screen.getAllByRole('row')
    expect(rows[1]).toHaveTextContent('Alice')

    fireEvent.click(ageHeaderBtn)
    expect(onSortChange).toHaveBeenLastCalledWith({ key: 'age', order: 'desc' })
    rows = screen.getAllByRole('row')
    expect(rows[1]).toHaveTextContent('Charlie')

    fireEvent.click(ageHeaderBtn)
    expect(onSortChange).toHaveBeenLastCalledWith(null)
  })

  it('uses zero radius and mapped MD3 tokens for surfaces, cells, sorting, and fixed columns', () => {
    const fixedColumns: DataTableColumn<UserRow>[] = [
      { key: 'name', title: 'Name', fixed: 'left', sortable: true, width: 120 },
      { key: 'age', title: 'Age', fixed: 'right', width: 80 },
    ]
    const { container, rerender } = render(
      <DataTable columns={fixedColumns} data={DATA} surface="low" />,
    )

    const root = container.firstChild as HTMLElement
    expect(root).toHaveClass('rounded-none', 'bg-[var(--data-table-surface-low-background)]')
    expect(root).not.toHaveClass('rounded-xl')

    const thead = container.querySelector('thead') as HTMLElement
    expect(thead).toHaveClass('bg-[var(--data-table-surface-low-background)]')

    const headerCells = screen.getAllByRole('columnheader')
    for (const headerCell of headerCells) {
      expect(headerCell).toHaveClass('text-[var(--data-table-header-cell-text-color)]')
    }
    expect(headerCells[0]).toHaveClass(
      'shadow-[2px_0_6px_-2px_var(--data-table-fixed-shadow-color)]',
    )
    expect(headerCells[1]).toHaveClass(
      'shadow-[-2px_0_6px_-2px_var(--data-table-fixed-shadow-color)]',
    )

    const sortButton = screen.getByRole('button', { name: 'Name' })
    expect(sortButton).toHaveClass(
      'text-[var(--data-table-sort-trigger-color)]',
      'hover:bg-[var(--data-table-sort-trigger-hover-background)]',
      'focus-visible:bg-[var(--data-table-sort-trigger-hover-background)]',
    )

    for (const cell of screen.getAllByRole('cell')) {
      expect(cell).toHaveClass('text-[var(--data-table-body-cell-text-color)]')
    }

    rerender(<DataTable columns={fixedColumns} data={DATA} plain />)
    expect(container.firstChild).toHaveClass('rounded-none', 'bg-transparent')
    const firstBodyRow = screen.getAllByRole('row')[1] as HTMLElement
    expect(firstBodyRow).toHaveClass('hover:bg-[var(--data-table-plain-row-hover-background)]')
  })

  it('supports selectable checkboxes including select-all', () => {
    const onSelectedRowKeysChange = vi.fn()
    render(
      <DataTable
        columns={COLUMNS}
        data={DATA}
        selectable
        onSelectedRowKeysChange={onSelectedRowKeysChange}
      />,
    )

    fireEvent.click(screen.getByRole('checkbox', { name: 'Select row 1' }))
    expect(onSelectedRowKeysChange).toHaveBeenLastCalledWith([1], [DATA[0]])

    fireEvent.click(screen.getByRole('checkbox', { name: 'Select all rows' }))
    expect(onSelectedRowKeysChange).toHaveBeenLastCalledWith([1, 2, 3], DATA)
  })

  it('uses localized empty text and displays loading overlay', () => {
    const { rerender } = render(
      <VarletProvider locale={enUS}>
        <DataTable columns={COLUMNS} data={[]} />
      </VarletProvider>,
    )
    expect(screen.getByText('No Data')).toBeInTheDocument()

    rerender(
      <VarletProvider locale={zhCN}>
        <DataTable columns={COLUMNS} data={DATA} loading />
      </VarletProvider>,
    )
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument()
  })

  it('supports tableLayout auto and fixed plus fixed left/right columns', () => {
    const fixedColumns: DataTableColumn<UserRow>[] = [
      { key: 'name', title: 'Name', fixed: 'left', width: 120 },
      { key: 'age', title: 'Age', fixed: 'right', width: 80 },
    ]
    const { container, rerender } = render(
      <DataTable columns={fixedColumns} data={DATA} tableLayout="fixed" />,
    )

    expect(container.firstChild).toHaveAttribute('data-table-layout', 'fixed')
    expect(container.querySelector('table')).toHaveClass('table-fixed')
    const headerCells = screen.getAllByRole('columnheader')
    expect(headerCells[0]).toHaveClass('sticky')
    expect(headerCells[1]).toHaveClass('sticky')

    rerender(<DataTable columns={fixedColumns} data={DATA} tableLayout="auto" />)
    expect(container.firstChild).toHaveAttribute('data-table-layout', 'auto')
    expect(container.querySelector('table')).toHaveClass('table-auto')
  })

  it('supports multiple sortMode preserving priority order', () => {
    const multiData: UserRow[] = [
      { id: 1, name: 'Bob', age: 30 },
      { id: 2, name: 'Alice', age: 24 },
      { id: 3, name: 'Alice', age: 32 },
    ]
    const onSortersChange = vi.fn()
    render(
      <DataTable
        columns={COLUMNS}
        data={multiData}
        sortMode="multiple"
        onSortersChange={onSortersChange}
      />,
    )

    const nameBtn = screen.getByRole('button', { name: 'Name' })
    const ageBtn = screen.getByRole('button', { name: 'Age' })

    fireEvent.click(nameBtn)
    expect(onSortersChange).toHaveBeenLastCalledWith([{ key: 'name', order: 'asc' }])

    fireEvent.click(ageBtn)
    expect(onSortersChange).toHaveBeenLastCalledWith([
      { key: 'name', order: 'asc' },
      { key: 'age', order: 'asc' },
    ])

    let rows = screen.getAllByRole('row')
    expect(rows[1]).toHaveTextContent('Alice')
    expect(rows[1]).toHaveTextContent('24 yrs')
    expect(rows[2]).toHaveTextContent('Alice')
    expect(rows[2]).toHaveTextContent('32 yrs')

    fireEvent.click(ageBtn)
    expect(onSortersChange).toHaveBeenLastCalledWith([
      { key: 'name', order: 'asc' },
      { key: 'age', order: 'desc' },
    ])

    rows = screen.getAllByRole('row')
    expect(rows[1]).toHaveTextContent('32 yrs')
    expect(rows[2]).toHaveTextContent('24 yrs')

    fireEvent.click(ageBtn)
    expect(onSortersChange).toHaveBeenLastCalledWith([{ key: 'name', order: 'asc' }])
  })

  it('renders tree rows with expand/collapse and custom childrenKey', () => {
    interface CustomTreeRow extends Record<string, unknown> {
      id: number
      name: string
      age: number
      items?: CustomTreeRow[]
    }
    const treeData: CustomTreeRow[] = [
      {
        id: 1,
        name: 'Engineering',
        age: 30,
        items: [
          { id: 11, name: 'Frontend', age: 25 },
          { id: 12, name: 'Backend', age: 28 },
        ],
      },
      { id: 2, name: 'Design', age: 27 },
    ]
    const onExpandedTreeRowKeysChange = vi.fn()
    const treeCols: DataTableColumn<CustomTreeRow>[] = [
      { key: 'name', title: 'Team' },
      { key: 'age', title: 'Avg Age' },
    ]

    render(
      <DataTable
        columns={treeCols}
        data={treeData}
        tree
        childrenKey="items"
        onExpandedTreeRowKeysChange={onExpandedTreeRowKeysChange}
      />,
    )

    expect(screen.getByText('Engineering')).toBeInTheDocument()
    expect(screen.queryByText('Frontend')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Expand tree row' }))
    expect(onExpandedTreeRowKeysChange).toHaveBeenLastCalledWith([1])
    expect(screen.getByText('Frontend')).toBeInTheDocument()
    expect(screen.getByText('Backend')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Collapse tree row' }))
    expect(onExpandedTreeRowKeysChange).toHaveBeenLastCalledWith([])
    expect(screen.queryByText('Frontend')).not.toBeInTheDocument()
  })

  it('supports cascade and non-cascade selection in tree mode', () => {
    const treeData: UserRow[] = [
      {
        id: 1,
        name: 'Parent',
        age: 40,
        children: [
          { id: 11, name: 'Child A', age: 10 },
          { id: 12, name: 'Child B', age: 12 },
        ],
      },
    ]
    const cols: DataTableColumn<UserRow>[] = [{ type: 'selection' }, { key: 'name', title: 'Name' }]
    const onCascadeChange = vi.fn()

    const { rerender } = render(
      <DataTable
        columns={cols}
        data={treeData}
        tree
        defaultExpandedTreeRowKeys={[1]}
        onSelectedRowKeysChange={onCascadeChange}
      />,
    )

    // Checking parent cascades to all children
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select row 1' }))
    expect(onCascadeChange).toHaveBeenLastCalledWith(
      [1, 11, 12],
      [treeData[0], treeData[0].children![0], treeData[0].children![1]],
    )

    // Unchecking one child clears parent key and sets parent indeterminate
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select row 2' }))
    expect(onCascadeChange).toHaveBeenLastCalledWith([12], [treeData[0].children![1]])
    expect(screen.getByRole('checkbox', { name: 'Select row 1' })).toHaveAttribute(
      'aria-checked',
      'mixed',
    )

    // Non-cascade mode only toggles clicked row
    const onIndependentChange = vi.fn()
    rerender(
      <DataTable
        columns={cols}
        data={treeData}
        tree
        cascade={false}
        defaultExpandedTreeRowKeys={[1]}
        selectedRowKeys={[]}
        onSelectedRowKeysChange={onIndependentChange}
      />,
    )
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select row 1' }))
    expect(onIndependentChange).toHaveBeenLastCalledWith([1], [treeData[0]])
  })

  it('supports expandable detail rows with expandable predicate', () => {
    const rows: UserRow[] = [
      { id: 1, name: 'Charlie', age: 30, note: 'Team Lead' },
      { id: 2, name: 'Alice', age: 24, note: 'Hidden' },
    ]
    const onExpandedRowKeysChange = vi.fn()
    const expandColumns: DataTableColumn<UserRow>[] = [
      {
        type: 'expand',
        expandable: ({ row }) => row.id === 1,
        renderExpand: ({ row }) => <div data-testid="detail">{row.note}</div>,
      },
      { key: 'name', title: 'Name' },
    ]

    render(
      <DataTable
        columns={expandColumns}
        data={rows}
        onExpandedRowKeysChange={onExpandedRowKeysChange}
      />,
    )

    // Only row 1 has an expand button
    const expandButtons = screen.getAllByRole('button', { name: 'Expand row' })
    expect(expandButtons).toHaveLength(1)

    fireEvent.click(expandButtons[0])
    expect(onExpandedRowKeysChange).toHaveBeenLastCalledWith([1])
    expect(screen.getByTestId('detail')).toHaveTextContent('Team Lead')

    fireEvent.click(screen.getByRole('button', { name: 'Collapse row' }))
    expect(onExpandedRowKeysChange).toHaveBeenLastCalledWith([])
    expect(screen.queryByTestId('detail')).not.toBeInTheDocument()
  })

  it('supports single-row radio selection and per-row selectable predicate', () => {
    const onSelectedRowKeysChange = vi.fn()
    const selectionCols: DataTableColumn<UserRow>[] = [
      {
        type: 'selection',
        multiple: false,
        selectable: ({ row }) => row.id !== 2,
      },
      { key: 'name', title: 'Name' },
    ]

    render(
      <DataTable
        columns={selectionCols}
        data={DATA}
        onSelectedRowKeysChange={onSelectedRowKeysChange}
      />,
    )

    // No select-all checkbox in single-select mode
    expect(screen.queryByRole('checkbox', { name: 'Select all rows' })).not.toBeInTheDocument()

    const radios = screen.getAllByRole('radio')
    expect(radios).toHaveLength(3)
    expect(radios[1]).toBeDisabled()

    fireEvent.click(radios[0])
    expect(onSelectedRowKeysChange).toHaveBeenLastCalledWith([1], [DATA[0]])
    expect(radios[0]).toHaveAttribute('aria-checked', 'true')

    fireEvent.click(radios[2])
    expect(onSelectedRowKeysChange).toHaveBeenLastCalledWith([3], [DATA[2]])
    expect(radios[0]).toHaveAttribute('aria-checked', 'false')
    expect(radios[2]).toHaveAttribute('aria-checked', 'true')

    // Clicking selected radio again deselects it
    fireEvent.click(radios[2])
    expect(onSelectedRowKeysChange).toHaveBeenLastCalledWith([], [])
  })

  it('renders multi-level grouped headers, titleColSpan, and titleAlign', () => {
    const groupedCols: DataTableColumn<UserRow>[] = [
      { key: 'name', title: 'Name', titleAlign: 'center', sortable: true },
      {
        key: 'details',
        title: 'Details',
        titleAlign: 'center',
        children: [
          { key: 'age', title: 'Age', titleColSpan: 2, sortable: true },
          { key: 'role', title: 'Role' },
        ],
      },
    ]
    const rows: UserRow[] = [{ id: 1, name: 'Alice', age: 24, role: 'Engineer' }]

    const { container } = render(<DataTable columns={groupedCols} data={rows} />)
    const headerRows = container.querySelectorAll('thead tr')
    expect(headerRows).toHaveLength(2)

    const nameTh = within(headerRows[0] as HTMLElement).getByRole('columnheader', { name: 'Name' })
    expect(nameTh).toHaveAttribute('rowspan', '2')
    expect(nameTh).toHaveClass('text-center')

    const detailsTh = within(headerRows[0] as HTMLElement).getByRole('columnheader', {
      name: 'Details',
    })
    expect(detailsTh).toHaveAttribute('colspan', '2')

    const ageTh = within(headerRows[1] as HTMLElement).getByRole('columnheader', { name: 'Age' })
    expect(ageTh).toHaveAttribute('colspan', '2')
    // Role header cell was covered by Age's titleColSpan=2
    expect(
      within(headerRows[1] as HTMLElement).queryByRole('columnheader', { name: 'Role' }),
    ).not.toBeInTheDocument()
  })

  it('supports body cell colSpan, rowSpan, cellProps, and maxWidth', () => {
    const spanCols: DataTableColumn<UserRow>[] = [
      {
        key: 'name',
        title: 'Name',
        maxWidth: 160,
        rowSpan: ({ rowIndex }) => (rowIndex === 0 ? 2 : 1),
        cellProps: ({ rowIndex }) => ({
          'data-testid': `name-cell-${rowIndex}`,
          className: 'font-bold',
        }),
      },
      {
        key: 'age',
        title: 'Age',
        colSpan: ({ rowIndex }) => (rowIndex === 2 ? 2 : 1),
      },
      { key: 'role', title: 'Role' },
    ]
    const rows: UserRow[] = [
      { id: 1, name: 'Alice', age: 24, role: 'FE' },
      { id: 2, name: 'Alice', age: 25, role: 'BE' },
      { id: 3, name: 'Bob', age: 30, role: 'PM' },
    ]

    const { container } = render(<DataTable columns={spanCols} data={rows} />)
    const bodyRows = container.querySelectorAll('tbody tr')

    const firstCell = screen.getByTestId('name-cell-0')
    expect(firstCell).toHaveAttribute('rowspan', '2')
    expect(firstCell).toHaveClass('font-bold')
    expect(firstCell).toHaveStyle({ maxWidth: '160px' })

    // Second row's name cell is covered by row 0's rowSpan=2
    expect(screen.queryByTestId('name-cell-1')).not.toBeInTheDocument()
    expect(bodyRows[1].querySelectorAll('td')).toHaveLength(2)

    // Third row's age cell spans 2 columns, covering role
    const thirdRowCells = bodyRows[2].querySelectorAll('td')
    expect(thirdRowCells).toHaveLength(2)
    expect(thirdRowCells[1]).toHaveAttribute('colspan', '2')
  })

  it('renders single and multiple summary rows in tfoot with colSpan and rowSpan', () => {
    const { container, rerender } = render(
      <DataTable
        columns={COLUMNS}
        data={DATA}
        summary={({ data }) => ({
          name: { value: 'Total' },
          age: { value: data.reduce((acc, r) => acc + r.age, 0) },
        })}
      />,
    )

    const tfoot = container.querySelector('tfoot')
    expect(tfoot).toBeInTheDocument()
    expect(tfoot).toHaveTextContent('Total')
    expect(tfoot).toHaveTextContent('82')

    rerender(
      <DataTable
        columns={COLUMNS}
        data={DATA}
        summary={() => [
          { name: { value: 'Summary Row 1', colSpan: 2 } },
          { name: { value: 'Count' }, age: { value: 3 } },
        ]}
      />,
    )
    const footRows = container.querySelectorAll('tfoot tr')
    expect(footRows).toHaveLength(2)
    expect(footRows[0].querySelector('td')).toHaveAttribute('colspan', '2')
    expect(footRows[1]).toHaveTextContent('Count')
    expect(footRows[1]).toHaveTextContent('3')
  })

  it('applies rowProps, rowClass, and composes onRowClick', () => {
    const onRowClick = vi.fn()
    const rowPropClick = vi.fn()
    const { container } = render(
      <DataTable
        columns={COLUMNS}
        data={DATA}
        rowClass={({ row }) => (row.id === 2 ? 'highlight-row' : undefined)}
        rowProps={({ row }) => ({
          'data-row-id': String(row.id),
          onClick: row.id === 2 ? rowPropClick : undefined,
        })}
        onRowClick={onRowClick}
      />,
    )

    const bodyRows = container.querySelectorAll('tbody tr')
    expect(bodyRows[1]).toHaveClass('highlight-row')
    expect(bodyRows[1]).toHaveAttribute('data-row-id', '2')

    fireEvent.click(bodyRows[1])
    expect(rowPropClick).toHaveBeenCalledTimes(1)
    expect(onRowClick).toHaveBeenCalledWith(DATA[1], 1)
  })

  it('supports cellBordered distinct from bordered, plus plain, surface, scrollX, and maxHeight', () => {
    const { container, rerender } = render(
      <DataTable columns={COLUMNS} data={DATA} bordered cellBordered={false} />,
    )
    expect(container.firstChild).toHaveAttribute('data-bordered', '')
    expect(container.firstChild).not.toHaveAttribute('data-cell-bordered')
    const firstTd = container.querySelector('tbody td')
    expect(firstTd).not.toHaveClass('border-r')

    rerender(
      <DataTable
        columns={COLUMNS}
        data={DATA}
        bordered={false}
        cellBordered
        plain
        surface="low"
        scrollX={800}
        maxHeight={320}
      />,
    )
    expect(container.firstChild).not.toHaveAttribute('data-bordered')
    expect(container.firstChild).toHaveAttribute('data-cell-bordered', '')
    expect(container.firstChild).toHaveAttribute('data-plain', '')
    expect(container.firstChild).toHaveAttribute('data-surface', 'low')
    expect(container.querySelector('tbody td')).toHaveClass('border-r')
    expect(container.querySelector('table')).toHaveStyle({ minWidth: '800px' })
    expect(container.firstChild?.firstChild).toHaveStyle({ maxHeight: '320px' })
  })

  it('supports built-in client-side pagination with auto-slicing and remote pagination', () => {
    const manyRows: UserRow[] = Array.from({ length: 15 }, (_, idx) => ({
      id: idx + 1,
      name: `User ${idx + 1}`,
      age: 20 + idx,
    }))
    const onPageChange = vi.fn()
    const onPageSizeChange = vi.fn()

    const { rerender } = render(
      <DataTable
        columns={COLUMNS}
        data={manyRows}
        pagination={{ showSizeChanger: true }}
        defaultPageSize={5}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
      />,
    )

    expect(screen.getByText('User 1')).toBeInTheDocument()
    expect(screen.getByText('User 5')).toBeInTheDocument()
    expect(screen.queryByText('User 6')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Page 2' }))
    expect(onPageChange).toHaveBeenLastCalledWith(2)
    expect(screen.getByText('User 6')).toBeInTheDocument()
    expect(screen.queryByText('User 1')).not.toBeInTheDocument()

    fireEvent.change(screen.getByRole('combobox', { name: 'Items per page' }), {
      target: { value: '10' },
    })
    expect(onPageSizeChange).toHaveBeenLastCalledWith(10)

    // Remote mode uses `total` and does NOT slice `data`
    const remoteSlice = manyRows.slice(0, 3)
    rerender(
      <DataTable
        columns={COLUMNS}
        data={remoteSlice}
        remote
        pagination
        page={2}
        pageSize={3}
        total={30}
      />,
    )
    expect(screen.getByText('User 1')).toBeInTheDocument()
    expect(screen.getByText('User 3')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Page 10' })).toBeInTheDocument()
  })

  it('supports pointer drag resizing on resizable columns respecting minWidth and maxWidth', () => {
    const resizableCols: DataTableColumn<UserRow>[] = [
      { key: 'name', title: 'Name', width: 120, minWidth: 80, maxWidth: 200, resizable: true },
      { key: 'age', title: 'Age', width: 100 },
    ]
    const { container } = render(<DataTable columns={resizableCols} data={DATA} />)

    const nameTh = screen.getByRole('columnheader', { name: 'Name' })
    expect(nameTh).toHaveAttribute('data-resizable', '')
    const handle = container.querySelector('[data-resize-handle]') as HTMLElement
    expect(handle).toBeInTheDocument()

    fireEvent.pointerDown(handle, { clientX: 120, button: 0 })
    fireEvent.pointerMove(window, { clientX: 170 })
    fireEvent.pointerUp(window)
    expect(nameTh).toHaveStyle({ width: '170px' })

    // Clamped to maxWidth=200
    fireEvent.pointerDown(handle, { clientX: 170, button: 0 })
    fireEvent.pointerMove(window, { clientX: 350 })
    fireEvent.pointerUp(window)
    expect(nameTh).toHaveStyle({ width: '200px' })

    // Clamped to minWidth=80
    fireEvent.pointerDown(handle, { clientX: 200, button: 0 })
    fireEvent.pointerMove(window, { clientX: 20 })
    fireEvent.pointerUp(window)
    expect(nameTh).toHaveStyle({ width: '80px' })
  })
})
