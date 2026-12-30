import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vite-plus/test'
import { Progress } from './index'

describe('Progress', () => {
  it('renders linear progress bar with aria attributes and clamps value to 0-100', () => {
    const { rerender } = render(<Progress value={42} label />)
    const root = screen.getByRole('progressbar')

    expect(root).toHaveAttribute('data-mode', 'linear')
    expect(root).toHaveAttribute('aria-valuenow', '42')
    expect(root).toHaveAttribute('aria-valuemin', '0')
    expect(root).toHaveAttribute('aria-valuemax', '100')
    expect(screen.getByText('42%')).toHaveClass('text-[var(--progress-label-color)]')

    rerender(<Progress value={150} label />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100')
    expect(screen.getByText('100%')).toBeInTheDocument()

    rerender(<Progress value={-20} label />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')
    expect(screen.getByText('0%')).toBeInTheDocument()
  })

  it('supports indeterminate mode, custom lineWidth, trackColor, hidden track, and colors', () => {
    const { rerender } = render(
      <Progress
        value={50}
        color="success"
        trackColor="#eeeeee"
        lineWidth={8}
        classNames={{ track: 'custom-track', indicator: 'custom-indicator', label: 'custom-label' }}
        label
      />,
    )

    const track = document.querySelector('.custom-track') as HTMLElement
    const indicator = document.querySelector('.custom-indicator') as HTMLElement
    const label = document.querySelector('.custom-label') as HTMLElement

    expect(track).toHaveStyle({ height: '8px', backgroundColor: '#eeeeee' })
    expect(track).toHaveClass('rounded-none')
    expect(track).not.toHaveClass('rounded-full')
    expect(indicator).toHaveClass('bg-success', 'rounded-none')
    expect(indicator).not.toHaveClass('rounded-full')
    expect(label).toHaveTextContent('50%')

    rerender(
      <Progress
        indeterminate
        color="#ff5722"
        track={false}
        classNames={{ track: 't2', indicator: 'i2' }}
        label
      />,
    )

    const root = screen.getByRole('progressbar')
    expect(root).toHaveAttribute('data-indeterminate', '')
    expect(root).not.toHaveAttribute('aria-valuenow')
    expect(document.querySelector('.t2')).toHaveClass('bg-transparent')
    expect(document.querySelector('.var-progress-linear-long')).toBeInTheDocument()
    expect(document.querySelector('.var-progress-linear-short')).toBeInTheDocument()
    expect(document.querySelector('.i2')).toHaveStyle({ backgroundColor: '#ff5722' })
    expect(document.querySelector('.i2')).toHaveClass('rounded-none')
    expect(document.querySelector('.i2')).not.toHaveClass('rounded-full')
    expect(screen.queryByText('0%')).not.toBeInTheDocument()
  })

  it('renders circle mode SVG with custom size, lineWidth, stroke dash offset, and children', () => {
    const { rerender } = render(
      <Progress mode="circle" value={25} size={60} lineWidth={6} color="danger" trackColor="#ddd">
        <span>Done</span>
      </Progress>,
    )

    const root = screen.getByRole('progressbar')
    expect(root).toHaveAttribute('data-mode', 'circle')
    expect(root).toHaveStyle({ width: '60px', height: '60px' })
    expect(screen.getByText('Done')).toBeInTheDocument()

    const circles = root.querySelectorAll('circle')
    expect(circles).toHaveLength(2)
    expect(circles[0]).toHaveStyle({ stroke: '#ddd' })
    expect(circles[1]).toHaveClass('stroke-danger')
    expect(circles[1]).not.toHaveAttribute('stroke-linecap')

    const radius = (60 - 6) / 2
    const circumference = 2 * Math.PI * radius
    expect(Number(circles[1].getAttribute('stroke-dasharray'))).toBeCloseTo(circumference, 3)
    expect(Number(circles[1].getAttribute('stroke-dashoffset'))).toBeCloseTo(
      circumference * 0.75,
      3,
    )

    rerender(<Progress mode="circle" indeterminate track={false} color="#123456" />)
    const indeterminateRoot = screen.getByRole('progressbar')
    expect(indeterminateRoot).toHaveAttribute('data-indeterminate', '')
    expect(indeterminateRoot.querySelector('svg')).toHaveClass('var-progress-circle-indeterminate')
    expect(indeterminateRoot.querySelectorAll('circle')).toHaveLength(1)
    expect(indeterminateRoot.querySelector('circle')).toHaveClass('var-progress-circle-overlay')
    expect(indeterminateRoot.querySelector('circle')).toHaveAttribute('stroke-linecap', 'round')
    expect(indeterminateRoot.querySelector('circle')).toHaveStyle({ stroke: '#123456' })
  })

  it('forwards native React 19 ref', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Progress ref={ref} value={60} />)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })

  it('rotates the circular SVG by the rotate prop', () => {
    render(<Progress mode="circle" value={50} rotate={90} />)
    const svg = screen.getByRole('progressbar').querySelector('svg') as SVGSVGElement
    expect(svg.style.transform).toBe('rotate(90deg)')
  })

  it('supports gradient object color in linear and circle modes', () => {
    const gradient = { '100%': '#6149f6', '0%': '#3fecff' }
    const { rerender } = render(
      <Progress value={70} color={gradient} classNames={{ indicator: 'grad-linear' }} />,
    )

    const indicator = document.querySelector('.grad-linear') as HTMLElement
    expect(indicator.style.background).toContain('linear-gradient')
    expect(indicator.style.background).toContain('0%')
    expect(indicator.style.background).toContain('100%')

    rerender(
      <Progress
        mode="circle"
        value={70}
        color={gradient}
        classNames={{ indicator: 'grad-circle' }}
      />,
    )

    const root = screen.getByRole('progressbar')
    const linearGradient = root.querySelector('defs linearGradient') as SVGLinearGradientElement
    expect(linearGradient).toBeInTheDocument()
    const gradId = linearGradient.getAttribute('id')
    expect(gradId).toBeTruthy()

    const stops = linearGradient.querySelectorAll('stop')
    expect(stops).toHaveLength(2)
    expect(stops[0]).toHaveAttribute('offset', '0%')
    expect(stops[0]).toHaveAttribute('stop-color', '#3fecff')
    expect(stops[1]).toHaveAttribute('offset', '100%')
    expect(stops[1]).toHaveAttribute('stop-color', '#6149f6')

    const circleIndicator = root.querySelector('.grad-circle') as SVGCircleElement
    expect(circleIndicator.style.stroke).toBe(`url(#${gradId})`)
  })
})
