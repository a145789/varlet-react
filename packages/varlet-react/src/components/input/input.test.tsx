import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Form } from '../form'
import { Input } from './index'

describe('Input', () => {
  it('renders uncontrolled input and updates value via onValueChange', () => {
    const onValueChange = vi.fn()
    render(
      <Input
        label="Username"
        placeholder="Enter username"
        defaultValue="init"
        onValueChange={onValueChange}
      />,
    )

    const input = screen.getByLabelText('Username')
    expect(input).toHaveValue('init')
    expect(input).toHaveAttribute('placeholder', 'Enter username')
    expect(input).toHaveClass('h-6', 'text-base', 'leading-[inherit]')

    fireEvent.change(input, { target: { value: 'alice' } })
    expect(input).toHaveValue('alice')
    expect(onValueChange).toHaveBeenCalledWith('alice')
  })

  it('supports controlled value, clearable button, and onClear callback', () => {
    const onValueChange = vi.fn()
    const onClear = vi.fn()
    const { rerender } = render(
      <Input
        label="Search"
        value="query"
        clearable
        onValueChange={onValueChange}
        onClear={onClear}
      />,
    )

    const clearBtn = screen.getByRole('button', { name: 'Clear' })
    fireEvent.click(clearBtn)

    expect(onValueChange).toHaveBeenCalledWith('')
    expect(onClear).toHaveBeenCalledTimes(1)

    rerender(
      <Input label="Search" value="" clearable onValueChange={onValueChange} onClear={onClear} />,
    )
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument()
  })

  it('renders textarea mode with rows, maxLength, and showCount', () => {
    const textareaRef = createRef<HTMLTextAreaElement>()
    render(
      <Input
        ref={textareaRef}
        textarea
        rows={5}
        label="Notes"
        defaultValue="hello"
        maxLength={20}
        showCount
      />,
    )

    const textarea = screen.getByLabelText('Notes')
    expect(textarea.tagName).toBe('TEXTAREA')
    expect(textarea).toHaveClass('h-auto', 'min-h-6')
    expect(textarea).toHaveAttribute('rows', '5')
    expect(textarea).toHaveAttribute('maxlength', '20')
    expect(textareaRef.current).toBe(textarea)
    expect(screen.getByText('5/20')).toBeInTheDocument()
  })

  it('renders prefix, suffix, hint, and errorMessage (error overrides hint)', () => {
    const { rerender } = render(
      <Input
        label="Price"
        prefix={<span>$</span>}
        suffix={<span>USD</span>}
        hint="Enter net amount"
        variant="outlined"
        size="small"
      />,
    )

    expect(screen.getByText('$')).toBeInTheDocument()
    expect(screen.getByText('USD')).toBeInTheDocument()
    expect(screen.getByText('Enter net amount')).toBeInTheDocument()

    rerender(
      <Input
        label="Price"
        prefix={<span>$</span>}
        suffix={<span>USD</span>}
        hint="Enter net amount"
        errorMessage="Invalid amount"
        variant="outlined"
        size="small"
      />,
    )

    expect(screen.queryByText('Enter net amount')).not.toBeInTheDocument()
    const errorEl = screen.getByRole('alert')
    expect(errorEl).toHaveTextContent('Invalid amount')
    expect(screen.getByLabelText('Price')).toHaveAttribute('aria-invalid', 'true')
  })

  it('inherits disabled and readOnly from FormContext and hides clear button', () => {
    render(
      <Form disabled readOnly>
        <Input label="Field" defaultValue="abc" clearable />
      </Form>,
    )

    const input = screen.getByLabelText('Field')
    expect(input).toBeDisabled()
    expect(input).toHaveAttribute('readonly')
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument()
  })

  it('forwards native ref to HTMLInputElement', () => {
    const inputRef = createRef<HTMLInputElement>()
    render(<Input ref={inputRef} label="Name" />)
    expect(inputRef.current).toBeInstanceOf(HTMLInputElement)
  })

  it('floats label on focus, value, or composition and hides placeholder until floated', () => {
    const { container, rerender } = render(
      <Input label="Email" placeholder="name@example.com" defaultValue="" />,
    )

    const input = screen.getByLabelText('Email')
    const label = container.querySelector('label')
    expect(label).not.toBeNull()
    expect(label).not.toHaveAttribute('data-floating')
    expect(input).toHaveClass('placeholder:opacity-0')

    fireEvent.focus(input)
    expect(label).toHaveAttribute('data-floating')
    expect(input).toHaveClass('placeholder:opacity-100')

    fireEvent.blur(input)
    expect(label).not.toHaveAttribute('data-floating')
    expect(input).toHaveClass('placeholder:opacity-0')

    fireEvent.compositionStart(input)
    expect(label).toHaveAttribute('data-floating')
    fireEvent.compositionEnd(input)
    expect(label).not.toHaveAttribute('data-floating')

    rerender(<Input label="Email" placeholder="name@example.com" value="hi@varlet.dev" />)
    expect(label).toHaveAttribute('data-floating')
    expect(input).toHaveClass('placeholder:opacity-100')
  })

  it('renders standard, outlined (with fieldset/legend notch), and filled variants', () => {
    const { container, rerender } = render(
      <Input variant="standard" label="Standard" placeholder="Type here" />,
    )
    expect(container.querySelector('fieldset')).toBeNull()

    rerender(<Input variant="outlined" label="Outlined" placeholder="Type here" />)
    const fieldset = container.querySelector('fieldset')
    const legend = container.querySelector('legend')
    expect(fieldset).toHaveAttribute('aria-hidden', 'true')
    expect(legend).toHaveTextContent('Outlined')

    rerender(<Input variant="filled" label="Filled" placeholder="Type here" />)
    expect(container.querySelector('fieldset')).toBeNull()
    expect(screen.getByLabelText('Filled')).toBeInTheDocument()
  })

  it('supports textarea resize toggle and autoFocus', () => {
    const { rerender } = render(<Input textarea label="Bio" autoFocus />)
    const textarea = screen.getByLabelText('Bio')
    expect(textarea).toHaveClass('resize-none')
    expect(document.activeElement).toBe(textarea)

    rerender(<Input textarea resize label="Bio" />)
    expect(screen.getByLabelText('Bio')).toHaveClass('resize-y')
  })

  it('forwards native attributes and events via ...rest on input and textarea', () => {
    const onFocus = vi.fn()
    const onBlur = vi.fn()
    const onChange = vi.fn()
    const onClick = vi.fn()
    const onKeyDown = vi.fn()
    const onValueChange = vi.fn()

    const { rerender } = render(
      <Input
        label="Code"
        tabIndex={2}
        autoComplete="one-time-code"
        inputMode="numeric"
        enterKeyHint="done"
        aria-describedby="code-desc"
        data-testid="rest-input"
        onFocus={onFocus}
        onBlur={onBlur}
        onChange={onChange}
        onClick={onClick}
        onKeyDown={onKeyDown}
        onValueChange={onValueChange}
      />,
    )

    const input = screen.getByTestId('rest-input')
    expect(input).toHaveAttribute('tabindex', '2')
    expect(input).toHaveAttribute('autocomplete', 'one-time-code')
    expect(input).toHaveAttribute('inputmode', 'numeric')
    expect(input).toHaveAttribute('enterkeyhint', 'done')
    expect(input).toHaveAttribute('aria-describedby', 'code-desc')

    fireEvent.focus(input)
    fireEvent.click(input)
    fireEvent.keyDown(input, { key: 'Enter' })
    fireEvent.change(input, { target: { value: '1234' } })
    fireEvent.blur(input)

    expect(onFocus).toHaveBeenCalledTimes(1)
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onKeyDown).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onValueChange).toHaveBeenCalledWith('1234')
    expect(onBlur).toHaveBeenCalledTimes(1)

    rerender(
      <Input
        textarea
        label="Notes"
        tabIndex={3}
        enterKeyHint="send"
        data-testid="rest-textarea"
        onFocus={onFocus}
        onChange={onChange}
        onKeyDown={onKeyDown}
        onValueChange={onValueChange}
      />,
    )

    const textarea = screen.getByTestId('rest-textarea')
    expect(textarea).toHaveAttribute('tabindex', '3')
    expect(textarea).toHaveAttribute('enterkeyhint', 'send')
    fireEvent.change(textarea, { target: { value: 'hi' } })
    fireEvent.keyDown(textarea, { key: 'a' })
    expect(onChange).toHaveBeenCalledTimes(2)
    expect(onKeyDown).toHaveBeenCalledTimes(2)
    expect(onValueChange).toHaveBeenLastCalledWith('hi')
  })
})
