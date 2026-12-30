import { fireEvent, render, screen } from '@testing-library/react'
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
      'var-elevation-3',
      'rounded-[28px]',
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
      { position: 'center', rounded: 'rounded-[28px]', safe: 'pt-[env(safe-area-inset-top)]' },
      { position: 'top', rounded: 'rounded-b-[28px]', safe: 'pt-[env(safe-area-inset-top)]' },
      {
        position: 'bottom',
        rounded: 'rounded-t-[28px]',
        safe: 'pb-[env(safe-area-inset-bottom)]',
      },
      { position: 'left', rounded: 'rounded-r-[28px]', safe: 'pl-[env(safe-area-inset-left)]' },
      { position: 'right', rounded: 'rounded-l-[28px]', safe: 'pr-[env(safe-area-inset-right)]' },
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
    const backdrop = document.querySelector('.bg-black\\/60') as HTMLElement
    expect(backdrop.style.backgroundColor).toBe('rgb(1, 2, 3)')
  })
})
