import { fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Switch } from './index'

describe('Switch', () => {
  it('renders an unchecked MD3 switch by default and toggles uncontrolled state', () => {
    const onCheckedChange = vi.fn()
    render(<Switch aria-label="Notifications" onCheckedChange={onCheckedChange} />)

    const control = screen.getByRole('switch', { name: 'Notifications' })
    expect(control).toHaveAttribute('aria-checked', 'false')
    expect(control).toHaveAttribute('data-unchecked', '')

    fireEvent.click(control)
    expect(control).toHaveAttribute('aria-checked', 'true')
    expect(control).toHaveAttribute('data-checked', '')
    expect(onCheckedChange).toHaveBeenCalledWith(true)
  })

  it('supports controlled checked state', () => {
    function Controlled(): ReactNode {
      const [checked, setChecked] = useState(false)
      return <Switch aria-label="Dark mode" checked={checked} onCheckedChange={setChecked} />
    }

    render(<Controlled />)
    const control = screen.getByRole('switch', { name: 'Dark mode' })

    expect(control).toHaveAttribute('aria-checked', 'false')
    fireEvent.click(control)
    expect(control).toHaveAttribute('aria-checked', 'true')
  })

  it('applies semantic color and size classes', () => {
    const { rerender } = render(<Switch aria-label="Accent" color="danger" size="large" />)
    const control = screen.getByRole('switch', { name: 'Accent' })
    expect(control).toHaveClass('h-9', 'w-[60px]', 'data-[checked]:bg-danger')

    rerender(<Switch aria-label="Accent" color="success" size="small" />)
    expect(control).toHaveClass('h-6', 'w-10', 'data-[checked]:bg-success')
  })

  it('renders inline SVG spinner and prevents toggling when loading', () => {
    const onCheckedChange = vi.fn()
    render(<Switch aria-label="Sync" loading onCheckedChange={onCheckedChange} />)

    const control = screen.getByRole('switch', { name: 'Sync' })
    expect(control).toBeDisabled()
    expect(control).toHaveAttribute('aria-busy', 'true')
    expect(control).toHaveAttribute('data-loading', '')
    expect(control.querySelector('svg')).toBeInTheDocument()

    fireEvent.click(control)
    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it('ignores clicks when disabled or readOnly', () => {
    const onCheckedChange = vi.fn()
    const { rerender } = render(
      <Switch aria-label="Option" disabled onCheckedChange={onCheckedChange} />,
    )
    const control = screen.getByRole('switch', { name: 'Option' })

    fireEvent.click(control)
    expect(onCheckedChange).not.toHaveBeenCalled()

    rerender(<Switch aria-label="Option" readOnly onCheckedChange={onCheckedChange} />)
    fireEvent.click(control)
    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it('supports React 19 native ref prop and classNames slots', () => {
    const ref = createRef<HTMLButtonElement>()
    render(
      <Switch
        ref={ref}
        aria-label="Custom"
        className="ring-4"
        classNames={{ root: 'custom-root', thumb: 'custom-thumb' }}
      />,
    )

    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
    expect(ref.current).toHaveClass('custom-root', 'ring-4')
    expect(ref.current?.querySelector('.custom-thumb')).toBeInTheDocument()
  })
})
