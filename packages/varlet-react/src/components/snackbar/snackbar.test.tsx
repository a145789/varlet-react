import { act, fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { Snackbar, SnackbarHost, snackbar } from './index'

afterEach(() => {
  act(() => {
    snackbar.resetDefaultOptions()
    snackbar.clear()
  })
  document.body.style.overflow = ''
  vi.useRealTimers()
})

describe('Snackbar', () => {
  it('renders controlled snackbar with status role and default styles', () => {
    render(<Snackbar open content="Saved successfully" />)

    const node = screen.getByRole('status')
    expect(node).toBeInTheDocument()
    expect(node).toHaveTextContent('Saved successfully')
    expect(node).toHaveAttribute('data-type', 'default')
    expect(node).toHaveAttribute('data-position', 'bottom')
    expect(node).toHaveClass(
      'bg-inverse-surface',
      'text-inverse-on-surface',
      'w-64',
      'mx-6',
      'my-1.5',
      'rounded-shape-xs',
      'border-current',
    )
  })

  it('uses alert role for danger type and renders inline SVG icons for semantic types', () => {
    const { rerender } = render(<Snackbar open type="danger" content="Failed to save" />)

    const alertNode = screen.getByRole('alert')
    expect(alertNode).toHaveAttribute('aria-live', 'assertive')
    expect(alertNode.querySelector('svg')).toBeInTheDocument()

    for (const type of ['info', 'success', 'warning'] as const) {
      rerender(<Snackbar open type={type} content={`Message ${type}`} />)
      const statusNode = screen.getByRole('status')
      expect(statusNode).toHaveAttribute('data-type', type)
      expect(statusNode.querySelector('svg')).toBeInTheDocument()
    }
  })

  it('renders Loading spinner for loading type and disables auto-dismiss by default', () => {
    vi.useFakeTimers()
    const onOpenChange = vi.fn()

    render(<Snackbar open type="loading" content="Uploading..." onOpenChange={onOpenChange} />)

    expect(screen.getByRole('status').querySelector('svg')).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(10000)
    })

    expect(onOpenChange).not.toHaveBeenCalled()
  })

  it('auto-dismisses after duration and respects duration=0', () => {
    vi.useFakeTimers()
    const onOpenChange = vi.fn()

    const { rerender } = render(
      <Snackbar open content="Auto hide" duration={1500} onOpenChange={onOpenChange} />,
    )

    act(() => {
      vi.advanceTimersByTime(1499)
    })
    expect(onOpenChange).not.toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(1)
    })
    expect(onOpenChange).toHaveBeenCalledWith(false)

    onOpenChange.mockClear()
    rerender(<Snackbar open content="Sticky" duration={0} onOpenChange={onOpenChange} />)

    act(() => {
      vi.advanceTimersByTime(10000)
    })
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  it('supports action, vertical layout, position, classNames, and ref', () => {
    const ref = createRef<HTMLDivElement>()
    const onUndo = vi.fn()

    render(
      <Snackbar
        open
        ref={ref}
        position="top"
        vertical
        content="Item deleted"
        action={
          <button type="button" onClick={onUndo}>
            Undo
          </button>
        }
        className="custom-snackbar"
        classNames={{ content: 'custom-content', action: 'custom-action' }}
      />,
    )

    const node = screen.getByRole('status')
    expect(ref.current).toBe(node)
    expect(node).toHaveAttribute('data-position', 'top')
    expect(node).toHaveAttribute('data-vertical', '')
    expect(node).toHaveClass('custom-snackbar', 'flex-col')
    expect(node.querySelector('.custom-content')).toBeInTheDocument()
    expect(node.querySelector('.custom-action')).toHaveClass('self-end', 'mr-2', 'mb-2')

    fireEvent.click(screen.getByRole('button', { name: 'Undo' }))
    expect(onUndo).toHaveBeenCalledTimes(1)
  })

  it('supports imperative snackbar methods with SnackbarHost', () => {
    const onClose = vi.fn()
    render(<SnackbarHost />)

    let handle!: { close: () => void }
    act(() => {
      handle = snackbar.success({ content: 'Profile updated', duration: 0, onClose })
    })

    const node = screen.getByRole('status')
    expect(node).toHaveTextContent('Profile updated')
    expect(node).toHaveAttribute('data-type', 'success')

    act(() => {
      handle.close()
    })

    expect(onClose).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('supports imperative snackbar.info/warning/danger/loading/clear with string shorthand', () => {
    render(<SnackbarHost />)

    act(() => {
      snackbar.info('Info message')
    })
    expect(screen.getByRole('status')).toHaveAttribute('data-type', 'info')

    act(() => {
      snackbar.warning('Warning message')
    })
    expect(screen.getByRole('status')).toHaveAttribute('data-type', 'warning')

    act(() => {
      snackbar.danger('Danger message')
    })
    expect(screen.getByRole('alert')).toHaveAttribute('data-type', 'danger')

    act(() => {
      snackbar.loading('Loading message')
    })
    expect(screen.getByRole('status')).toHaveAttribute('data-type', 'loading')

    act(() => {
      snackbar.clear()
    })
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('plays exit presence state before unmounting', () => {
    vi.useFakeTimers()
    const { rerender } = render(<Snackbar open content="Bye" />)

    const node = screen.getByRole('status')
    expect(node).toHaveAttribute('data-open', '')
    expect(node).not.toHaveAttribute('data-ending-style')

    rerender(<Snackbar open={false} content="Bye" />)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(node).toHaveAttribute('data-ending-style', '')
    expect(node).toHaveAttribute('aria-hidden', 'true')

    act(() => {
      vi.advanceTimersByTime(350)
    })
    expect(node).not.toBeInTheDocument()
  })

  it('auto-mounts a fallback host when no SnackbarHost is rendered', () => {
    vi.useFakeTimers()
    let handle!: { close: () => void }
    act(() => {
      handle = snackbar.open({ content: 'Fallback toast', duration: 0 })
    })

    expect(screen.getByRole('status')).toHaveTextContent('Fallback toast')

    act(() => {
      handle.close()
      vi.advanceTimersByTime(400)
    })

    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('applies elevation prop with default level 4', () => {
    const { rerender } = render(<Snackbar open content="Elevated" />)
    expect(screen.getByRole('status')).toHaveClass('shadow-elevation-4')

    rerender(<Snackbar open content="Elevated" elevation={2} />)
    expect(screen.getByRole('status')).toHaveClass('shadow-elevation-2')

    rerender(<Snackbar open content="Elevated" elevation={false} />)
    expect(screen.getByRole('status')).not.toHaveClass('shadow-elevation-2')
  })

  it('passes elevation through SnackbarOptions and SnackbarHost', () => {
    render(<SnackbarHost />)

    act(() => {
      snackbar.open({ content: 'No shadow', elevation: false, duration: 0 })
    })
    expect(screen.getByRole('status')).not.toHaveClass('shadow-elevation-4')

    act(() => {
      snackbar.open({ content: 'High shadow', elevation: 8, duration: 0 })
    })
    expect(screen.getByRole('status')).toHaveClass('shadow-elevation-8')
  })

  it('renders countdown progress bar only when progress is true and duration > 0', () => {
    const { rerender } = render(<Snackbar open content="Countdown" progress duration={2000} />)
    const progressEl = document.querySelector('[data-snackbar-progress]')
    expect(progressEl).toBeInTheDocument()
    expect(progressEl).toHaveClass('h-1')
    expect(progressEl?.firstElementChild).toHaveClass('bg-current', 'opacity-40')
    expect(progressEl?.firstElementChild).toHaveAttribute('data-duration', '2000')

    rerender(<Snackbar open content="No countdown" progress duration={0} />)
    expect(document.querySelector('[data-snackbar-progress]')).not.toBeInTheDocument()

    rerender(<Snackbar open content="Default off" duration={2000} />)
    expect(document.querySelector('[data-snackbar-progress]')).not.toBeInTheDocument()
  })

  it('supports forbidClick backdrop and defaults forbidClick on for loading type', () => {
    const { rerender } = render(<Snackbar open content="Blocking" forbidClick duration={0} />)
    expect(document.querySelector('[data-forbid-click].fixed')).toBeInTheDocument()

    rerender(<Snackbar open type="loading" content="Loading..." />)
    expect(document.querySelector('[data-forbid-click].fixed')).toBeInTheDocument()

    rerender(<Snackbar open type="loading" forbidClick={false} content="Non-blocking" />)
    expect(document.querySelector('[data-forbid-click].fixed')).not.toBeInTheDocument()
  })

  it('supports lockScroll and restores body overflow', () => {
    document.body.style.overflow = 'scroll'

    const { unmount } = render(<Snackbar open content="Locked" lockScroll duration={0} />)
    expect(document.body.style.overflow).toBe('hidden')

    unmount()
    expect(document.body.style.overflow).toBe('scroll')
  })

  it('forwards loadingType, loadingSize, loadingRadius, and loadingColor to Loading', () => {
    render(
      <Snackbar
        open
        type="loading"
        content="Custom loader"
        loadingType="circle"
        loadingSize="large"
        loadingRadius={20}
        loadingColor="rgb(0, 128, 255)"
      />,
    )

    const status = screen.getByRole('status')
    const loader = status.querySelector('[style*="color: rgb(0, 128, 255)"]')
    expect(loader).toBeInTheDocument()
    expect(loader?.querySelector('[style*="width: 40px"]')).toBeInTheDocument()
  })

  it('fires onOpened and onClosed callbacks and forwards ...rest attributes', () => {
    vi.useFakeTimers()
    const onOpened = vi.fn()
    const onClosed = vi.fn()

    const { rerender } = render(
      <Snackbar
        open
        content="Lifecycle"
        duration={0}
        data-testid="sb-rest"
        id="custom-sb"
        onOpened={onOpened}
        onClosed={onClosed}
      />,
    )

    expect(screen.getByTestId('sb-rest')).toHaveAttribute('id', 'custom-sb')

    act(() => {
      vi.advanceTimersByTime(320)
    })
    expect(onOpened).toHaveBeenCalledTimes(1)

    rerender(
      <Snackbar
        open={false}
        content="Lifecycle"
        duration={0}
        onOpened={onOpened}
        onClosed={onClosed}
      />,
    )

    act(() => {
      vi.advanceTimersByTime(350)
    })
    expect(onClosed).toHaveBeenCalledTimes(1)
  })

  it('supports snackbar.setDefaultOptions and snackbar.resetDefaultOptions', () => {
    render(<SnackbarHost />)

    snackbar.setDefaultOptions({ position: 'top', elevation: 6, duration: 0 })

    act(() => {
      snackbar.open('With defaults')
    })
    const first = screen.getByRole('status')
    expect(first).toHaveAttribute('data-position', 'top')
    expect(first).toHaveClass('shadow-elevation-6')

    snackbar.resetDefaultOptions()

    act(() => {
      snackbar.open('Reset defaults')
    })
    const second = screen.getByRole('status')
    expect(second).toHaveAttribute('data-position', 'bottom')
    expect(second).toHaveClass('shadow-elevation-4')
  })
})
