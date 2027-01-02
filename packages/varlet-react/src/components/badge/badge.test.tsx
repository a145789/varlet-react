import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vite-plus/test'
import { Badge } from './index'

describe('Badge', () => {
  it('renders an inline pill with default danger color when children are omitted', () => {
    render(<Badge value={5} />)
    const content = screen.getByText('5')

    expect(content).toBeInTheDocument()
    expect(content).toHaveClass('bg-danger', 'text-on-danger', 'rounded-full')
    expect(content).not.toHaveClass('absolute')
  })

  it('uses MD3 default tokens and fits its content width', () => {
    render(<Badge color="default" value={7} />)
    const content = screen.getByText('7')

    expect(content).toHaveClass('bg-surface-container-highest', 'text-on-surface-ink')
    expect(content).toHaveClass('px-1.5', 'py-0.5', 'text-xs')
    expect(content.parentElement).toHaveClass('w-fit')
  })

  it('truncates numeric values greater than maxValue', () => {
    const { rerender } = render(<Badge value={100} />)
    expect(screen.getByText('99+')).toBeInTheDocument()

    rerender(<Badge value={15} maxValue={10} />)
    expect(screen.getByText('10+')).toBeInTheDocument()

    rerender(<Badge value={99} maxValue={99} />)
    expect(screen.getByText('99')).toBeInTheDocument()

    rerender(<Badge value="NEW" />)
    expect(screen.getByText('NEW')).toBeInTheDocument()
  })

  it('renders dot mode without text content', () => {
    const { container } = render(<Badge dot value={42} color="success" />)
    const dot = container.querySelector('[data-dot]')

    expect(dot).toBeInTheDocument()
    expect(dot).toHaveClass('w-2', 'h-2', 'box-content', 'p-0', 'bg-success', 'text-on-success')
    expect(dot?.textContent).toBe('')
  })

  it('positions badge relative to children across all four corners', () => {
    const { rerender } = render(
      <Badge value={3} position="right-top">
        <span>Inbox</span>
      </Badge>,
    )
    const content = screen.getByText('3')

    expect(screen.getByText('Inbox')).toBeInTheDocument()
    expect(content).toHaveClass('absolute', 'top-0', 'right-0')
    expect(content).toHaveAttribute('data-position', 'right-top')

    rerender(
      <Badge value={3} position="left-bottom">
        <span>Inbox</span>
      </Badge>,
    )
    expect(content).toHaveClass('bottom-0', 'left-0')
    expect(content).toHaveAttribute('data-position', 'left-bottom')
  })

  it('applies offsetX and offsetY styles', () => {
    const { rerender } = render(
      <Badge value={1} offsetX={4} offsetY="-2px">
        <span>Bell</span>
      </Badge>,
    )
    const content = screen.getByText('1')

    expect(content.style.getPropertyValue('--badge-offset-x')).toBe('4px')
    expect(content.style.getPropertyValue('--badge-offset-y')).toBe('-2px')

    rerender(<Badge value={1} offsetX={6} offsetY={-4} />)
    expect(screen.getByText('1')).toHaveStyle({ transform: 'translate(6px, -4px)' })
  })

  it('hides indicator while keeping children when hidden is true', () => {
    render(
      <Badge value={9} hidden>
        <span>Profile</span>
      </Badge>,
    )

    expect(screen.getByText('Profile')).toBeInTheDocument()
    expect(screen.queryByText('9')).not.toBeInTheDocument()
  })

  it('supports MD3 color tokens and classNames slots', () => {
    render(
      <Badge
        value="Pro"
        color="primary"
        classNames={{ root: 'badge-root', content: 'badge-content' }}
      />,
    )
    const content = screen.getByText('Pro')

    expect(content).toHaveClass('bg-primary', 'text-on-primary', 'badge-content')
    expect(content.parentElement).toHaveClass('badge-root')
  })

  it('forwards native React 19 ref', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Badge ref={ref} value={2} />)

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })

  it('renders icon content when dot is false and value is empty', () => {
    const { rerender } = render(<Badge icon={<span data-testid="badge-icon">★</span>} />)
    expect(screen.getByTestId('badge-icon')).toBeInTheDocument()
    expect(screen.getByTestId('badge-icon').parentElement?.parentElement).toHaveClass(
      'px-1',
      'py-0.5',
      'rounded-full',
      'text-xs',
    )

    rerender(<Badge icon={<span data-testid="badge-icon">★</span>} value={3} />)
    expect(screen.queryByTestId('badge-icon')).not.toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
  })
})
