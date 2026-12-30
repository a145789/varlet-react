import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { enUS } from '../../locale/en-US'
import { VarletProvider } from '../../provider/varlet-provider'
import { Picker, picker } from './index'

afterEach(() => {
  act(() => {
    picker.close()
  })
})

describe('Picker', () => {
  it('selects options by click and triggers onValueChange / onConfirm / onCancel', () => {
    const onValueChange = vi.fn()
    const onConfirm = vi.fn()
    const onCancel = vi.fn()

    render(
      <VarletProvider locale={enUS}>
        <Picker
          columns={[
            [
              { text: 'Apple', value: 'apple' },
              { text: 'Banana', value: 'banana' },
              { text: 'Cherry', value: 'cherry' },
            ],
          ]}
          onValueChange={onValueChange}
          onConfirm={onConfirm}
          onCancel={onCancel}
        />
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('option', { name: 'Banana' }))
    expect(onValueChange).toHaveBeenCalledWith(['banana'], [1])

    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }))
    expect(onConfirm).toHaveBeenCalledWith(['banana'], [1])

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onCancel).toHaveBeenCalledWith(['banana'], [1])
  })

  it('supports cascade mode across multiple columns', () => {
    const onValueChange = vi.fn()
    const columns = [
      {
        text: 'Sichuan',
        value: 'sc',
        children: [
          { text: 'Chengdu', value: 'cd' },
          { text: 'Mianyang', value: 'my' },
        ],
      },
      {
        text: 'Jiangsu',
        value: 'js',
        children: [
          { text: 'Nanjing', value: 'nj' },
          { text: 'Wuxi', value: 'wx' },
        ],
      },
    ]

    render(
      <VarletProvider locale={enUS}>
        <Picker cascade columns={columns} onValueChange={onValueChange} />
      </VarletProvider>,
    )

    expect(screen.getByRole('option', { name: 'Chengdu' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('option', { name: 'Jiangsu' }))

    expect(screen.getByRole('option', { name: 'Nanjing' })).toBeInTheDocument()
    expect(onValueChange).toHaveBeenCalledWith(['js', 'nj'], [1, 0])
  })

  it('supports imperative picker.open() with VarletProvider', async () => {
    render(
      <VarletProvider locale={enUS}>
        <div />
      </VarletProvider>,
    )

    let resultPromise!: ReturnType<typeof picker.open>
    act(() => {
      resultPromise = picker.open({
        title: 'Choose letter',
        columns: [[{ text: 'A' }, { text: 'B' }, { text: 'C' }]],
      })
    })

    expect(screen.getByText('Choose letter')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('option', { name: 'C' }))
    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }))

    const result = await resultPromise
    expect(result).toEqual({
      state: 'confirm',
      values: ['C'],
      indexes: [2],
    })
  })

  it('applies confirmButtonTextColor and cancelButtonTextColor props', () => {
    render(
      <VarletProvider locale={enUS}>
        <Picker
          columns={[[{ text: 'A' }, { text: 'B' }]]}
          confirmButtonTextColor="#ff0000"
          cancelButtonTextColor="#00ff00"
        />
      </VarletProvider>,
    )

    expect(screen.getByRole('button', { name: 'Confirm' }).style.color).toBe('#ff0000')
    expect(screen.getByRole('button', { name: 'Cancel' }).style.color).toBe('#00ff00')
  })
})
