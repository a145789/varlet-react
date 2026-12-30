import { fireEvent, render, screen } from '@testing-library/react'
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
  it('renders rows, headers, custom render output, and pagination slot', () => {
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
})
