import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vite-plus/test'
import { AppBar } from './index'

describe('AppBar', () => {
  it('renders with default primary color, left title, and elevation level 3', () => {
    render(<AppBar title="Home" />)

    const header = screen.getByRole('banner')
    expect(header).toHaveClass(
      'bg-[var(--app-bar-color)]',
      'text-[var(--app-bar-text-color)]',
      'shadow-elevation-3',
    )
    expect(header).toHaveAttribute('data-title-position', 'left')
    expect(screen.getByText('Home')).toHaveClass('text-left')
  })

  it('supports surface and default preset colors as well as custom color and textColor', () => {
    const { rerender } = render(<AppBar title="Surface" color="surface" elevation={false} />)
    let header = screen.getByRole('banner')
    expect(header).toHaveClass('bg-surface', 'text-on-surface')
    expect(header).not.toHaveClass('shadow-elevation-3')

    rerender(<AppBar title="Default" color="default" elevation={4} />)
    header = screen.getByRole('banner')
    expect(header).toHaveClass('bg-surface-container', 'text-on-surface', 'shadow-elevation-4')

    rerender(<AppBar title="Custom" color="rgb(10, 20, 30)" textColor="rgb(240, 240, 240)" />)
    header = screen.getByRole('banner')
    expect(header).toHaveStyle({
      background: 'rgb(10, 20, 30)',
      color: 'rgb(240, 240, 240)',
    })

    const gradient = 'linear-gradient(135deg, rgb(102, 126, 234) 0%, rgb(118, 75, 162) 100%)'
    rerender(<AppBar title="Gradient" color={gradient} />)
    header = screen.getByRole('banner')
    expect(header.style.background).toBe(gradient)
  })

  it('renders centered title, left/right slots, and extension children', () => {
    render(
      <AppBar
        title="Settings"
        titlePosition="center"
        left={<button type="button">Back</button>}
        right={<button type="button">Save</button>}
        classNames={{
          root: 'slot-root',
          left: 'slot-left',
          title: 'slot-title',
          right: 'slot-right',
          content: 'slot-content',
        }}
      >
        <div>Extension tabs</div>
      </AppBar>,
    )

    const header = screen.getByRole('banner')
    expect(header).toHaveClass('slot-root')
    expect(header).toHaveAttribute('data-title-position', 'center')
    expect(screen.getByText('Settings')).toHaveClass('slot-title', 'text-center')
    expect(screen.getByRole('button', { name: 'Back' }).parentElement).toHaveClass('slot-left')
    expect(screen.getByRole('button', { name: 'Save' }).parentElement).toHaveClass('slot-right')
    expect(screen.getByText('Extension tabs').parentElement).toHaveClass('slot-content')
  })

  it('applies round, fixed, sticky, safeAreaTop, zIndex, and forwards native ref', () => {
    const ref = createRef<HTMLElement>()
    render(
      <AppBar ref={ref} title="Fixed" round fixed safeAreaTop zIndex={30} className="custom-bar" />,
    )

    const header = screen.getByRole('banner')
    expect(ref.current).toBe(header)
    expect(header).toHaveClass(
      'rounded-shape-xs',
      'fixed',
      'top-0',
      'left-0',
      'right-0',
      'pt-[env(safe-area-inset-top)]',
      'custom-bar',
    )
    expect(header).toHaveStyle({ zIndex: 30 })
    expect(header).toHaveAttribute('data-fixed', '')
    expect(header).toHaveAttribute('data-round', '')

    render(<AppBar title="Sticky" sticky />)
    const bars = screen.getAllByRole('banner')
    expect(bars[1]).toHaveClass('sticky', 'top-0')
    expect(bars[1]).toHaveAttribute('data-sticky', '')
  })

  it('supports titlePosition="right" and size="large"', () => {
    const { rerender } = render(<AppBar title="Right Aligned" titlePosition="right" />)
    let header = screen.getByRole('banner')
    expect(header).toHaveAttribute('data-title-position', 'right')
    expect(header).toHaveAttribute('data-size', 'normal')
    expect(screen.getByText('Right Aligned')).toHaveClass('text-right')
    expect(header.firstElementChild).toHaveClass('h-[54px]')

    rerender(
      <AppBar
        title="Large Bar"
        size="large"
        titlePosition="right"
        left={<button type="button">Back</button>}
      />,
    )
    header = screen.getByRole('banner')
    expect(header).toHaveAttribute('data-size', 'large')
    expect(header).toHaveAttribute('data-title-position', 'right')
    expect(header.firstElementChild).toHaveClass('h-16')
    expect(screen.getByText('Large Bar')).toHaveClass('text-right')
  })

  it('supports image, imageLinearGradient, and border props', () => {
    const { rerender } = render(
      <AppBar
        title="Banner"
        image="https://example.com/banner.jpg"
        color="rgb(10, 20, 30)"
        textColor="rgb(255, 255, 255)"
        border
      />,
    )

    let header = screen.getByRole('banner')
    expect(header).toHaveAttribute('data-border', '')
    expect(header).toHaveClass('border-b', 'border-outline-variant')
    expect(header.style.backgroundImage).toBe('url("https://example.com/banner.jpg")')
    expect(header.style.backgroundPosition).toBe('center center')
    expect(header.style.backgroundSize).toBe('cover')
    expect(header.style.background).not.toBe('rgb(10, 20, 30)')
    expect(header.style.color).toBe('rgb(255, 255, 255)')

    rerender(
      <AppBar
        title="Gradient Banner"
        image="https://example.com/banner.jpg"
        imageLinearGradient="to bottom, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.1)"
      />,
    )
    header = screen.getByRole('banner')
    expect(header.style.backgroundImage).toBe(
      'linear-gradient(to bottom, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.1)), url("https://example.com/banner.jpg")',
    )
    expect(header).not.toHaveAttribute('data-border')
  })

  it('renders a placeholder spacer matching height only when fixed and placeholder are true', () => {
    const { container, rerender } = render(<AppBar title="Normal" placeholder />)
    expect(container.querySelector('[data-placeholder]')).not.toBeInTheDocument()

    rerender(
      <AppBar
        title="Fixed"
        fixed
        placeholder
        size="large"
        classNames={{ placeholder: 'slot-placeholder' }}
      />,
    )
    const spacer = container.querySelector('[data-placeholder]') as HTMLDivElement
    expect(spacer).toBeInTheDocument()
    expect(spacer).toHaveClass('slot-placeholder')
    expect(spacer).toHaveStyle({ height: '64px' })
    expect(spacer).toHaveAttribute('aria-hidden', 'true')
  })
})
