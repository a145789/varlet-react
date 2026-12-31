import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { enUS } from '../../locale/en-US'
import { VarletProvider } from '../../provider/varlet-provider'
import { Picker, picker } from './index'

afterEach(() => {
  act(() => {
    picker.close()
    picker.resetDefaultOptions()
  })
})

describe('Picker', () => {
  it('selects options by click and triggers onValueChange / onConfirm / onCancel with 3rd options arg', () => {
    const onValueChange = vi.fn()
    const onConfirm = vi.fn()
    const onCancel = vi.fn()
    const bananaOption = { text: 'Banana', value: 'banana' }

    render(
      <VarletProvider locale={enUS}>
        <Picker
          data-testid="picker-root"
          aria-label="Fruit picker"
          columns={[
            [{ text: 'Apple', value: 'apple' }, bananaOption, { text: 'Cherry', value: 'cherry' }],
          ]}
          onValueChange={onValueChange}
          onConfirm={onConfirm}
          onCancel={onCancel}
        />
      </VarletProvider>,
    )

    expect(screen.getByTestId('picker-root')).toHaveAttribute('aria-label', 'Fruit picker')

    fireEvent.click(screen.getByRole('option', { name: 'Banana' }))
    expect(onValueChange).toHaveBeenCalledWith(['banana'], [1], [bananaOption])

    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }))
    expect(onConfirm).toHaveBeenCalledWith(['banana'], [1], [bananaOption])

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onCancel).toHaveBeenCalledWith(['banana'], [1], [bananaOption])
  })

  it('supports cascade mode across multiple columns', () => {
    const onValueChange = vi.fn()
    const nanjing = { text: 'Nanjing', value: 'nj' }
    const jiangsu = {
      text: 'Jiangsu',
      value: 'js',
      children: [nanjing, { text: 'Wuxi', value: 'wx' }],
    }
    const columns = [
      {
        text: 'Sichuan',
        value: 'sc',
        children: [
          { text: 'Chengdu', value: 'cd' },
          { text: 'Mianyang', value: 'my' },
        ],
      },
      jiangsu,
    ]

    render(
      <VarletProvider locale={enUS}>
        <Picker cascade columns={columns} onValueChange={onValueChange} />
      </VarletProvider>,
    )

    expect(screen.getByRole('option', { name: 'Chengdu' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('option', { name: 'Jiangsu' }))

    expect(screen.getByRole('option', { name: 'Nanjing' })).toBeInTheDocument()
    expect(onValueChange).toHaveBeenCalledWith(['js', 'nj'], [1, 0], [jiangsu, nanjing])
  })

  it('supports imperative picker.open() with VarletProvider and returns options', async () => {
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
    expect(screen.getByText('Choose letter')).toHaveClass('text-[var(--picker-title-text-color)]')
    expect(screen.getByRole('option', { name: 'C' })).toHaveClass(
      'text-[var(--picker-option-text-color)]',
    )
    fireEvent.click(screen.getByRole('option', { name: 'C' }))
    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }))

    const result = await resultPromise
    expect(result).toEqual({
      state: 'confirm',
      values: ['C'],
      indexes: [2],
      options: [{ text: 'C' }],
    })
  })

  it('supports columns array shorthand and setDefaultOptions / resetDefaultOptions', async () => {
    render(
      <VarletProvider locale={enUS}>
        <div />
      </VarletProvider>,
    )

    picker.setDefaultOptions({
      title: 'Default Title',
      confirmButtonText: 'OK',
    })

    let resultPromise!: ReturnType<typeof picker.open>
    act(() => {
      resultPromise = picker.open([
        { text: 'X', value: 'x' },
        { text: 'Y', value: 'y' },
      ])
    })

    expect(screen.getByText('Default Title')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'OK' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('option', { name: 'Y' }))
    fireEvent.click(screen.getByRole('button', { name: 'OK' }))

    const result = await resultPromise
    expect(result).toEqual({
      state: 'confirm',
      values: ['y'],
      indexes: [1],
      options: [{ text: 'Y', value: 'y' }],
    })

    picker.resetDefaultOptions()
    act(() => {
      resultPromise = picker.open([[{ text: 'One' }, { text: 'Two' }]])
    })

    expect(screen.queryByText('Default Title')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    const cancelResult = await resultPromise
    expect(cancelResult).toEqual({
      state: 'cancel',
      values: ['One'],
      indexes: [0],
      options: [{ text: 'One' }],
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

  it('skips disabled options when wheel-scrolling upward and avoids capturing on pointerdown', () => {
    const onValueChange = vi.fn()
    render(
      <VarletProvider locale={enUS}>
        <Picker
          columns={[[{ text: 'Zero' }, { text: 'One', disabled: true }, { text: 'Two' }]]}
          defaultValue={['Two']}
          onValueChange={onValueChange}
        />
      </VarletProvider>,
    )

    const listbox = screen.getByRole('listbox')
    const captureSpy = vi.fn()
    Object.defineProperty(listbox, 'setPointerCapture', { configurable: true, value: captureSpy })

    fireEvent.pointerDown(screen.getByRole('option', { name: 'Zero' }), {
      pointerId: 1,
      clientY: 20,
    })
    expect(captureSpy).not.toHaveBeenCalled()
    fireEvent.pointerUp(screen.getByRole('option', { name: 'Zero' }), {
      pointerId: 1,
      clientY: 20,
    })
    fireEvent.click(screen.getByRole('option', { name: 'Zero' }))
    expect(onValueChange).toHaveBeenLastCalledWith(['Zero'], [0], [{ text: 'Zero' }])

    fireEvent.click(screen.getByRole('option', { name: 'Two' }))
    expect(onValueChange).toHaveBeenLastCalledWith(['Two'], [2], [{ text: 'Two' }])

    fireEvent.wheel(listbox, { deltaY: -100 })
    expect(onValueChange).toHaveBeenLastCalledWith(['Zero'], [0], [{ text: 'Zero' }])
  })
})
