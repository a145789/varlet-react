import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { enUS } from '../../locale/en-US'
import { zhCN } from '../../locale/zh-CN'
import { VarletProvider } from '../../provider'
import { Pagination } from './index'

describe('Pagination', () => {
  it('navigates pages and fires onCurrentChange and onChange', () => {
    const onCurrentChange = vi.fn()
    const onChange = vi.fn()
    render(
      <Pagination
        simple={false}
        total={50}
        defaultSize={10}
        onCurrentChange={onCurrentChange}
        onChange={onChange}
      />,
    )

    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: 'Page 3' }))
    expect(onCurrentChange).toHaveBeenCalledWith(3)
    expect(onChange).toHaveBeenCalledWith(3, 10)
    expect(screen.getByRole('button', { name: 'Page 3' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveClass(
      'text-[var(--pagination-text-color)]',
    )
  })

  it('supports size changer, quick jumper, and localized text', () => {
    const onSizeChange = vi.fn()
    const onCurrentChange = vi.fn()
    render(
      <VarletProvider locale={zhCN}>
        <Pagination
          simple={false}
          total={100}
          defaultCurrent={2}
          defaultSize={10}
          showSizeChanger
          showQuickJumper
          onSizeChange={onSizeChange}
          onCurrentChange={onCurrentChange}
        />
      </VarletProvider>,
    )

    expect(screen.getByText('前往')).toBeInTheDocument()
    expect(screen.getByText('页')).toBeInTheDocument()

    fireEvent.change(screen.getByRole('combobox', { name: 'Items per page' }), {
      target: { value: '20' },
    })
    expect(onSizeChange).toHaveBeenCalledWith(20)

    const jumper = screen.getByRole('textbox', { name: '前往' })
    fireEvent.change(jumper, { target: { value: '4' } })
    fireEvent.keyDown(jumper, { key: 'Enter' })
    expect(onCurrentChange).toHaveBeenCalledWith(4)
  })

  it('supports simple mode and English locale', () => {
    const onCurrentChange = vi.fn()
    render(
      <VarletProvider locale={enUS}>
        <Pagination
          total={45}
          defaultSize={10}
          simple
          showQuickJumper
          onCurrentChange={onCurrentChange}
        />
      </VarletProvider>,
    )

    expect(screen.getByText('/ 5')).toBeInTheDocument()
    expect(screen.getByText('Go to')).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Items per page' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Next page' }))
    expect(onCurrentChange).toHaveBeenCalledWith(2)
  })

  it('attaches ripple wave on enabled buttons only', () => {
    render(<Pagination simple={false} total={50} defaultCurrent={1} />)
    const enabledBtn = screen.getByRole('button', { name: 'Page 2' })
    const disabledBtn = screen.getByRole('button', { name: 'Previous page' })

    fireEvent.pointerDown(enabledBtn)
    expect(enabledBtn.querySelector('.var-ripple-wave')).toBeInTheDocument()

    fireEvent.pointerDown(disabledBtn)
    expect(disabledBtn.querySelector('.var-ripple-wave')).not.toBeInTheDocument()
  })

  it('applies per-item shadow-elevation-2 in normal mode and removes it when disabled or simple', () => {
    const { rerender } = render(<Pagination simple={false} total={50} defaultCurrent={2} />)
    const nav = screen.getByRole('navigation', { name: 'Pagination' })
    const prev = screen.getByRole('button', { name: 'Previous page' })
    const page1 = screen.getByRole('button', { name: 'Page 1' })
    const page2 = screen.getByRole('button', { name: 'Page 2' })
    const next = screen.getByRole('button', { name: 'Next page' })

    expect(nav).not.toHaveClass('shadow-elevation-2')
    expect(prev).toHaveClass('shadow-elevation-2', 'rounded-shape-xs', 'bg-surface-container')
    expect(page1).toHaveClass('shadow-elevation-2', 'rounded-shape-xs', 'bg-surface-container')
    expect(page2).toHaveClass('shadow-elevation-2', 'bg-primary', 'text-on-primary')
    expect(next).toHaveClass('shadow-elevation-2', 'rounded-shape-xs', 'bg-surface-container')

    rerender(<Pagination key="page-1" simple={false} total={50} defaultCurrent={1} />)
    expect(screen.getByRole('button', { name: 'Previous page' })).not.toHaveClass(
      'shadow-elevation-2',
    )
    expect(screen.getByRole('button', { name: 'Previous page' })).toHaveClass(
      'bg-transparent',
      'text-text-disabled',
      'shadow-none',
    )

    rerender(<Pagination simple={false} total={50} defaultCurrent={2} disabled />)
    expect(screen.getByRole('button', { name: 'Page 1' })).not.toHaveClass('shadow-elevation-2')
    expect(screen.getByRole('button', { name: 'Page 1' })).toHaveClass(
      'bg-transparent',
      'text-text-disabled',
      'shadow-none',
    )
    expect(screen.getByRole('button', { name: 'Page 2' })).not.toHaveClass('shadow-elevation-2')
    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveClass(
      'bg-disabled',
      'text-text-disabled',
      'shadow-none',
    )

    rerender(<Pagination total={50} defaultCurrent={2} simple />)
    expect(screen.getByRole('button', { name: 'Previous page' })).toHaveClass(
      'rounded-full',
      'bg-transparent',
      'shadow-none',
    )
    expect(screen.getByRole('button', { name: 'Previous page' })).not.toHaveClass(
      'shadow-elevation-2',
    )
    expect(screen.getByRole('button', { name: 'Next page' })).toHaveClass(
      'rounded-full',
      'bg-transparent',
      'shadow-none',
    )
    expect(screen.getByRole('button', { name: 'Next page' })).not.toHaveClass('shadow-elevation-2')
  })

  it('renders total after pager and uses underline inputs for simple mode and quick jumper', () => {
    const { rerender } = render(
      <VarletProvider locale={zhCN}>
        <Pagination
          simple={false}
          total={50}
          defaultCurrent={1}
          showSizeChanger
          showQuickJumper
          showTotal={(total) => `共 ${total} 条`}
        />
      </VarletProvider>,
    )

    const nav = screen.getByRole('navigation', { name: 'Pagination' })
    const pagerList = nav.querySelector('ul') as HTMLUListElement
    const totalEl = screen.getByText('共 50 条')
    const jumperInput = screen.getByRole('textbox', { name: '前往' })
    const sizeSelect = screen.getByRole('combobox', { name: 'Items per page' })

    expect(
      pagerList.compareDocumentPosition(sizeSelect) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(
      sizeSelect.compareDocumentPosition(jumperInput) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(
      jumperInput.compareDocumentPosition(totalEl) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(jumperInput).toHaveClass('rounded-none', 'border-0', 'border-b', 'border-outline', 'w-8')
    expect(jumperInput).toHaveClass('text-[var(--pagination-text-color)]')
    expect(sizeSelect).toHaveClass(
      'appearance-none',
      'border-0',
      'bg-transparent',
      'text-[var(--pagination-text-color)]',
    )
    expect(totalEl).toHaveClass('text-[var(--pagination-text-color)]')

    rerender(
      <VarletProvider locale={zhCN}>
        <Pagination total={50} defaultCurrent={1} simple />
      </VarletProvider>,
    )

    const simpleInput = screen.getByRole('textbox', { name: 'Current page' })
    expect(simpleInput).toHaveClass('rounded-none', 'border-0', 'border-b', 'border-outline', 'w-8')
    expect(simpleInput).toHaveClass('text-[var(--pagination-text-color)]')
  })

  it('defaults to simple mode with size changer enabled and keeps w-full overrides', () => {
    const { container, rerender } = render(<Pagination total={20} />)
    const nav = screen.getByRole('navigation', { name: 'Pagination' })

    expect(nav).toHaveClass('w-fit', 'text-[var(--pagination-text-color)]')
    expect(screen.getByRole('textbox', { name: 'Current page' })).toBeInTheDocument()
    expect(screen.getByText('/ 2')).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Items per page' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Page 1' })).not.toBeInTheDocument()

    rerender(<Pagination total={20} simple={false} showSizeChanger={false} />)
    expect(screen.getByRole('button', { name: 'Page 1' })).toBeInTheDocument()
    expect(screen.queryByRole('combobox', { name: 'Items per page' })).not.toBeInTheDocument()

    rerender(<Pagination total={20} className="w-full" />)
    expect(container.firstChild).toHaveClass('w-full')
    expect(container.firstChild).not.toHaveClass('w-fit')
  })
})
