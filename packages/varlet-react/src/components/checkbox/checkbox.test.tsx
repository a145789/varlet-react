import { fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Checkbox, CheckboxGroup } from './index'

describe('Checkbox', () => {
  it('renders unchecked by default and toggles with checkmark SVG', () => {
    const onCheckedChange = vi.fn()
    render(<Checkbox onCheckedChange={onCheckedChange}>Accept terms</Checkbox>)

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' })
    expect(checkbox).toHaveAttribute('aria-checked', 'false')
    expect(checkbox.querySelector('svg')).not.toBeInTheDocument()
    expect(checkbox.parentElement).toHaveClass('w-fit')

    fireEvent.click(checkbox)
    expect(checkbox).toHaveAttribute('aria-checked', 'true')
    expect(checkbox).toHaveAttribute('data-checked', '')
    expect(checkbox.querySelector('svg')).toBeInTheDocument()
    expect(onCheckedChange).toHaveBeenCalledWith(true)
  })

  it('renders minus bar SVG when indeterminate', () => {
    render(<Checkbox indeterminate>Select all</Checkbox>)

    const checkbox = screen.getByRole('checkbox', { name: 'Select all' })
    expect(checkbox).toHaveAttribute('aria-checked', 'mixed')
    expect(checkbox).toHaveAttribute('data-indeterminate', '')
    const path = checkbox.querySelector('svg path')
    expect(path).toHaveAttribute('d', 'M3.5 8h9')
  })

  it('supports controlled checked state and semantic colors/sizes', () => {
    function Controlled(): ReactNode {
      const [checked, setChecked] = useState(true)
      return (
        <Checkbox color="danger" size="large" checked={checked} onCheckedChange={setChecked}>
          Danger
        </Checkbox>
      )
    }

    render(<Controlled />)
    const checkbox = screen.getByRole('checkbox', { name: 'Danger' })
    expect(checkbox).toHaveClass('h-6', 'w-6', 'data-[checked]:bg-danger')
    expect(checkbox).toHaveAttribute('aria-checked', 'true')

    fireEvent.click(checkbox)
    expect(checkbox).toHaveAttribute('aria-checked', 'false')
  })

  it('toggles when clicking the wrapping label text', () => {
    render(<Checkbox>Subscribe</Checkbox>)
    const checkbox = screen.getByRole('checkbox', { name: 'Subscribe' })

    fireEvent.click(screen.getByText('Subscribe'))
    expect(checkbox).toHaveAttribute('aria-checked', 'true')
  })

  it('supports React 19 native ref prop and classNames slots', () => {
    const ref = createRef<HTMLButtonElement>()
    render(
      <Checkbox
        ref={ref}
        defaultChecked
        className="outer-class"
        classNames={{
          root: 'custom-root',
          control: 'custom-control',
          indicator: 'custom-indicator',
          label: 'custom-label',
        }}
      >
        Item
      </Checkbox>,
    )

    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
    expect(ref.current).toHaveAttribute('role', 'checkbox')
    expect(ref.current).toHaveClass('custom-control')
    expect(ref.current?.querySelector('.custom-indicator')).toBeInTheDocument()
    const label = screen.getByText('Item')
    expect(label).toHaveClass('custom-label')
    expect(label.parentElement).toHaveClass('custom-root', 'outer-class')
  })

  it('supports CheckboxGroup value updates, direction, and cascaded color/size', () => {
    const onValueChange = vi.fn()
    render(
      <CheckboxGroup
        defaultValue={['a']}
        onValueChange={onValueChange}
        direction="vertical"
        color="success"
        size="small"
      >
        <Checkbox value="a">Alpha</Checkbox>
        <Checkbox value="b">Beta</Checkbox>
      </CheckboxGroup>,
    )

    const alpha = screen.getByRole('checkbox', { name: 'Alpha' })
    const beta = screen.getByRole('checkbox', { name: 'Beta' })

    expect(alpha).toHaveAttribute('aria-checked', 'true')
    expect(beta).toHaveAttribute('aria-checked', 'false')
    expect(alpha).toHaveClass('h-4', 'w-4', 'data-[checked]:bg-success')
    expect(alpha.closest('[role="group"]')).toHaveClass('flex-col')

    fireEvent.click(beta)
    expect(beta).toHaveAttribute('aria-checked', 'true')
    expect(onValueChange).toHaveBeenCalledWith(['a', 'b'])
  })

  it('disables all children when CheckboxGroup is disabled', () => {
    render(
      <CheckboxGroup disabled>
        <Checkbox value="a">One</Checkbox>
        <Checkbox value="b">Two</Checkbox>
      </CheckboxGroup>,
    )

    const one = screen.getByRole('checkbox', { name: 'One' })
    const two = screen.getByRole('checkbox', { name: 'Two' })

    expect(one).toBeDisabled()
    expect(two).toBeDisabled()
    expect(one.parentElement).toHaveAttribute('data-disabled', '')
  })

  it('supports CheckboxGroup options, max limit, and rest forwarding', () => {
    const onValueChange = vi.fn()
    const onFocus = vi.fn()
    render(
      <CheckboxGroup
        data-testid="cb-group"
        max={2}
        defaultValue={['a']}
        onValueChange={onValueChange}
        options={[
          { label: 'Alpha', value: 'a' },
          { label: 'Beta', value: 'b' },
          { label: 'Gamma', value: 'c' },
          { label: 'Delta', value: 'd', disabled: true },
        ]}
      />,
    )

    expect(screen.getByTestId('cb-group')).toBeInTheDocument()
    const beta = screen.getByRole('checkbox', { name: 'Beta' })
    const gamma = screen.getByRole('checkbox', { name: 'Gamma' })
    const delta = screen.getByRole('checkbox', { name: 'Delta' })
    expect(delta).toBeDisabled()

    fireEvent.click(beta)
    expect(onValueChange).toHaveBeenLastCalledWith(['a', 'b'])
    expect(beta).toHaveAttribute('aria-checked', 'true')

    fireEvent.click(gamma)
    expect(gamma).toHaveAttribute('aria-checked', 'false')
    expect(onValueChange).toHaveBeenCalledTimes(1)

    fireEvent.click(beta)
    expect(onValueChange).toHaveBeenLastCalledWith(['a'])

    render(
      <Checkbox data-testid="solo-cb" onFocus={onFocus}>
        Solo
      </Checkbox>,
    )
    const solo = screen.getByTestId('solo-cb')
    fireEvent.focus(solo)
    expect(onFocus).toHaveBeenCalledTimes(1)
  })
})
