import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vite-plus/test'
import { AutoComplete } from './index'

const options = [
  { value: 'user@gmail.com' },
  { value: 'user@outlook.com' },
  { value: 'admin@varlet.dev' },
]

describe('AutoComplete', () => {
  it('filters options on input and selects an option', () => {
    const onValueChange = vi.fn()
    const onSelect = vi.fn()

    render(
      <AutoComplete
        label="Email"
        placeholder="Enter email"
        options={options}
        onValueChange={onValueChange}
        onSelect={onSelect}
      />,
    )

    const input = screen.getByLabelText('Email')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'varlet' } })

    expect(onValueChange).toHaveBeenCalledWith('varlet')
    const option = screen.getByRole('option', { name: 'admin@varlet.dev' })
    expect(option).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'user@gmail.com' })).not.toBeInTheDocument()

    fireEvent.click(option)
    expect(onSelect).toHaveBeenCalledWith({ value: 'admin@varlet.dev' })
  })

  it('respects getShow predicate', () => {
    render(<AutoComplete label="Domain" options={options} getShow={(val) => val.includes('@')} />)

    const input = screen.getByLabelText('Domain')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'user' } })
    expect(screen.queryByRole('option')).not.toBeInTheDocument()

    fireEvent.change(input, { target: { value: 'user@' } })
    expect(screen.getByRole('option', { name: 'user@gmail.com' })).toBeInTheDocument()
  })

  it('supports clearable button, hint, and errorMessage', () => {
    const onValueChange = vi.fn()
    const onClear = vi.fn()
    const { rerender } = render(
      <AutoComplete
        label="Search"
        defaultValue="hello"
        clearable
        hint="Type to search"
        onValueChange={onValueChange}
        onClear={onClear}
        options={options}
      />,
    )

    expect(screen.getByText('Type to search')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
    expect(onClear).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenCalledWith('')

    rerender(
      <AutoComplete label="Search" options={options} errorMessage="Required field" disabled />,
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Required field')
    expect(screen.getByLabelText('Search')).toBeDisabled()
  })

  it('supports menuRadius normal (4px) and large (12px)', () => {
    const { rerender } = render(
      <AutoComplete
        label="Framework"
        options={options}
        menuRadius="normal"
        classNames={{ popup: 'ac-popup' }}
      />,
    )

    const input = screen.getByLabelText('Framework')
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'user' } })
    expect(document.querySelector('.ac-popup')).toHaveClass('rounded-shape-xs')
    expect(document.querySelector('.ac-popup')).toHaveAttribute('data-menu-radius', 'normal')

    rerender(
      <AutoComplete
        label="Framework"
        options={options}
        menuRadius="large"
        classNames={{ popup: 'ac-popup' }}
      />,
    )
    expect(document.querySelector('.ac-popup')).toHaveClass('rounded-shape-md')
    expect(document.querySelector('.ac-popup')).toHaveAttribute('data-menu-radius', 'large')
  })

  it('supports maxLength and forwards native input attributes/events via ...rest', () => {
    const onFocus = vi.fn()
    const onBlur = vi.fn()
    const onInput = vi.fn()
    const onKeyDown = vi.fn()

    render(
      <AutoComplete
        label="Tag"
        options={options}
        maxLength={12}
        tabIndex={1}
        enterKeyHint="search"
        aria-describedby="tag-help"
        data-testid="ac-input"
        onFocus={onFocus}
        onBlur={onBlur}
        onInput={onInput}
        onKeyDown={onKeyDown}
      />,
    )

    const input = screen.getByTestId('ac-input')
    expect(input).toHaveAttribute('maxlength', '12')
    expect(input).toHaveAttribute('tabindex', '1')
    expect(input).toHaveAttribute('enterkeyhint', 'search')
    expect(input).toHaveAttribute('aria-describedby', 'tag-help')

    fireEvent.focus(input)
    fireEvent.input(input, { target: { value: 'abc' } })
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    fireEvent.blur(input)

    expect(onFocus).toHaveBeenCalledTimes(1)
    expect(onInput).toHaveBeenCalledTimes(1)
    expect(onKeyDown).toHaveBeenCalledTimes(1)
    expect(onBlur).toHaveBeenCalledTimes(1)
  })

  it('blurs and unfloats label when clicking outside without selecting an option', async () => {
    const user = userEvent.setup()
    render(
      <div>
        <AutoComplete label="Email" options={options} />
        <button type="button" data-testid="autocomplete-outside">
          Outside
        </button>
      </div>,
    )

    const input = screen.getByLabelText('Email')
    const label = screen.getByText('Email')

    await user.click(input)
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument()
      expect(label).toHaveAttribute('data-focused')
      expect(label).toHaveAttribute('data-floating')
    })

    const fieldRoot = label.closest('div[data-focused]')
    expect(fieldRoot).toHaveAttribute('data-focused')
    expect(fieldRoot).toHaveAttribute('data-floating')

    await user.click(screen.getByTestId('autocomplete-outside'))

    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
      expect(input).not.toHaveFocus()
      expect(label).not.toHaveAttribute('data-focused')
      expect(label).not.toHaveAttribute('data-floating')
      expect(fieldRoot).not.toHaveAttribute('data-focused')
      expect(fieldRoot).not.toHaveAttribute('data-floating')
    })
  })
})
