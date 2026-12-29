import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vite-plus/test'
import { Loading } from './index'

describe('Loading', () => {
  it('renders standalone circle spinner by default with accessible status role', () => {
    render(<Loading />)

    const status = screen.getByRole('status')
    expect(status).toHaveAttribute('aria-live', 'polite')
    expect(status).toHaveClass('text-primary')
    const svg = status.querySelector('svg')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveClass('animate-spin')
  })

  it('renders wave indicator with staggered pulse bars', () => {
    render(<Loading type="wave" />)

    const status = screen.getByRole('status')
    const bars = status.querySelectorAll('.animate-pulse')
    expect(bars).toHaveLength(5)
    expect((bars[0] as HTMLElement).style.animationDelay).toBe('0ms')
    expect((bars[1] as HTMLElement).style.animationDelay).toBe('120ms')
    expect((bars[4] as HTMLElement).style.animationDelay).toBe('480ms')
  })

  it('renders dots indicator with 3 staggered bouncing dots', () => {
    render(<Loading type="dots" />)

    const status = screen.getByRole('status')
    const dots = status.querySelectorAll('.animate-bounce')
    expect(dots).toHaveLength(3)
    expect((dots[0] as HTMLElement).style.animationDelay).toBe('0ms')
    expect((dots[1] as HTMLElement).style.animationDelay).toBe('150ms')
    expect((dots[2] as HTMLElement).style.animationDelay).toBe('300ms')
  })

  it('supports size presets', () => {
    const { rerender } = render(<Loading size="mini" />)
    expect(screen.getByRole('status').querySelector('svg')).toHaveClass('h-4', 'w-4')

    rerender(<Loading size="small" />)
    expect(screen.getByRole('status').querySelector('svg')).toHaveClass('h-5', 'w-5')

    rerender(<Loading size="normal" />)
    expect(screen.getByRole('status').querySelector('svg')).toHaveClass('h-7', 'w-7')

    rerender(<Loading size="large" />)
    expect(screen.getByRole('status').querySelector('svg')).toHaveClass('h-10', 'w-10')
  })

  it('applies semantic color class or inline style for custom colors', () => {
    const { rerender } = render(<Loading color="danger" />)
    expect(screen.getByRole('status')).toHaveClass('text-danger')
    expect(screen.getByRole('status').style.color).toBe('')

    rerender(<Loading color="#ff5500" />)
    expect(screen.getByRole('status').style.color).toBe('#ff5500')
  })

  it('renders description text and slot classNames', () => {
    render(
      <Loading
        description="Loading items..."
        className="custom-root"
        classNames={{ indicator: 'custom-indicator', description: 'custom-description' }}
      />,
    )

    const status = screen.getByRole('status')
    expect(status).toHaveClass('custom-root')
    expect(screen.getByText('Loading items...')).toHaveClass('custom-description')
    expect(status.querySelector('.custom-indicator')).toBeInTheDocument()
  })

  it('wraps children and toggles overlay based on loading prop', () => {
    const { rerender } = render(
      <Loading loading={false} description="Fetching" classNames={{ overlay: 'custom-overlay' }}>
        <div>Panel content</div>
      </Loading>,
    )

    expect(screen.getByText('Panel content')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    rerender(
      <Loading loading description="Fetching" classNames={{ overlay: 'custom-overlay' }}>
        <div>Panel content</div>
      </Loading>,
    )

    expect(screen.getByText('Panel content')).toBeInTheDocument()
    const status = screen.getByRole('status')
    expect(status).toBeInTheDocument()
    expect(status.parentElement).toHaveClass('custom-overlay')
    expect(screen.getByText('Fetching')).toBeInTheDocument()
  })

  it('forwards native ref to the root element', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Loading ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(ref.current).toBe(screen.getByRole('status'))
  })
})
