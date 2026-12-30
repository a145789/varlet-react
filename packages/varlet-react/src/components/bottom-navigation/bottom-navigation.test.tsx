import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { VarletProvider } from '../../provider/varlet-provider'
import { BottomNavigation } from './index'

describe('BottomNavigation', () => {
  it('supports uncontrolled defaultValue and highlights active item with MD3 pill', () => {
    const onValueChange = vi.fn()

    render(
      <VarletProvider>
        <BottomNavigation.Root defaultValue="home" onValueChange={onValueChange}>
          <BottomNavigation.Item value="home" label="Home" icon={<span>H</span>} />
          <BottomNavigation.Item value="search" label="Search" icon={<span>S</span>} />
          <BottomNavigation.Item value="profile" label="Profile" disabled />
        </BottomNavigation.Root>
      </VarletProvider>,
    )

    const homeBtn = screen.getByRole('button', { name: /Home/ })
    const searchBtn = screen.getByRole('button', { name: /Search/ })
    const profileBtn = screen.getByRole('button', { name: /Profile/ })

    expect(homeBtn).toHaveAttribute('data-active', '')
    expect(homeBtn).toHaveAttribute('aria-current', 'page')
    expect(homeBtn.querySelector('[data-active]')).toHaveClass(
      'bg-primary-container',
      'text-on-primary-container',
    )
    expect(searchBtn).not.toHaveAttribute('data-active')

    fireEvent.click(searchBtn)
    expect(onValueChange).toHaveBeenCalledWith('search')
    expect(searchBtn).toHaveAttribute('data-active', '')
    expect(homeBtn).not.toHaveAttribute('data-active')

    fireEvent.click(profileBtn)
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(profileBtn).toBeDisabled()
  })

  it('supports controlled value updates', () => {
    const onValueChange = vi.fn()
    const { rerender } = render(
      <VarletProvider>
        <BottomNavigation.Root value={0} onValueChange={onValueChange}>
          <BottomNavigation.Item value={0} label="One" />
          <BottomNavigation.Item value={1} label="Two" />
        </BottomNavigation.Root>
      </VarletProvider>,
    )

    const oneBtn = screen.getByRole('button', { name: 'One' })
    const twoBtn = screen.getByRole('button', { name: 'Two' })

    expect(oneBtn).toHaveAttribute('data-active', '')
    fireEvent.click(twoBtn)
    expect(onValueChange).toHaveBeenCalledWith(1)
    expect(oneBtn).toHaveAttribute('data-active', '')

    rerender(
      <VarletProvider>
        <BottomNavigation.Root value={1} onValueChange={onValueChange}>
          <BottomNavigation.Item value={0} label="One" />
          <BottomNavigation.Item value={1} label="Two" />
        </BottomNavigation.Root>
      </VarletProvider>,
    )
    expect(twoBtn).toHaveAttribute('data-active', '')
  })

  it('renders dot, numeric, and custom ReactNode badges', () => {
    render(
      <VarletProvider>
        <BottomNavigation.Root defaultValue="dot">
          <BottomNavigation.Item value="dot" label="Dot" icon={<span>I1</span>} badge />
          <BottomNavigation.Item value="num" label="Num" icon={<span>I2</span>} badge={12} />
          <BottomNavigation.Item
            value="custom"
            label="Custom"
            icon={<span>I3</span>}
            badge={<span>NEW</span>}
          />
        </BottomNavigation.Root>
      </VarletProvider>,
    )

    expect(
      screen.getByRole('button', { name: /Dot/ }).querySelector('[data-dot]'),
    ).toBeInTheDocument()
    expect(screen.getByText('12')).toBeInTheDocument()
    expect(screen.getByText('NEW')).toBeInTheDocument()
  })

  it('applies fixed, border, safeArea, elevation, zIndex, fab, and forwards native refs', () => {
    const navRef = createRef<HTMLElement>()
    const itemRef = createRef<HTMLButtonElement>()

    render(
      <VarletProvider>
        <BottomNavigation.Root
          ref={navRef}
          defaultValue="a"
          fixed
          border
          safeArea
          elevation
          zIndex={45}
          fab={<button type="button">+</button>}
          className="custom-nav"
        >
          <BottomNavigation.Item ref={itemRef} value="a" className="custom-item">
            Alpha
          </BottomNavigation.Item>
        </BottomNavigation.Root>
      </VarletProvider>,
    )

    const nav = screen.getByRole('navigation')
    expect(navRef.current).toBe(nav)
    expect(itemRef.current).toBe(screen.getByRole('button', { name: 'Alpha' }))
    expect(nav).toHaveClass(
      'fixed',
      'bottom-0',
      'left-0',
      'right-0',
      'border-t',
      'border-outline-variant',
      'pb-[env(safe-area-inset-bottom)]',
      'var-elevation-3',
      'custom-nav',
    )
    expect(nav).toHaveStyle({ zIndex: 45 })
    expect(screen.getByRole('button', { name: '+' })).toBeInTheDocument()
    expect(itemRef.current).toHaveClass('custom-item')
  })
})
