import { fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { VarletProvider } from '../../provider/varlet-provider'
import { RailNavigation, RailNavigationItem } from './index'
import type { RailNavigationValue } from './index'

describe('RailNavigation', () => {
  it('supports uncontrolled selection, activeIcon swap, and disabled items', () => {
    const onValueChange = vi.fn()

    render(
      <VarletProvider>
        <RailNavigation defaultValue="home" onValueChange={onValueChange}>
          <RailNavigationItem
            value="home"
            label="Home"
            icon={<span>H-off</span>}
            activeIcon={<span>H-on</span>}
          />
          <RailNavigationItem value="files" label="Files" icon={<span>F</span>} />
          <RailNavigationItem value="locked" label="Locked" disabled />
        </RailNavigation>
      </VarletProvider>,
    )

    const homeBtn = screen.getByRole('button', { name: /Home/ })
    const filesBtn = screen.getByRole('button', { name: /Files/ })
    const lockedBtn = screen.getByRole('button', { name: /Locked/ })

    expect(homeBtn).toHaveAttribute('data-active', '')
    expect(screen.getByText('H-on')).toBeInTheDocument()

    fireEvent.click(filesBtn)
    expect(onValueChange).toHaveBeenCalledWith('files')
    expect(filesBtn).toHaveAttribute('data-active', '')
    expect(screen.getByText('H-off')).toBeInTheDocument()

    fireEvent.click(lockedBtn)
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(lockedBtn).toBeDisabled()
  })

  it('supports expanded mode with trailing badges, border, safeArea, slots, and refs', () => {
    const railRef = createRef<HTMLElement>()
    const itemRef = createRef<HTMLButtonElement>()

    render(
      <VarletProvider>
        <RailNavigation
          ref={railRef}
          expanded
          border
          safeArea
          value="inbox"
          start={<div>StartSlot</div>}
          end={<div>EndSlot</div>}
        >
          <RailNavigationItem ref={itemRef} value="inbox" label="Inbox" badge={7} />
          <RailNavigationItem value="alerts" label="Alerts" badge />
        </RailNavigation>
      </VarletProvider>,
    )

    expect(railRef.current).toHaveAttribute('data-expanded', '')
    expect(railRef.current).toHaveClass('border-r', 'border-outline-variant')
    expect(itemRef.current).toBe(screen.getByRole('button', { name: /Inbox/ }))
    expect(screen.getByText('StartSlot')).toBeInTheDocument()
    expect(screen.getByText('EndSlot')).toBeInTheDocument()
    expect(screen.getByText('7')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /Alerts/ }).querySelector('[data-dot]'),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Alerts/ })).toHaveClass(
      'hover:bg-state-hover',
      'active:bg-state-pressed',
    )
  })

  it('renders dot and count badges in compact mode and hides labels when showLabel is false', () => {
    render(
      <VarletProvider>
        <RailNavigation defaultValue="a" showLabel={false}>
          <RailNavigationItem value="a" label="Alpha" icon={<span>A</span>} badge />
          <RailNavigationItem value="b" label="Beta" icon={<span>B</span>} badge={9} />
        </RailNavigation>
      </VarletProvider>,
    )

    expect(screen.queryByText('Alpha')).not.toBeInTheDocument()
    expect(screen.getByText('9')).toBeInTheDocument()
  })

  it('defaults ripple to false and renders full-width ripple with MD3 info-container indicator when enabled', () => {
    const { rerender } = render(
      <VarletProvider>
        <RailNavigation defaultValue="a">
          <RailNavigationItem value="a" label="Alpha" icon={<span>A</span>} />
          <RailNavigationItem value="b" label="Beta" icon={<span>B</span>} />
        </RailNavigation>
      </VarletProvider>,
    )

    const defaultAlpha = screen.getByRole('button', { name: /Alpha/ })
    const defaultBeta = screen.getByRole('button', { name: /Beta/ })
    expect(defaultAlpha).toHaveClass('rounded-none')
    expect(defaultAlpha.querySelector('[data-active]')).toHaveClass('text-on-info-container')
    expect(defaultAlpha.querySelector('span[aria-hidden="true"]')).toHaveClass('bg-info-container')
    const defaultBetaIndicator = defaultBeta.querySelector('span[aria-hidden="true"]')
    expect(defaultBetaIndicator?.parentElement).toHaveClass(
      'before:bg-state-hover',
      'group-hover:before:opacity-100',
      'group-active:before:bg-state-pressed',
      'group-active:before:opacity-100',
    )
    fireEvent.pointerDown(defaultBeta)
    expect(defaultBeta.querySelector('.var-ripple-wave')).toBeNull()

    rerender(
      <VarletProvider>
        <RailNavigation defaultValue="a" ripple>
          <RailNavigationItem value="a" label="Alpha" icon={<span>A</span>} />
          <RailNavigationItem value="b" label="Beta" icon={<span>B</span>} />
        </RailNavigation>
      </VarletProvider>,
    )

    const rippleAlpha = screen.getByRole('button', { name: /Alpha/ })
    const rippleBeta = screen.getByRole('button', { name: /Beta/ })
    expect(rippleBeta).toHaveClass('rounded-none')
    expect(rippleAlpha.querySelector('span[aria-hidden="true"]')).toHaveClass('transition-none')
    expect(rippleBeta.querySelector('span[aria-hidden="true"]')?.parentElement).not.toHaveClass(
      'group-active:before:bg-state-pressed',
    )
    fireEvent.pointerDown(rippleBeta)
    expect(rippleBeta.querySelector('.var-ripple-wave')).toBeInTheDocument()
  })

  it('keeps the item ripple running when selecting rerenders with a new ref', () => {
    function Controlled(): ReactNode {
      const [value, setValue] = useState<RailNavigationValue>('a')
      const marker = value
      return (
        <RailNavigation value={value} onValueChange={setValue} ripple>
          <RailNavigationItem value="a" label="Alpha" icon={<span>A</span>} />
          <RailNavigationItem
            value="b"
            label="Beta"
            icon={<span>B</span>}
            ref={() => void marker}
          />
        </RailNavigation>
      )
    }

    render(
      <VarletProvider>
        <Controlled />
      </VarletProvider>,
    )
    const beta = screen.getByRole('button', { name: /Beta/ })

    fireEvent.pointerDown(beta, { button: 0, pointerType: 'mouse', clientX: 10, clientY: 10 })
    const wave = beta.querySelector('.var-ripple-wave')
    expect(wave).toBeInTheDocument()

    fireEvent.pointerUp(window)
    fireEvent.click(beta)

    expect(beta).toHaveAttribute('data-active', '')
    expect(beta.querySelector('.var-ripple-wave')).toBe(wave)
  })
})
