import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { VarletProvider } from '../../provider/varlet-provider'
import { ButtonGroup } from '../button-group'
import { Button } from './index'

describe('Button', () => {
  it('renders with default MD3 filled variant classes matching Vue Varlet', () => {
    render(<Button>Submit</Button>)
    const button = screen.getByRole('button', { name: 'Submit' })

    expect(button).toBeInTheDocument()
    expect(button).toHaveClass(
      'bg-surface-container-high',
      'text-primary',
      'h-9',
      'px-4',
      'text-sm',
      'leading-[inherit]',
      'rounded-full',
      'var-state-layer',
    )
  })

  it('supports orthogonal variant, color, size, shape, and block props', () => {
    const { rerender } = render(
      <Button variant="filled" color="primary" size="large" block>
        Primary
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Primary' })
    expect(button).toHaveClass('bg-primary', 'text-on-primary', 'h-11', 'px-5.5', 'w-full')

    rerender(
      <Button variant="tonal" color="danger" size="small">
        Danger
      </Button>,
    )
    expect(button).toHaveClass('bg-danger-container', 'text-on-danger-container', 'h-7')

    rerender(
      <Button variant="outlined" color="success" size="mini">
        Success
      </Button>,
    )
    expect(button).toHaveClass('border-current', 'text-success', 'h-5')

    rerender(
      <Button variant="text" color="info">
        Info
      </Button>,
    )
    expect(button).toHaveClass('bg-transparent', 'text-info')

    rerender(
      <Button variant="elevated" color="default">
        Default Elevated
      </Button>,
    )
    expect(button).toHaveClass('bg-surface-container-low', 'text-primary', 'shadow-elevation-2')

    rerender(
      <Button variant="tonal" color="default">
        Default Tonal
      </Button>,
    )
    expect(button).toHaveClass('bg-surface-container-highest', 'text-on-surface-ink')

    rerender(
      <Button variant="elevated" color="warning" shape="fab">
        Fab
      </Button>,
    )
    expect(button).toHaveClass(
      'bg-warning',
      'text-on-warning',
      'shadow-elevation-2',
      'rounded-shape-lg',
      'size-14',
    )

    rerender(
      <Button shape="round" size="normal">
        R
      </Button>,
    )
    expect(button).toHaveClass('h-auto', 'rounded-full', 'p-1.5')
    expect(button).not.toHaveClass('h-9')
  })

  it('renders colored elevated buttons across semantic palette with elevation 2', () => {
    const colors = ['primary', 'info', 'success', 'warning', 'danger'] as const
    render(
      <>
        {colors.map((color) => (
          <Button key={color} variant="elevated" color={color}>
            {color}
          </Button>
        ))}
      </>,
    )

    for (const color of colors) {
      const btn = screen.getByRole('button', { name: color })
      expect(btn).toHaveClass(`bg-${color}`, `text-on-${color}`, 'shadow-elevation-2')
    }
  })

  it('renders loading indicator for all 5 loadingType variants while preserving color', () => {
    const onClick = vi.fn()
    const types = ['circle', 'wave', 'cube', 'rect', 'disappear'] as const

    const { rerender } = render(
      <Button loading loadingType="circle" color="primary" onClick={onClick}>
        Saving
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Saving' })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('data-loading', '')
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(button).toHaveClass('bg-primary', 'text-on-primary')
    expect(button).not.toHaveClass('bg-disabled')

    fireEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()

    for (const type of types) {
      rerender(
        <Button loading loadingType={type} color="primary" loadingColor="#123456">
          Saving
        </Button>,
      )
      const indicator = button.querySelector(`[data-loading-type="${type}"]`) as HTMLElement
      expect(indicator).toBeInTheDocument()
      expect(indicator).toHaveAttribute('role', 'status')
      expect(indicator.style.color).toBe('#123456')
    }
  })

  it('supports custom background (solid and gradient) and textColor props', () => {
    const { rerender } = render(
      <Button background="#66bb6a" textColor="#ffffff">
        Solid
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Solid' })
    expect(button.style.backgroundColor || button.style.background).toBe('#66bb6a')
    expect(button.style.color).toBe('#ffffff')

    const gradient = 'linear-gradient(to bottom right, #6750A4, #D0BCFF)'
    rerender(
      <Button background={gradient} textColor="#fff">
        Gradient
      </Button>,
    )
    expect(button.style.background).toContain('linear-gradient')
    expect(button.style.color).toBe('#fff')
  })

  it('inherits defaults from ButtonGroup context while letting explicit props win', () => {
    render(
      <ButtonGroup variant="tonal" color="primary" size="large">
        <Button>Inherited</Button>
        <Button color="danger" size="small">
          Overridden
        </Button>
      </ButtonGroup>,
    )

    const inherited = screen.getByRole('button', { name: 'Inherited' })
    expect(inherited).toHaveClass('bg-primary-container', 'text-on-primary-container', 'h-11')

    const overridden = screen.getByRole('button', { name: 'Overridden' })
    expect(overridden).toHaveClass('bg-danger-container', 'text-on-danger-container', 'h-7')
    expect(overridden).not.toHaveClass('bg-primary-container')
  })

  it('supports autoLoading when onClick returns a Promise', async () => {
    let resolveTask!: () => void
    const onClick = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveTask = resolve
        }),
    )

    render(
      <Button autoLoading onClick={onClick}>
        Upload
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Upload' })

    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('data-loading', '')
    expect(button.querySelector('[data-loading-type="circle"]')).toBeInTheDocument()

    await act(async () => {
      resolveTask()
    })

    expect(button).not.toBeDisabled()
    expect(button).not.toHaveAttribute('data-loading')
  })

  it('respects disabled state', () => {
    const onClick = vi.fn()
    render(
      <Button disabled color="primary" onClick={onClick}>
        Disabled
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Disabled' })

    expect(button).toBeDisabled()
    expect(button).toHaveClass('bg-disabled', 'text-text-disabled')
    fireEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('supports React 19 native ref prop', () => {
    const ref = createRef<HTMLButtonElement>()
    render(<Button ref={ref}>Ref</Button>)

    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
    expect(ref.current?.textContent).toBe('Ref')
  })

  it('supports render prop polymorphism', () => {
    render(
      <Button nativeButton={false} render={<a href="/docs" />}>
        Docs
      </Button>,
    )
    const link = screen.getByRole('button', { name: 'Docs' })

    expect(link.tagName).toBe('A')
    expect(link).toHaveAttribute('href', '/docs')
  })

  it('merges custom className conflicts via tailwind-merge', () => {
    render(
      <Button variant="filled" color="primary" className="bg-danger px-8">
        Override
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Override' })

    expect(button).toHaveClass('bg-danger', 'px-8')
    expect(button).not.toHaveClass('bg-primary')
  })

  it('lets a plain className background replace the default neutral background', () => {
    render(<Button className="bg-danger">Default Override</Button>)
    const button = screen.getByRole('button', { name: 'Default Override' })

    expect(button).toHaveClass('bg-danger')
    expect(button).not.toHaveClass('bg-surface-container-high')
  })

  it('reads defaults from VarletProvider', () => {
    render(
      <VarletProvider defaults={{ button: { variant: 'tonal', color: 'primary', size: 'large' } }}>
        <Button>Provider Default</Button>
      </VarletProvider>,
    )
    const button = screen.getByRole('button', { name: 'Provider Default' })

    expect(button).toHaveClass('bg-primary-container', 'text-on-primary-container', 'h-11')
  })

  it('supports loadingSize, loadingColor, loadingRadius, and focusable props', () => {
    const { rerender, container } = render(
      <Button loading loadingSize="large" loadingColor="#ff0000" loadingRadius={12}>
        Save
      </Button>,
    )
    const status = container.querySelector('[role="status"]') as HTMLElement
    expect(status.style.color).toBe('#ff0000')
    expect(status.firstElementChild).toHaveStyle({ width: '24px', height: '24px' })

    rerender(<Button focusable={false}>No focus</Button>)
    expect(screen.getByRole('button', { name: 'No focus' })).toHaveAttribute('tabindex', '-1')

    rerender(<Button>Focusable</Button>)
    expect(screen.getByRole('button', { name: 'Focusable' })).not.toHaveAttribute('tabindex', '-1')
  })

  it('supports iconContainer styling matching Vue Varlet MD3 icon-container', () => {
    const { rerender } = render(
      <Button iconContainer color="primary" size="large" aria-label="Add">
        +
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Add' })
    expect(button).toHaveAttribute('data-icon-container', '')
    expect(button).toHaveClass(
      'aspect-square',
      'p-0',
      'w-11',
      'h-11',
      'bg-primary-container',
      'text-on-primary-container',
    )

    rerender(
      <Button iconContainer color="danger" size="small" aria-label="Delete">
        x
      </Button>,
    )
    const dangerBtn = screen.getByRole('button', { name: 'Delete' })
    expect(dangerBtn).toHaveClass('w-7', 'h-7', 'bg-danger-container', 'text-on-danger-container')

    rerender(
      <Button iconContainer color="default" aria-label="Default">
        o
      </Button>,
    )
    const defaultBtn = screen.getByRole('button', { name: 'Default' })
    expect(defaultBtn).toHaveClass(
      'w-9',
      'h-9',
      'bg-surface-container-highest',
      'text-on-surface-ink',
    )
  })
})
