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
  })

  it('supports size changer, quick jumper, and localized text', () => {
    const onSizeChange = vi.fn()
    const onCurrentChange = vi.fn()
    render(
      <VarletProvider locale={zhCN}>
        <Pagination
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

    fireEvent.click(screen.getByRole('button', { name: 'Next page' }))
    expect(onCurrentChange).toHaveBeenCalledWith(2)
  })

  it('attaches ripple wave on enabled buttons only', () => {
    render(<Pagination total={50} defaultCurrent={1} />)
    const enabledBtn = screen.getByRole('button', { name: 'Page 2' })
    const disabledBtn = screen.getByRole('button', { name: 'Previous page' })

    fireEvent.pointerDown(enabledBtn)
    expect(enabledBtn.querySelector('.var-ripple-wave')).toBeInTheDocument()

    fireEvent.pointerDown(disabledBtn)
    expect(disabledBtn.querySelector('.var-ripple-wave')).not.toBeInTheDocument()
  })
})
