import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { VarletProvider } from '../../provider/varlet-provider'
import { BottomNavigation } from './index'

describe('BottomNavigation', () => {
  it('supports uncontrolled defaultValue and highlights active item with MD3 pill when variant is true', () => {
    const onValueChange = vi.fn()

    render(
      <VarletProvider>
        <BottomNavigation.Root defaultValue="home" variant onValueChange={onValueChange}>
          <BottomNavigation.Item value="home" label="Home" icon={<span>H</span>} />
          <BottomNavigation.Item value="search" label="Search" icon={<span>S</span>} />
          <BottomNavigation.Item value="profile" label="Profile" disabled />
        </BottomNavigation.Root>
      </VarletProvider>,
    )

    const nav = screen.getByRole('navigation')
    const homeBtn = screen.getByRole('button', { name: /Home/ })
    const searchBtn = screen.getByRole('button', { name: /Search/ })
    const profileBtn = screen.getByRole('button', { name: /Profile/ })

    expect(nav).toHaveAttribute('data-variant', '')
    expect(nav).toHaveClass('min-h-[66px]')
    expect(homeBtn).toHaveAttribute('data-active', '')
    expect(homeBtn).toHaveAttribute('aria-current', 'page')
    expect(homeBtn.querySelector('[data-active]')).toHaveClass(
      'bg-info-container',
      'text-on-info-container',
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

  it('uses standard active text highlight without pill when variant is false (default)', () => {
    render(
      <VarletProvider>
        <BottomNavigation.Root defaultValue="home">
          <BottomNavigation.Item value="home" label="Home" icon={<span>H</span>} />
          <BottomNavigation.Item value="search" label="Search" icon={<span>S</span>} />
        </BottomNavigation.Root>
      </VarletProvider>,
    )

    const nav = screen.getByRole('navigation')
    const homeBtn = screen.getByRole('button', { name: /Home/ })
    expect(nav).not.toHaveAttribute('data-variant')
    expect(nav).toHaveClass('min-h-[50px]')
    expect(homeBtn).toHaveClass('text-primary', 'bg-primary-container')
    expect(homeBtn.querySelector('[data-active]')).not.toHaveClass('bg-info-container')
  })

  it('supports animated prop and disables transitions when animated is false', () => {
    const { rerender } = render(
      <VarletProvider>
        <BottomNavigation.Root defaultValue="home">
          <BottomNavigation.Item value="home" label="Home" icon={<span>H</span>} />
        </BottomNavigation.Root>
      </VarletProvider>,
    )

    expect(screen.getByRole('navigation')).toHaveAttribute('data-animated', '')
    expect(screen.getByText('Home')).toHaveClass('scale-[1.08]')

    rerender(
      <VarletProvider>
        <BottomNavigation.Root defaultValue="home" animated={false}>
          <BottomNavigation.Item value="home" label="Home" icon={<span>H</span>} />
        </BottomNavigation.Root>
      </VarletProvider>,
    )

    expect(screen.getByRole('navigation')).not.toHaveAttribute('data-animated')
    expect(screen.getByRole('button', { name: /Home/ })).toHaveClass('transition-none')
    expect(screen.getByText('Home')).not.toHaveClass('scale-[1.08]')
    expect(screen.getByText('Home')).toHaveClass('transition-none')
  })

  it('renders placeholder spacer only when fixed and placeholder are enabled', () => {
    const { container, rerender } = render(
      <VarletProvider>
        <BottomNavigation.Root defaultValue="a" placeholder>
          <BottomNavigation.Item value="a" label="Alpha" />
        </BottomNavigation.Root>
      </VarletProvider>,
    )
    expect(container.querySelector('[data-placeholder]')).not.toBeInTheDocument()

    rerender(
      <VarletProvider>
        <BottomNavigation.Root defaultValue="a" fixed placeholder variant>
          <BottomNavigation.Item value="a" label="Alpha" />
        </BottomNavigation.Root>
      </VarletProvider>,
    )
    const spacer = container.querySelector('[data-placeholder]')
    expect(spacer).toBeInTheDocument()
    expect(spacer).toHaveStyle({ height: '66px' })
    expect(spacer).toHaveAttribute('aria-hidden', 'true')
  })

  it('supports synchronous and async beforeChange guards', async () => {
    const onValueChange = vi.fn()
    const syncGuard = vi.fn((next: string | number) => next !== 'blocked')

    const { rerender } = render(
      <VarletProvider>
        <BottomNavigation.Root
          defaultValue="home"
          beforeChange={syncGuard}
          onValueChange={onValueChange}
        >
          <BottomNavigation.Item value="home" label="Home" />
          <BottomNavigation.Item value="blocked" label="Blocked" />
          <BottomNavigation.Item value="allowed" label="Allowed" />
        </BottomNavigation.Root>
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Home' }))
    expect(syncGuard).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: 'Blocked' }))
    expect(syncGuard).toHaveBeenCalledWith('blocked')
    expect(onValueChange).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: 'Allowed' }))
    expect(onValueChange).toHaveBeenCalledWith('allowed')

    const asyncGuard = vi.fn(async (next: string | number) => next !== 'deny')
    rerender(
      <VarletProvider>
        <BottomNavigation.Root
          defaultValue="allowed"
          beforeChange={asyncGuard}
          onValueChange={onValueChange}
        >
          <BottomNavigation.Item value="allowed" label="Allowed" />
          <BottomNavigation.Item value="deny" label="Deny" />
          <BottomNavigation.Item value="pass" label="Pass" />
        </BottomNavigation.Root>
      </VarletProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Deny' }))
    await Promise.resolve()
    expect(onValueChange).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole('button', { name: 'Pass' }))
    await Promise.resolve()
    expect(onValueChange).toHaveBeenCalledWith('pass')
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

    const dotBadge = screen.getByRole('button', { name: /Dot/ }).querySelector('[data-dot]')
    expect(dotBadge).toBeInTheDocument()
    expect(dotBadge).toHaveAttribute('data-position', 'right-top')
    expect(dotBadge).toHaveClass('right-0', 'top-0')
    expect(dotBadge).not.toHaveClass('left-0')

    const numericBadge = screen.getByText('12')
    expect(numericBadge).toHaveAttribute('data-position', 'right-top')
    expect(numericBadge).toHaveClass('right-0', 'top-0')
    expect(numericBadge).not.toHaveClass('left-0')

    const customBadge = screen.getByText('NEW')
    expect(customBadge.parentElement).toHaveClass(
      'absolute',
      'top-0',
      'right-0',
      'translate-x-1/2',
      '-translate-y-1/2',
      'z-10',
    )
    expect(customBadge.parentElement).not.toHaveClass('left-0')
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
      'shadow-elevation-3',
      'custom-nav',
    )
    expect(nav).toHaveStyle({ zIndex: 45 })
    expect(screen.getByRole('button', { name: '+' })).toBeInTheDocument()
    expect(itemRef.current).toHaveClass('custom-item')
  })

  it('centers fab for even items and places it on the right for odd items', () => {
    const fab = <button type="button">+</button>

    const { rerender } = render(
      <VarletProvider>
        <BottomNavigation.Root defaultValue="alpha" fab={fab}>
          <BottomNavigation.Item value="alpha" label="Alpha" />
          <BottomNavigation.Item value="beta" label="Beta" />
          <BottomNavigation.Item value="gamma" label="Gamma" />
          <BottomNavigation.Item value="delta" label="Delta" />
        </BottomNavigation.Root>
      </VarletProvider>,
    )

    expect(screen.getByRole('button', { name: '+' }).parentElement).toHaveClass(
      'right-[calc(50%-25px)]',
      'transition-[right]',
    )
    expect(screen.getByRole('button', { name: '+' }).parentElement).not.toHaveClass('right-1')
    expect(screen.getByRole('button', { name: 'Beta' })).toHaveClass('mr-[25px]')
    expect(screen.getByRole('button', { name: 'Gamma' })).toHaveClass('ml-[25px]')
    expect(screen.getByRole('button', { name: 'Alpha' })).not.toHaveClass(
      'mr-[25px]',
      'ml-[25px]',
      'mr-[54px]',
    )
    expect(screen.getByRole('button', { name: 'Delta' })).not.toHaveClass('mr-[54px]')

    rerender(
      <VarletProvider>
        <BottomNavigation.Root defaultValue="alpha" fab={fab}>
          <BottomNavigation.Item value="alpha" label="Alpha" />
          <BottomNavigation.Item value="beta" label="Beta" />
          <BottomNavigation.Item value="gamma" label="Gamma" />
          <BottomNavigation.Item value="delta" label="Delta" />
          <BottomNavigation.Item value="epsilon" label="Epsilon" />
        </BottomNavigation.Root>
      </VarletProvider>,
    )

    expect(screen.getByRole('button', { name: '+' }).parentElement).toHaveClass('right-1')
    expect(screen.getByRole('button', { name: '+' }).parentElement).not.toHaveClass(
      'right-[calc(50%-25px)]',
    )
    expect(screen.getByRole('button', { name: 'Alpha' })).not.toHaveClass(
      'mr-[25px]',
      'ml-[25px]',
      'mr-[54px]',
    )
    expect(screen.getByRole('button', { name: 'Beta' })).not.toHaveClass('mr-[25px]', 'ml-[25px]')
    expect(screen.getByRole('button', { name: 'Gamma' })).not.toHaveClass('mr-[25px]', 'ml-[25px]')
    expect(screen.getByRole('button', { name: 'Delta' })).not.toHaveClass(
      'mr-[25px]',
      'ml-[25px]',
      'mr-[54px]',
    )
    expect(screen.getByRole('button', { name: 'Epsilon' })).toHaveClass('mr-[54px]')

    rerender(
      <VarletProvider>
        <BottomNavigation.Root defaultValue="alpha">
          <BottomNavigation.Item value="alpha" label="Alpha" />
          <BottomNavigation.Item value="beta" label="Beta" />
          <BottomNavigation.Item value="gamma" label="Gamma" />
          <BottomNavigation.Item value="delta" label="Delta" />
        </BottomNavigation.Root>
      </VarletProvider>,
    )

    expect(screen.getByRole('button', { name: 'Beta' })).not.toHaveClass('mr-[25px]')
    expect(screen.getByRole('button', { name: 'Gamma' })).not.toHaveClass('ml-[25px]')
  })
})
