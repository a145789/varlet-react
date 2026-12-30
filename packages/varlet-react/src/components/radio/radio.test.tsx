import { fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Radio, RadioGroup } from './index'

describe('Radio & RadioGroup', () => {
  it('selects radios inside RadioGroup and fires onValueChange', () => {
    const onValueChange = vi.fn()
    render(
      <RadioGroup defaultValue="a" onValueChange={onValueChange}>
        <Radio value="a">Alpha</Radio>
        <Radio value="b">Beta</Radio>
      </RadioGroup>,
    )

    const alpha = screen.getByRole('radio', { name: 'Alpha' })
    const beta = screen.getByRole('radio', { name: 'Beta' })

    expect(alpha).toHaveAttribute('aria-checked', 'true')
    expect(alpha).toHaveAttribute('data-checked', '')
    expect(beta).toHaveAttribute('aria-checked', 'false')

    fireEvent.click(beta)
    expect(beta).toHaveAttribute('aria-checked', 'true')
    expect(alpha).toHaveAttribute('aria-checked', 'false')
    expect(onValueChange).toHaveBeenCalledWith('b')
  })

  it('supports numeric values and controlled state', () => {
    function Controlled(): ReactNode {
      const [value, setValue] = useState<string | number>(1)
      return (
        <RadioGroup value={value} onValueChange={setValue} color="danger" size="large">
          <Radio value={1}>One</Radio>
          <Radio value={2}>Two</Radio>
        </RadioGroup>
      )
    }

    render(<Controlled />)
    const one = screen.getByRole('radio', { name: 'One' })
    const two = screen.getByRole('radio', { name: 'Two' })

    expect(one).toHaveAttribute('aria-checked', 'true')
    expect(one).toHaveClass('h-6', 'w-6', 'data-[checked]:border-danger')

    fireEvent.click(two)
    expect(one).toHaveAttribute('aria-checked', 'false')
    expect(two).toHaveAttribute('aria-checked', 'true')
  })

  it('toggles when clicking the sibling label text', () => {
    render(
      <RadioGroup>
        <Radio value="opt">Choose option</Radio>
      </RadioGroup>,
    )

    const radio = screen.getByRole('radio', { name: 'Choose option' })
    expect(radio).toHaveAttribute('aria-checked', 'false')

    fireEvent.click(screen.getByText('Choose option'))
    expect(radio).toHaveAttribute('aria-checked', 'true')
  })

  it('applies direction and disabled from RadioGroup', () => {
    const onValueChange = vi.fn()
    render(
      <RadioGroup
        direction="vertical"
        color="success"
        size="small"
        disabled
        onValueChange={onValueChange}
      >
        <Radio value="a">First</Radio>
        <Radio value="b">Second</Radio>
      </RadioGroup>,
    )

    const first = screen.getByRole('radio', { name: 'First' })
    const second = screen.getByRole('radio', { name: 'Second' })
    expect(first.closest('[role="radiogroup"]')).toHaveClass('flex-col')
    expect(first).toHaveClass('h-4', 'w-4', 'data-[checked]:border-success')
    expect(first).toBeDisabled()
    expect(second).toBeDisabled()
    expect(first.parentElement).toHaveAttribute('data-disabled', '')
    fireEvent.click(second)
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('prevents selection changes when RadioGroup is readOnly', () => {
    const onValueChange = vi.fn()
    render(
      <RadioGroup defaultValue="a" readOnly onValueChange={onValueChange}>
        <Radio value="a">First</Radio>
        <Radio value="b">Second</Radio>
      </RadioGroup>,
    )

    expect(screen.getByRole('radio', { name: 'First' })).toHaveAttribute('data-readonly', '')
    fireEvent.click(screen.getByRole('radio', { name: 'Second' }))
    expect(screen.getByRole('radio', { name: 'First' })).toHaveAttribute('aria-checked', 'true')
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('supports React 19 native refs and classNames slots', () => {
    const groupRef = createRef<HTMLDivElement>()
    const radioRef = createRef<HTMLButtonElement>()

    render(
      <RadioGroup ref={groupRef} defaultValue="x" name="choice" className="group-custom">
        <Radio
          ref={radioRef}
          value="x"
          className="outer-class"
          classNames={{
            root: 'custom-root',
            control: 'custom-control',
            indicator: 'custom-indicator',
            label: 'custom-label',
          }}
        >
          Item X
        </Radio>
      </RadioGroup>,
    )

    expect(groupRef.current).toBeInstanceOf(HTMLDivElement)
    expect(groupRef.current).toHaveClass('group-custom')
    expect(radioRef.current).toBeInstanceOf(HTMLButtonElement)
    expect(radioRef.current).toHaveAttribute('role', 'radio')
    expect(radioRef.current).toHaveClass('custom-control')
    expect(radioRef.current?.querySelector('.custom-indicator')).toBeInTheDocument()
    const label = screen.getByText('Item X')
    expect(label).toHaveClass('custom-label')
    expect(label.parentElement).toHaveClass('custom-root', 'outer-class')
  })

  it('supports standalone Radio without children label', () => {
    render(
      <RadioGroup defaultValue="solo">
        <Radio value="solo" aria-label="Solo radio" className="standalone-class" />
      </RadioGroup>,
    )

    const radio = screen.getByRole('radio', { name: 'Solo radio' })
    expect(radio).toHaveClass('standalone-class')
    expect(radio).toHaveAttribute('aria-checked', 'true')
  })

  it('supports RadioGroup options, ariaLabel, and rest forwarding on group and radio', () => {
    const onValueChange = vi.fn()
    const onFocus = vi.fn()
    render(
      <RadioGroup
        ariaLabel="Size options"
        data-testid="radio-group"
        defaultValue="s"
        onValueChange={onValueChange}
        options={[
          { label: 'Small', value: 's' },
          { label: 'Medium', value: 'm' },
          { label: 'Large', value: 'l', disabled: true },
        ]}
      >
        <Radio value="xl" data-testid="extra-radio" onFocus={onFocus}>
          XL
        </Radio>
      </RadioGroup>,
    )

    const group = screen.getByTestId('radio-group')
    expect(group).toHaveAttribute('aria-label', 'Size options')
    expect(screen.getByRole('radio', { name: 'Large' })).toBeDisabled()

    fireEvent.click(screen.getByRole('radio', { name: 'Medium' }))
    expect(onValueChange).toHaveBeenCalledWith('m')

    const extra = screen.getByTestId('extra-radio')
    fireEvent.focus(extra)
    expect(onFocus).toHaveBeenCalledTimes(1)
  })
})
