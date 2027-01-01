import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createRef, useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Switch } from './index'

describe('Switch', () => {
  it('renders an unchecked classic switch by default and toggles uncontrolled state', () => {
    const onCheckedChange = vi.fn()
    render(<Switch aria-label="Notifications" onCheckedChange={onCheckedChange} />)

    const control = screen.getByRole('switch', { name: 'Notifications' })
    expect(control).toHaveAttribute('data-variant', 'classic')
    expect(control).toHaveAttribute('aria-checked', 'false')
    expect(control).toHaveAttribute('data-unchecked', '')
    expect(control).toHaveClass('h-6', 'w-10')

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

  it('applies md3 capsule variant, semantic color, and size classes', () => {
    const { rerender } = render(
      <Switch aria-label="Accent" variant="md3" color="danger" size="large" />,
    )
    const control = screen.getByRole('switch', { name: 'Accent' })
    expect(control).toHaveAttribute('data-variant', 'md3')
    expect(control).toHaveClass('h-9', 'w-[60px]')
    expect(control.querySelector('span[aria-hidden="true"]')).toHaveClass(
      'data-[checked]:bg-danger',
    )

    rerender(<Switch aria-label="Accent" variant="md3" color="success" size="small" />)
    expect(control).toHaveClass('h-6', 'w-10')
    expect(control.querySelector('span[aria-hidden="true"]')).toHaveClass(
      'data-[checked]:bg-success',
    )
  })

  it('supports activeColor, inactiveColor, and errorMessage override', () => {
    const { rerender } = render(
      <Switch
        aria-label="Custom colors"
        defaultChecked={false}
        activeColor="#ff9800"
        inactiveColor="#607d8b"
      />,
    )
    const control = screen.getByRole('switch', { name: 'Custom colors' })
    const track = control.querySelector('span[aria-hidden="true"]') as HTMLElement
    expect(track.style.backgroundColor).toBe('#607d8b')

    fireEvent.click(control)
    expect(track.style.backgroundColor).toBe('#ff9800')

    rerender(
      <Switch
        aria-label="Custom colors"
        defaultChecked
        activeColor="#ff9800"
        errorMessage="Must stay enabled"
      />,
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Must stay enabled')
    expect(screen.getByRole('switch', { name: 'Custom colors' })).toHaveAttribute(
      'aria-invalid',
      'true',
    )
  })

  it('renders inline SVG spinner and prevents toggling when loading', () => {
    const onCheckedChange = vi.fn()
    render(<Switch aria-label="Sync" loading onCheckedChange={onCheckedChange} />)

    const control = screen.getByRole('switch', { name: 'Sync' })
    expect(control).toBeDisabled()
    expect(control).toHaveAttribute('aria-busy', 'true')
    expect(control).toHaveAttribute('data-loading', '')
    const spinner = control.querySelector('svg')
    expect(spinner).toBeInTheDocument()
    expect(spinner).toHaveClass('size-4')
    expect(spinner).not.toHaveClass('h-[75%]')

    fireEvent.click(control)
    expect(onCheckedChange).not.toHaveBeenCalled()
  })

  it('supports sync and async beforeChange guards', async () => {
    const onCheckedChange = vi.fn()
    const { rerender } = render(
      <Switch
        aria-label="Guard"
        defaultChecked={false}
        beforeChange={() => false}
        onCheckedChange={onCheckedChange}
      />,
    )

    const control = screen.getByRole('switch', { name: 'Guard' })
    fireEvent.click(control)
    expect(control).toHaveAttribute('aria-checked', 'false')
    expect(onCheckedChange).not.toHaveBeenCalled()

    let resolveGuard: ((val: boolean) => void) | undefined
    rerender(
      <Switch
        aria-label="Guard"
        defaultChecked={false}
        beforeChange={() =>
          new Promise<boolean>((resolve) => {
            resolveGuard = resolve
          })
        }
        onCheckedChange={onCheckedChange}
      />,
    )

    fireEvent.click(control)
    expect(control).toHaveAttribute('aria-busy', 'true')
    expect(control).toHaveAttribute('aria-checked', 'false')

    await act(async () => {
      resolveGuard?.(true)
    })

    await waitFor(() => {
      expect(control).toHaveAttribute('aria-checked', 'true')
      expect(control).not.toHaveAttribute('aria-busy')
      expect(onCheckedChange).toHaveBeenCalledWith(true)
    })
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
        classNames={{
          root: 'custom-root',
          track: 'custom-track',
          ripple: 'custom-ripple',
          thumb: 'custom-thumb',
        }}
      />,
    )

    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
    expect(ref.current).toHaveClass('custom-root', 'ring-4')
    expect(ref.current?.querySelector('.custom-track')).toBeInTheDocument()
    expect(ref.current?.querySelector('.custom-ripple')).toBeInTheDocument()
    expect(ref.current?.querySelector('.custom-thumb')).toBeInTheDocument()
  })

  it('supports closeColor, buttonElevation, and loadingColor props', () => {
    const { rerender } = render(<Switch aria-label="Sw" closeColor="#112233" />)
    const control = screen.getByRole('switch', { name: 'Sw' })
    const track = control.querySelector('span[aria-hidden="true"]') as HTMLElement
    expect(track.style.backgroundColor).toBe('#112233')
    const ripple = control.querySelectorAll(':scope > span')[1] as HTMLElement
    expect(ripple.firstElementChild).toHaveClass('shadow-elevation-2')

    rerender(<Switch aria-label="Sw" closeColor="#112233" buttonElevation={false} />)
    expect(ripple.firstElementChild).not.toHaveClass('shadow-elevation-2')

    rerender(<Switch aria-label="Sw" loading loadingColor="#ff8800" />)
    const spinner = control.querySelector('svg') as SVGElement
    expect(spinner.style.color).toBe('#ff8800')
  })

  it('supports lazyChange and rest attribute forwarding', () => {
    const onCheckedChange = vi.fn()
    const onFocus = vi.fn()
    render(
      <Switch
        aria-label="Lazy"
        data-testid="lazy-switch"
        lazyChange
        defaultChecked={false}
        onCheckedChange={onCheckedChange}
        onFocus={onFocus}
      />,
    )

    const control = screen.getByTestId('lazy-switch')
    fireEvent.focus(control)
    expect(onFocus).toHaveBeenCalledTimes(1)

    fireEvent.click(control)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(control).toHaveAttribute('aria-checked', 'false')
  })

  it('uses theme tokens instead of arbitrary dark overrides on classic track and thumb', () => {
    render(<Switch aria-label="Theme tokens" variant="classic" defaultChecked />)

    const control = screen.getByRole('switch', { name: 'Theme tokens' })
    const track = control.querySelector('span[aria-hidden="true"]') as HTMLElement
    const ripple = control.querySelectorAll(':scope > span')[1] as HTMLElement
    const thumb = ripple.firstElementChild as HTMLElement

    for (const el of [track, thumb]) {
      expect(el.className).not.toContain('.dark_&')
      expect(el.className).not.toContain('data-theme=dark')
      expect(el.className).not.toContain('#727272')
      expect(el).toHaveClass('data-[checked]:bg-primary')
    }
    expect(track).toHaveClass(
      'bg-switch-track-background',
      'opacity-[var(--opacity-disabled)]',
      'h-[14.4px]',
      'w-[38px]',
      'rounded-[calc(20px*2/3)]',
    )
    expect(ripple).toHaveClass('size-10', '-left-2.5', 'data-[checked]:left-2.5')
    expect(thumb).toHaveClass(
      'bg-switch-handle-background',
      'text-primary',
      'size-5',
      'data-[checked]:bg-primary',
      'data-[checked]:text-on-primary',
    )
  })

  it('uses mapped MD3 variant tokens for the md3 track border and thumb', () => {
    render(<Switch aria-label="MD3 tokens" variant="md3" />)

    const control = screen.getByRole('switch', { name: 'MD3 tokens' })
    const track = control.querySelector('span[aria-hidden="true"]') as HTMLElement
    const ripple = control.querySelectorAll(':scope > span')[1] as HTMLElement
    const thumb = ripple.firstElementChild as HTMLElement

    expect(track).toHaveClass(
      'border-switch-variant-track-border-color',
      'bg-surface-container-highest',
      'border-2',
      'rounded-full',
      'h-full',
      'w-full',
    )
    expect(ripple).toHaveClass('size-10', '-left-1', 'data-[checked]:left-4')
    expect(thumb).toHaveClass(
      'bg-switch-variant-handle-background',
      'text-on-primary',
      'size-6',
      'data-[checked]:bg-on-primary',
      'data-[checked]:text-primary',
    )
  })

  it('uses contrasting thumb color on md3 switch in error state', () => {
    render(<Switch aria-label="Error md3" variant="md3" errorMessage="Required" />)

    const control = screen.getByRole('switch', { name: 'Error md3' })
    const track = control.querySelector('span[aria-hidden="true"]') as HTMLElement
    const ripple = control.querySelectorAll(':scope > span')[1] as HTMLElement
    const thumb = ripple.firstElementChild as HTMLElement

    expect(track).toHaveClass('bg-danger', 'data-[checked]:bg-danger')
    expect(thumb).toHaveClass('bg-on-danger', 'text-danger', 'data-[checked]:bg-on-danger')
  })
})
