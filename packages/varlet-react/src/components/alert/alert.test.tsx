import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Alert } from './index'

describe('Alert', () => {
  it('renders tonal info alert with status role and default SVG icon', () => {
    render(<Alert title="Heads up" message="System update available." />)
    const alert = screen.getByRole('status')

    expect(alert).toHaveAttribute('data-variant', 'tonal')
    expect(alert).toHaveAttribute('data-color', 'info')
    expect(alert).toHaveClass('bg-info-container', 'text-on-info-container')
    expect(alert.querySelector('svg')).toBeInTheDocument()
    expect(screen.getByText('Heads up')).toBeInTheDocument()
    expect(screen.getByText('System update available.')).toBeInTheDocument()
  })

  it('uses role="alert" for warning and danger, role="status" for others', () => {
    const { rerender } = render(<Alert color="danger" message="Error" />)
    expect(screen.getByRole('alert')).toBeInTheDocument()

    rerender(<Alert color="warning" message="Warning" />)
    expect(screen.getByRole('alert')).toBeInTheDocument()

    rerender(<Alert color="success" message="Saved" />)
    expect(screen.getByRole('status')).toBeInTheDocument()

    rerender(<Alert color="primary" message="Notice" />)
    expect(screen.getByRole('status')).toBeInTheDocument()

    rerender(<Alert color="default" message="Info" />)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('supports filled, tonal, and outlined variants across semantic colors', () => {
    const { rerender } = render(<Alert variant="filled" color="danger" message="Failed" />)
    expect(screen.getByRole('alert')).toHaveClass('bg-danger', 'text-on-danger')

    rerender(<Alert variant="outlined" color="success" message="Done" />)
    expect(screen.getByRole('status')).toHaveClass('border', 'border-success', 'text-success')

    rerender(<Alert variant="filled" color="default" message="Default filled" />)
    expect(screen.getByRole('status')).toHaveClass('bg-inverse-surface', 'text-surface')

    rerender(<Alert variant="tonal" color="primary" message="Primary tonal" />)
    expect(screen.getByRole('status')).toHaveClass(
      'bg-primary-container',
      'text-on-primary-container',
    )
  })

  it('supports hiding the icon or rendering a custom icon node', () => {
    const { rerender } = render(<Alert icon={false} message="No icon" />)
    expect(screen.getByRole('status').querySelector('svg')).not.toBeInTheDocument()

    rerender(<Alert icon={<span data-testid="custom-icon">!</span>} message="Custom icon" />)
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument()
  })

  it('closes internally and calls onClose when close button is clicked', () => {
    const onClose = vi.fn()
    render(<Alert closable onClose={onClose} message="Dismissible alert" />)

    const closeBtn = screen.getByRole('button', { name: 'Close' })
    fireEvent.click(closeBtn)

    expect(onClose).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('supports elevation, action slot, children, slot classNames, and className merge', () => {
    render(
      <Alert
        elevation={3}
        title="Actionable"
        action={<button type="button">Retry</button>}
        closable
        className="px-6"
        classNames={{
          root: 'custom-root',
          icon: 'custom-icon',
          content: 'custom-content',
          title: 'custom-title',
          message: 'custom-message',
          closeButton: 'custom-close',
        }}
      >
        Extra details
      </Alert>,
    )
    const alert = screen.getByRole('status')

    expect(alert).toHaveClass('shadow-elevation-3', 'custom-root', 'px-6')
    expect(alert).not.toHaveClass('px-4')
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument()
    expect(screen.getByText('Extra details')).toBeInTheDocument()
    expect(alert.querySelector('.custom-icon')).toBeInTheDocument()
    expect(alert.querySelector('.custom-content')).toBeInTheDocument()
    expect(alert.querySelector('.custom-title')).toBeInTheDocument()
    expect(alert.querySelector('.custom-message')).toBeInTheDocument()
    expect(alert.querySelector('.custom-close')).toBeInTheDocument()
  })

  it('supports React 19 native ref prop', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Alert ref={ref} message="Ref alert" />)

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
