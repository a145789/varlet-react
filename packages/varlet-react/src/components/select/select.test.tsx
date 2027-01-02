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
    expect(bananaOption).toHaveClass('text-on-surface-ink')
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
      expect(trigger).toHaveTextContent('Apple,Banana')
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
    expect(trigger.querySelectorAll('.custom-chip')[0]).toHaveClass('bg-surface-container-highest')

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
      expect(popup).toHaveClass('rounded-shape-lg', 'max-h-69.5', 'shadow-elevation-3')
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
    expect(screen.getByRole('combobox')).toHaveClass('min-h-6')

    rerender(<Select variant="outlined" size="small" label="Small" options={OPTIONS} />)
    expect(screen.getByRole('combobox')).toHaveClass('min-h-5')
  })

  it('keeps the floating label on the FieldDecorator size scale so small labels stay vertically centered', () => {
    const { rerender } = render(
      <Select variant="standard" size="small" label="Small label" options={OPTIONS} />,
    )
    const smallLabel = screen.getByText('Small label')
    // FieldDecorator centers the small label over a 20px row via translateY(18px) + leading-5.
    // A text-base/leading-[inherit] override turns the line box into 24px and shifts the text down.
    expect(smallLabel).toHaveClass('inline-flex', 'items-center', 'text-sm', 'leading-5')
    expect(smallLabel).not.toHaveClass('text-base')
    expect(smallLabel).not.toHaveClass('leading-[inherit]')

    rerender(<Select variant="standard" size="normal" label="Normal label" options={OPTIONS} />)
    const normalLabel = screen.getByText('Normal label')
    expect(normalLabel).toHaveClass('text-base', 'leading-6')
    expect(normalLabel).not.toHaveClass('leading-[inherit]')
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
      expect(popup).toHaveClass('rounded-shape-lg')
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
      expect(popup).toHaveClass('rounded-shape-xs')
    }
  })

  it('supports custom separator, onClear, onClose, and ...rest forwarding on trigger', async () => {
    const user = userEvent.setup()
    const onClear = vi.fn()
    const onClose = vi.fn()
    const onFocus = vi.fn()
    const onKeyDown = vi.fn()

    const { unmount } = render(
      <Select
        label="Fruits"
        multiple
        separator=" / "
        clearable
        defaultValue={['apple', 'banana']}
        options={OPTIONS}
        data-testid="select-trigger"
        aria-describedby="fruit-desc"
        tabIndex={2}
        onClear={onClear}
        onFocus={onFocus}
        onKeyDown={onKeyDown}
      />,
    )

    const trigger = screen.getByTestId('select-trigger')
    expect(trigger).toHaveTextContent('Apple / Banana')
    expect(trigger).toHaveAttribute('aria-describedby', 'fruit-desc')
    expect(trigger).toHaveAttribute('tabindex', '2')

    fireEvent.focus(trigger)
    fireEvent.keyDown(trigger, { key: 'a' })
    expect(onFocus).toHaveBeenCalledTimes(1)
    expect(onKeyDown).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole('button', { name: 'Clear' }))
    expect(onClear).toHaveBeenCalledTimes(1)
    unmount()

    render(
      <Select
        label="Chips"
        multiple
        chip
        defaultValue={['apple', 'banana']}
        options={OPTIONS}
        onClose={onClose}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Remove Apple' }))
    expect(onClose).toHaveBeenCalledWith(['banana'])
  })

  it('supports filterable mode with default and custom filter predicates', async () => {
    const user = userEvent.setup()
    const customFilter = vi.fn((pattern: string, option: SelectOption) =>
      option.value.startsWith(pattern.toLowerCase()),
    )

    const { rerender } = render(
      <Select label="Filter" placeholder="Search fruits" filterable options={OPTIONS} />,
    )

    await user.click(screen.getByRole('combobox'))
    const searchInput = await screen.findByLabelText('Search options')
    await user.type(searchInput, 'ban')

    await waitFor(() => {
      expect(screen.getByRole('option', { name: 'Banana' })).toBeInTheDocument()
      expect(screen.queryByRole('option', { name: 'Apple' })).not.toBeInTheDocument()
    })

    await user.clear(searchInput)
    await user.type(searchInput, 'zzz')
    await waitFor(() => {
      expect(screen.queryAllByRole('option')).toHaveLength(0)
    })

    await user.keyboard('{Escape}')

    rerender(
      <Select
        label="Filter"
        placeholder="Search fruits"
        filterable
        filter={customFilter}
        options={OPTIONS}
      />,
    )

    await user.click(screen.getByRole('combobox'))
    const nextSearch = await screen.findByLabelText('Search options')
    await user.type(nextSearch, 'app')

    await waitFor(() => {
      expect(customFilter).toHaveBeenCalled()
      expect(screen.getByRole('option', { name: 'Apple' })).toBeInTheDocument()
      expect(screen.queryByRole('option', { name: 'Banana' })).not.toBeInTheDocument()
    })
  })

  it('blurs and unfloats label when clicking outside without selecting an option', async () => {
    const user = userEvent.setup()
    render(
      <div>
        <Select label="Fruit" options={OPTIONS} />
        <button type="button">Outside</button>
      </div>,
    )

    const trigger = screen.getByRole('combobox')
    const label = screen.getByText('Fruit')

    await user.click(trigger)
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument()
      expect(label).toHaveAttribute('data-focused')
      expect(label).toHaveAttribute('data-floating')
    })

    const fieldRoot = label.closest('div[data-focused]')
    expect(fieldRoot).toHaveAttribute('data-focused')
    expect(fieldRoot).toHaveAttribute('data-floating')

    await user.click(screen.getByRole('button', { name: 'Outside' }))

    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
      expect(trigger).not.toHaveFocus()
      expect(label).not.toHaveAttribute('data-focused')
      expect(label).not.toHaveAttribute('data-floating')
      expect(fieldRoot).not.toHaveAttribute('data-focused')
      expect(fieldRoot).not.toHaveAttribute('data-floating')
    })
  })

  it('vertically centers filled down-arrow in suffix slot, toggles cleanly, and matches popup width to wrapper', async () => {
    const user = userEvent.setup()
    render(
      <Select
        variant="filled"
        label="City"
        options={OPTIONS}
        classNames={{ popup: 'filled-popup' }}
      />,
    )

    const trigger = screen.getByRole('combobox')
    const wrapper = trigger.parentElement?.parentElement as HTMLElement
    const arrowIcon = wrapper.querySelector('svg')?.parentElement as HTMLElement

    // Arrow lives in FieldDecorator's centered suffix slot, NOT inside trigger/middle with pt-[26px]
    expect(trigger.querySelector('svg')).toBeNull()
    expect(arrowIcon).not.toBeNull()
    expect(trigger.parentElement).not.toContainElement(arrowIcon)
    expect(arrowIcon.parentElement).not.toHaveClass('pt-[26px]')

    await user.click(arrowIcon)
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument()
      expect(arrowIcon).toHaveAttribute('data-popup-open')
    })

    const popup = document.querySelector('.filled-popup') as HTMLElement
    expect(popup).toHaveClass('w-[var(--anchor-width)]')
    expect(popup).not.toHaveClass('min-w-[var(--anchor-width)]')

    // Clicking the arrow again closes the popup cleanly without immediately re-opening
    await user.click(arrowIcon)
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
      expect(arrowIcon).not.toHaveAttribute('data-popup-open')
    })
  })
})
