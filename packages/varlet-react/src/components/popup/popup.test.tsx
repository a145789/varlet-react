import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Popup } from './index'

describe('Popup', () => {
  it('does not render popup content when closed', () => {
    render(
      <Popup open={false}>
        <div>Hidden content</div>
      </Popup>,
    )

    expect(screen.queryByText('Hidden content')).not.toBeInTheDocument()
  })

  it('renders popup content with MD3 surface classes and backdrop when open', () => {
    render(
      <Popup
        open
        className="custom-popup"
        classNames={{ backdrop: 'custom-backdrop', popup: 'slot-popup' }}
      >
        <div>Popup content</div>
      </Popup>,
    )

    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()
    expect(dialog).toHaveTextContent('Popup content')
    expect(dialog).toHaveAttribute('data-position', 'center')
    expect(dialog).toHaveClass(
      'bg-surface-container-high',
      'text-on-surface',
      'shadow-elevation-3',
      'rounded-shape-xl',
      'custom-popup',
      'slot-popup',
    )
    expect(document.querySelector('.custom-backdrop')).toBeInTheDocument()
  })

  it('omits backdrop when overlay is false', () => {
    render(
      <Popup open overlay={false} classNames={{ backdrop: 'custom-backdrop' }}>
        <div>No overlay</div>
      </Popup>,
    )

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(document.querySelector('.custom-backdrop')).not.toBeInTheDocument()
  })

  it('applies position-specific rounded corners and safe-area padding', () => {
    const cases = [
      { position: 'center', rounded: 'rounded-shape-xl', safe: 'pt-[env(safe-area-inset-top)]' },
      { position: 'top', rounded: 'rounded-b-shape-xl', safe: 'pt-[env(safe-area-inset-top)]' },
      {
        position: 'bottom',
        rounded: 'rounded-t-shape-xl',
        safe: 'pb-[env(safe-area-inset-bottom)]',
      },
      { position: 'left', rounded: 'rounded-r-shape-xl', safe: 'pl-[env(safe-area-inset-left)]' },
      { position: 'right', rounded: 'rounded-l-shape-xl', safe: 'pr-[env(safe-area-inset-right)]' },
    ] as const

    for (const item of cases) {
      const { unmount } = render(
        <Popup open position={item.position} safeArea>
          <div>{item.position}</div>
        </Popup>,
      )

      const dialog = screen.getByRole('dialog')
      expect(dialog).toHaveAttribute('data-position', item.position)
      expect(dialog).toHaveClass(item.rounded, item.safe)
      unmount()
    }
  })

  it('closes on Escape when closeOnEscape is true and blocks when false', () => {
    const onOpenChangeAllowed = vi.fn()
    const { rerender } = render(
      <Popup open onOpenChange={onOpenChangeAllowed} closeOnEscape>
        <div>Escapable</div>
      </Popup>,
    )

    fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' })
    expect(onOpenChangeAllowed).toHaveBeenCalledWith(false)

    const onOpenChangeBlocked = vi.fn()
    rerender(
      <Popup open onOpenChange={onOpenChangeBlocked} closeOnEscape={false}>
        <div>Blocked</div>
      </Popup>,
    )

    fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' })
    expect(onOpenChangeBlocked).not.toHaveBeenCalled()
  })

  it('supports uncontrolled defaultOpen and forwards native ref', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <Popup defaultOpen ref={ref}>
        <div>Uncontrolled popup</div>
      </Popup>,
    )

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(ref.current).toBe(screen.getByRole('dialog'))
  })

  it('supports zIndex, style, overlayStyle, and safeAreaTop props', () => {
    render(
      <Popup
        open
        zIndex={1200}
        style={{ maxWidth: '500px' }}
        overlayStyle={{ backgroundColor: 'rgb(1, 2, 3)' }}
        safeAreaTop
      >
        <div>Styled popup</div>
      </Popup>,
    )

    const dialog = screen.getByRole('dialog')
    expect(dialog.style.zIndex).toBe('1200')
    expect(dialog.style.maxWidth).toBe('500px')
    expect(dialog).toHaveClass('pt-[env(safe-area-inset-top)]')
    const backdrop = document.querySelector('.bg-scrim') as HTMLElement
    expect(backdrop.style.backgroundColor).toBe('rgb(1, 2, 3)')
    expect(backdrop.style.zIndex).toBe('1200')
    expect(dialog.parentElement?.style.zIndex).toBe('1200')
  })

  it('omits default surface styles when defaultStyle is false', () => {
    render(
      <Popup open defaultStyle={false} data-testid="plain-popup">
        <div>Plain popup</div>
      </Popup>,
    )

    const popup = screen.getByTestId('plain-popup')
    expect(popup).not.toHaveClass(
      'bg-surface-container-high',
      'shadow-elevation-3',
      'rounded-shape-xl',
    )
    expect(popup).toHaveClass('pointer-events-auto')
  })

  it('renders portal into custom container when provided', () => {
    const customContainer = document.createElement('div')
    customContainer.setAttribute('data-testid', 'custom-container')
    document.body.appendChild(customContainer)

    try {
      render(
        <Popup open container={customContainer}>
          <div>Portaled</div>
        </Popup>,
      )

      expect(customContainer).toContainElement(screen.getByText('Portaled'))
    } finally {
      customContainer.remove()
    }
  })

  it('fires onClickOverlay, onKeyEscape, and forwards HTML attributes', () => {
    const onClickOverlay = vi.fn()
    const onKeyEscape = vi.fn()
    const onOpenChange = vi.fn()

    render(
      <Popup
        open
        data-testid="popup-rest"
        id="my-popup"
        closeOnClickOverlay={false}
        closeOnEscape={false}
        onClickOverlay={onClickOverlay}
        onKeyEscape={onKeyEscape}
        onOpenChange={onOpenChange}
      >
        <div>Events</div>
      </Popup>,
    )

    const popup = screen.getByTestId('popup-rest')
    expect(popup).toHaveAttribute('id', 'my-popup')

    const backdrop = document.querySelector('.bg-scrim') as HTMLElement
    fireEvent.click(backdrop)
    expect(onClickOverlay).toHaveBeenCalledTimes(1)
    expect(onOpenChange).not.toHaveBeenCalled()

    fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' })
    expect(onKeyEscape).toHaveBeenCalledTimes(1)
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  it('fires onOpenChangeComplete, onOpened, and onClosed callbacks', async () => {
    const onOpenChangeComplete = vi.fn()
    const onOpened = vi.fn()
    const onClosed = vi.fn()

    const { rerender } = render(
      <Popup
        open={false}
        onOpenChangeComplete={onOpenChangeComplete}
        onOpened={onOpened}
        onClosed={onClosed}
      >
        <div>Animated</div>
      </Popup>,
    )

    rerender(
      <Popup
        open
        onOpenChangeComplete={onOpenChangeComplete}
        onOpened={onOpened}
        onClosed={onClosed}
      >
        <div>Animated</div>
      </Popup>,
    )

    await waitFor(() => {
      expect(onOpened).toHaveBeenCalledTimes(1)
    })
    expect(onOpenChangeComplete).toHaveBeenCalledWith(true)

    rerender(
      <Popup
        open={false}
        onOpenChangeComplete={onOpenChangeComplete}
        onOpened={onOpened}
        onClosed={onClosed}
      >
        <div>Animated</div>
      </Popup>,
    )

    await waitFor(() => {
      expect(onClosed).toHaveBeenCalledTimes(1)
    })
    expect(onOpenChangeComplete).toHaveBeenCalledWith(false)
  })

  it('respects lockScroll={false} and restores body overflow on unmount', () => {
    document.body.style.overflow = 'auto'

    const { unmount: unmountUnlocked } = render(
      <Popup open lockScroll={false}>
        <div>Unlocked</div>
      </Popup>,
    )
    expect(document.body.style.overflow).toBe('auto')
    unmountUnlocked()
    expect(document.body.style.overflow).toBe('auto')

    const { unmount: unmountLocked } = render(
      <Popup open lockScroll>
        <div>Locked</div>
      </Popup>,
    )
    unmountLocked()
    expect(document.body.style.overflow).toBe('auto')
    document.body.style.overflow = ''
  })
})
