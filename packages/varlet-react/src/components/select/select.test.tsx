import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { enUS } from '../../locale/en-US'
import { VarletProvider } from '../../provider/varlet-provider'
import { Form } from '../form'
import { Select } from './index'
import type { SelectOption } from './index'

const OPTIONS: readonly SelectOption[] = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry', disabled: true },
]

describe('Select', () => {
  it('renders flat options shorthand without right checkmark, selects an option, and supports clearable', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <Select
        label="Fruit"
        placeholder="Pick a fruit"
        options={OPTIONS}
        clearable
        suffix={<span data-testid="custom-suffix">S</span>}
        onValueChange={onValueChange}
      />,
    )

    const trigger = screen.getByRole('combobox')
    expect(trigger).toHaveTextContent('Pick a fruit')
    expect(screen.getByTestId('custom-suffix')).toBeInTheDocument()

    await user.click(trigger)

    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })

    const bananaOption = screen.getByRole('option', { name: 'Banana' })
    expect(bananaOption.querySelector('svg')).not.toBeInTheDocument()
    await user.click(bananaOption)

    await waitFor(() => {
      expect(onValueChange).toHaveBeenCalledWith('banana')
      expect(trigger).toHaveTextContent('Banana')
    })

    await user.click(screen.getByRole('button', { name: 'Clear' }))

    await waitFor(() => {
      expect(onValueChange).toHaveBeenCalledWith('')
      expect(trigger).toHaveTextContent('Pick a fruit')
    })
  })

  it('supports multiple selection mode with left-side checkbox indicator', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <Select
        label="Fruits"
        multiple
        placeholder="Select fruits"
        options={OPTIONS}
        defaultValue={['apple']}
        onValueChange={onValueChange}
      />,
    )

    const trigger = screen.getByRole('combobox')
    expect(trigger).toHaveTextContent('Apple')

    await user.click(trigger)
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })

    const bananaOption = screen.getByRole('option', { name: 'Banana' })
    expect(bananaOption.querySelector('svg')).toBeInTheDocument()
    await user.click(bananaOption)

    await waitFor(() => {
      expect(onValueChange).toHaveBeenCalledWith(['apple', 'banana'])
      expect(trigger).toHaveTextContent('Apple, Banana')
    })
  })

  it('renders closable chips in multiple chip mode without nested button elements', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <Select
        label="Chips"
        multiple
        chip
        placeholder="Pick fruits"
        options={OPTIONS}
        defaultValue={['apple', 'banana']}
        classNames={{ chip: 'custom-chip' }}
        onValueChange={onValueChange}
      />,
    )

    const trigger = screen.getByRole('combobox')
    expect(trigger.querySelector('button')).toBeNull()
    expect(trigger.querySelectorAll('.custom-chip')).toHaveLength(2)

    const removeApple = screen.getByRole('button', { name: 'Remove Apple' })
    await user.click(removeApple)

    await waitFor(() => {
      expect(onValueChange).toHaveBeenCalledWith(['banana'])
      expect(trigger.querySelectorAll('.custom-chip')).toHaveLength(1)
    })
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('supports largeRadius popup corner radius', async () => {
    const user = userEvent.setup()
    render(
      <Select
        label="Radius"
        largeRadius
        options={OPTIONS}
        classNames={{ popup: 'custom-popup' }}
      />,
    )

    await user.click(screen.getByRole('combobox'))
    await waitFor(() => {
      const popup = document.querySelector('.custom-popup')
      expect(popup).toHaveClass('rounded-[16px]', 'max-h-[278px]', 'var-elevation-3')
    })
  })

  it('renders localized emptyText when options array is empty', async () => {
    render(
      <VarletProvider locale={enUS}>
        <Select label="Empty" options={[]} placeholder="None" />
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('combobox'))

    await waitFor(() => {
      expect(screen.getByText(enUS.selectEmptyText)).toBeInTheDocument()
    })
  })

  it('renders errorMessage and inherits disabled/readOnly from FormContext', () => {
    const triggerRef = createRef<HTMLButtonElement>()
    render(
      <Form disabled readOnly>
        <Select
          ref={triggerRef}
          label="Choice"
          options={OPTIONS}
          defaultValue="apple"
          clearable
          variant="outlined"
          size="small"
          errorMessage="Required selection"
        />
      </Form>,
    )

    expect(triggerRef.current).toBeInstanceOf(HTMLButtonElement)
    expect(screen.getByRole('combobox')).toHaveAttribute('data-disabled')
    expect(screen.getByRole('combobox')).toHaveAttribute('data-readonly')
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('Required selection')
  })

  it('supports Base UI compound subcomponents', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <Select.Root defaultValue="a" onValueChange={onValueChange}>
        <Select.Trigger aria-label="Compound Select" variant="outlined">
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Option value="a">Alpha</Select.Option>
              <Select.Option value="b">Beta</Select.Option>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>,
    )

    const trigger = screen.getByRole('combobox', { name: 'Compound Select' })
    expect(trigger).toHaveTextContent('a')

    await user.click(trigger)
    await waitFor(() => {
      expect(screen.getByRole('option', { name: 'Beta' })).toBeInTheDocument()
    })

    await user.click(screen.getByRole('option', { name: 'Beta' }))

    await waitFor(() => {
      expect(onValueChange).toHaveBeenCalledWith('b', expect.anything())
      expect(trigger).toHaveTextContent('b')
    })
  })

  it('floats label when open, focused, or filled and resets when cleared and blurred', async () => {
    const user = userEvent.setup()
    render(<Select label="Fruit" placeholder="Pick a fruit" options={OPTIONS} clearable />)

    const trigger = screen.getByRole('combobox')
    const label = screen.getByText('Fruit')
    expect(label).not.toHaveAttribute('data-floating')

    await user.click(trigger)
    await waitFor(() => {
      expect(label).toHaveAttribute('data-floating')
    })

    await user.click(screen.getByRole('option', { name: 'Apple' }))
    await waitFor(() => {
      expect(trigger).toHaveTextContent('Apple')
      expect(label).toHaveAttribute('data-floating')
    })

    fireEvent.blur(trigger)
    expect(label).toHaveAttribute('data-floating')

    await user.click(screen.getByRole('button', { name: 'Clear' }))
    await waitFor(() => {
      expect(trigger).toHaveTextContent('Pick a fruit')
      expect(label).not.toHaveAttribute('data-floating')
    })
  })

  it('supports standard, outlined (with fieldset/legend notch), and filled variants', () => {
    const { container, rerender } = render(
      <Select variant="standard" label="Std" options={OPTIONS} />,
    )
    expect(container.querySelector('fieldset')).toBeNull()

    rerender(<Select variant="outlined" label="Out" options={OPTIONS} />)
    expect(container.querySelector('fieldset')).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('legend')).toHaveTextContent('Out')

    rerender(<Select variant="filled" label="Fill" options={OPTIONS} />)
    expect(container.querySelector('fieldset')).toBeNull()
    expect(screen.getByRole('combobox')).toHaveClass('min-h-[24px]')

    rerender(<Select variant="outlined" size="small" label="Small" options={OPTIONS} />)
    expect(screen.getByRole('combobox')).toHaveClass('min-h-[20px]')
  })

  it('supports filled variant on compound Select.Trigger', () => {
    render(
      <Select.Root defaultValue="a">
        <Select.Trigger aria-label="Filled Compound" variant="filled">
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Option value="a">Alpha</Select.Option>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>,
    )
    expect(screen.getByRole('combobox', { name: 'Filled Compound' })).toBeInTheDocument()
  })

  it('supports menuRadius normal (4px) and large (12px) plus textAlign', async () => {
    const user = userEvent.setup()
    const { rerender } = render(
      <Select
        label="Align"
        menuRadius="large"
        textAlign="center"
        defaultValue="apple"
        options={OPTIONS}
        classNames={{ popup: 'radius-popup' }}
      />,
    )

    const trigger = screen.getByRole('combobox')
    expect(trigger).toHaveAttribute('data-align', 'center')
    expect(trigger).toHaveClass('text-center')

    await user.click(trigger)
    await waitFor(() => {
      const popup = document.querySelector('.radius-popup')
      expect(popup).toHaveAttribute('data-menu-radius', 'large')
      expect(popup).toHaveClass('rounded-[12px]')
    })

    rerender(
      <Select
        label="Align"
        menuRadius="normal"
        textAlign="right"
        defaultValue="apple"
        options={OPTIONS}
        classNames={{ popup: 'radius-popup' }}
      />,
    )
    expect(screen.getByRole('combobox')).toHaveAttribute('data-align', 'right')
    expect(screen.getByRole('combobox')).toHaveClass('text-right')
    const popup = document.querySelector('.radius-popup')
    if (popup) {
      expect(popup).toHaveAttribute('data-menu-radius', 'normal')
      expect(popup).toHaveClass('rounded-[4px]')
    }
  })
})
