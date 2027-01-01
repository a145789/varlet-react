import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vite-plus/test'
import { Loading } from './index'

describe('Loading', () => {
  it('renders standalone circle spinner by default with accessible status role', () => {
    render(<Loading />)

    const status = screen.getByRole('status')
    expect(status).toHaveAttribute('aria-live', 'polite')
    expect(status).toHaveClass('text-primary', 'w-fit')
    const circleWrap = status.querySelector('.animate-var-loading-circle')
    expect(circleWrap).toBeInTheDocument()
    const svg = status.querySelector('svg')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('viewBox', '25 25 50 50')
    expect(svg?.querySelector('circle')).toHaveClass('animate-var-loading-circular')
  })

  it('renders wave indicator with staggered negative-delay bars', () => {
    render(<Loading type="wave" />)

    const status = screen.getByRole('status')
    const bars = status.querySelectorAll('.animate-var-loading-wave')
    expect(bars).toHaveLength(5)
    expect((bars[0] as HTMLElement).style.animationDelay).toBe('-1.2s')
    expect((bars[1] as HTMLElement).style.animationDelay).toBe('-1.1s')
    expect((bars[4] as HTMLElement).style.animationDelay).toBe('-0.8s')
  })

  it('renders dots and disappear indicators with 3 staggered dots', () => {
    const { rerender } = render(<Loading type="dots" />)

    let status = screen.getByRole('status')
    let dots = status.querySelectorAll('.animate-var-loading-disappear')
    expect(dots).toHaveLength(3)
    expect((dots[0] as HTMLElement).style.animationDelay).toBe('-0.4s')
    expect((dots[1] as HTMLElement).style.animationDelay).toBe('-0.2s')
    expect((dots[2] as HTMLElement).style.animationDelay).toBe('0s')

    rerender(<Loading type="disappear" />)
    status = screen.getByRole('status')
    dots = status.querySelectorAll('.animate-var-loading-disappear')
    expect(dots).toHaveLength(3)
  })

  it('renders cube and rect indicators matching Vue Varlet', () => {
    const { rerender } = render(<Loading type="cube" />)
    expect(screen.getByRole('status').querySelectorAll('.var-loading-cube-item')).toHaveLength(4)

    rerender(<Loading type="rect" />)
    expect(screen.getByRole('status').querySelectorAll('.animate-var-loading-rect')).toHaveLength(8)
  })

  it('supports Vue MD3 circle size presets', () => {
    const { rerender } = render(<Loading size="mini" />)
    expect(screen.getByRole('status').querySelector('.animate-var-loading-circle')).toHaveClass(
      'h-[18px]',
      'w-[18px]',
    )

    rerender(<Loading size="small" />)
    expect(screen.getByRole('status').querySelector('.animate-var-loading-circle')).toHaveClass(
      'h-6',
      'w-6',
    )

    rerender(<Loading size="normal" />)
    expect(screen.getByRole('status').querySelector('.animate-var-loading-circle')).toHaveClass(
      'h-[30px]',
      'w-[30px]',
    )

    rerender(<Loading size="large" />)
    expect(screen.getByRole('status').querySelector('.animate-var-loading-circle')).toHaveClass(
      'h-9',
      'w-9',
    )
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

  it('applies radius as diameter and overrides the size preset', () => {
    const { rerender } = render(<Loading radius={20} size="large" />)
    const indicator = screen.getByRole('status').firstElementChild as HTMLElement
    expect(indicator).toHaveStyle({ width: '40px', height: '40px' })
    expect(indicator.firstElementChild).toHaveStyle({ width: '40px', height: '40px' })

    rerender(<Loading radius="1.5rem" />)
    const customIndicator = screen.getByRole('status').firstElementChild as HTMLElement
    expect(customIndicator.style.width).toBe('3rem')
  })
})
