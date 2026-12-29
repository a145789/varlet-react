import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { VarletProvider } from '../../provider/varlet-provider'
import { Button } from './index'

describe('Button', () => {
  it('renders with default MD3 filled variant classes', () => {
    render(<Button>Submit</Button>)
    const button = screen.getByRole('button', { name: 'Submit' })

    expect(button).toBeInTheDocument()
    expect(button).toHaveClass(
      'bg-surface-container-high',
      'text-on-surface',
      'h-9',
      'rounded-full',
    )
  })

  it('supports orthogonal variant, color, size, shape, and block props', () => {
    const { rerender } = render(
      <Button variant="filled" color="primary" size="large" block>
        Primary
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Primary' })
    expect(button).toHaveClass('bg-primary', 'text-on-primary', 'h-11', 'w-full')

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
    expect(button).toHaveClass('border-success', 'text-success', 'h-5')

    rerender(
      <Button variant="text" color="info">
        Info
      </Button>,
    )
    expect(button).toHaveClass('bg-transparent', 'text-info')

    rerender(
      <Button variant="elevated" color="warning" shape="fab">
        Fab
      </Button>,
    )
    expect(button).toHaveClass(
      'bg-surface-container-low',
      'text-warning',
      'var-elevation-1',
      'w-14',
      'h-14',
    )

    rerender(
      <Button shape="round" size="normal">
        R
      </Button>,
    )
    expect(button).toHaveClass('w-9', 'h-9', 'rounded-full', 'p-0')
  })

  it('renders loading spinner and disables button when loading is true', () => {
    const onClick = vi.fn()
    render(
      <Button loading onClick={onClick}>
        Saving
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Saving' })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('data-loading', '')
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(button.querySelector('svg')).toBeInTheDocument()

    fireEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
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
    expect(button.querySelector('svg')).toBeInTheDocument()

    await act(async () => {
      resolveTask()
    })

    expect(button).not.toBeDisabled()
    expect(button).not.toHaveAttribute('data-loading')
  })

  it('respects disabled state', () => {
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Disabled
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Disabled' })

    expect(button).toBeDisabled()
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
    expect(button).not.toHaveClass('px-4')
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
})
