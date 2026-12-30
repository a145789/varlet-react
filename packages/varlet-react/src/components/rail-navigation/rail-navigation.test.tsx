import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { VarletProvider } from '../../provider/varlet-provider'
import { RailNavigation, RailNavigationItem } from './index'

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
})
