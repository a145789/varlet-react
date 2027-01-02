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
    expect(rootRef.current).toHaveClass('shadow-elevation-1', 'rounded-xs')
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
      '[border:thin_solid_var(--color-outline-variant)]',
      'rounded-xs',
      'shadow-elevation-1',
    )
    const scroller = rootRef.current!.firstElementChild as HTMLDivElement
    expect(scroller).toHaveStyle({ maxHeight: '240px' })
    expect(scroller).toHaveClass(
      '[&_thead_tr]:bg-surface-container-low',
      '[&_tbody_tr]:bg-surface-container-low',
      '[&_tfoot]:bg-surface-container-low',
      '[&_th]:text-on-surface-variant',
      '[&_td]:text-on-surface-ink',
      '[&_tbody_tr:hover]:bg-surface-container-highest',
      '[&_th]:px-4',
      '[&_th]:py-2',
      '[&_td]:px-4',
      '[&_td]:py-2',
      '[&_th]:h-11.5',
      '[&_td]:h-11.5',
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
    expect(rootRef.current).toHaveClass('rounded-none')
    expect(rootRef.current).not.toHaveClass('rounded-xs')
    expect(rootRef.current!.firstElementChild).toHaveClass(
      '[&_tbody_tr]:bg-transparent',
      '[&_tbody_tr:hover]:bg-state-hover',
    )
    rerender(
      <Table ref={rootRef} plain border>
        <table>
          <tbody>
            <tr>
              <td>Plain bordered</td>
            </tr>
          </tbody>
        </table>
      </Table>,
    )
    expect(rootRef.current).toHaveClass(
      '[border:thin_solid_var(--color-outline-variant)]',
      'rounded-xs',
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
