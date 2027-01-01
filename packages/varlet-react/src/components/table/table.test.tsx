import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Table } from './index'

describe('Table', () => {
  it('renders semantic table content with default elevation', () => {
    const rootRef = createRef<HTMLDivElement>()
    render(
      <Table ref={rootRef}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ada</td>
              <td>Engineer</td>
            </tr>
          </tbody>
        </table>
      </Table>,
    )

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement)
    expect(rootRef.current).toHaveClass('shadow-elevation-1')
    expect(screen.getByRole('table')).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'Ada' })).toBeInTheDocument()
  })

  it('applies border, scrollerHeight, fullWidth, and plain props', () => {
    const rootRef = createRef<HTMLDivElement>()
    const { rerender } = render(
      <Table ref={rootRef} border scrollerHeight={240} fullWidth={640} surface="low">
        <table>
          <tbody>
            <tr>
              <td>Cell</td>
            </tr>
          </tbody>
        </table>
      </Table>,
    )

    expect(rootRef.current).toHaveAttribute('data-table-border', '')
    expect(rootRef.current).toHaveClass(
      'border',
      'rounded-none',
      'bg-[var(--table-surface-low-background)]',
    )
    expect(rootRef.current).not.toHaveClass('rounded-xl')
    const scroller = rootRef.current!.firstElementChild as HTMLDivElement
    expect(scroller).toHaveStyle({ maxHeight: '240px' })
    expect(scroller).toHaveClass(
      '[&_thead]:bg-[var(--table-surface-low-background)]',
      '[&_thead]:text-[var(--table-thead-th-text-color)]',
      '[&_tfoot]:bg-[var(--table-surface-low-background)]',
      '[&_td]:text-[var(--table-tbody-td-text-color)]',
      '[&_tbody_tr:hover]:bg-[var(--table-surface-low-row-hover-background)]',
    )

    rerender(
      <Table ref={rootRef} plain elevation={4}>
        <table>
          <tbody>
            <tr>
              <td>Plain</td>
            </tr>
          </tbody>
        </table>
      </Table>,
    )
    expect(rootRef.current).not.toHaveClass('shadow-elevation-4')
    expect(rootRef.current).toHaveClass('bg-transparent')
    expect(rootRef.current!.firstElementChild).toHaveClass(
      '[&_tbody_tr:hover]:bg-[var(--table-plain-row-hover-background)]',
    )
  })

  it('forwards HTML attributes and event handlers to the root element', () => {
    const onClick = vi.fn()
    render(
      <Table id="users-table" data-testid="table-root" aria-label="Users table" onClick={onClick}>
        <table>
          <tbody>
            <tr>
              <td>Row</td>
            </tr>
          </tbody>
        </table>
      </Table>,
    )

    const root = screen.getByTestId('table-root')
    expect(root).toHaveAttribute('id', 'users-table')
    expect(root).toHaveAttribute('aria-label', 'Users table')

    fireEvent.click(root)
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
