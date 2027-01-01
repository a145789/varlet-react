import { fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vite-plus/test'
import { Tabs } from './index'
import type { TabsHandle } from './index'

function swipeElement(element: HTMLElement, startX: number, endX: number, y = 10): void {
  fireEvent.pointerDown(element, { pointerId: 1, button: 0, clientX: startX, clientY: y })
  fireEvent.pointerMove(element, {
    pointerId: 1,
    button: 0,
    clientX: (startX + endX) / 2,
    clientY: y,
  })
  fireEvent.pointerMove(element, { pointerId: 1, button: 0, clientX: endX, clientY: y })
  fireEvent.pointerUp(element, { pointerId: 1, button: 0, clientX: endX, clientY: y })
}

describe('Tabs', () => {
  it('switches panels in uncontrolled mode and exposes active tab attributes', () => {
    const onValueChange = vi.fn()
    render(
      <Tabs.Root defaultValue="overview" onValueChange={onValueChange}>
        <Tabs.List>
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
          <Tabs.Tab value="details">Details</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="overview">Overview content</Tabs.Panel>
        <Tabs.Panel value="details">Details content</Tabs.Panel>
      </Tabs.Root>,
    )

    const overviewTab = screen.getByRole('tab', { name: 'Overview' })
    const detailsTab = screen.getByRole('tab', { name: 'Details' })

    expect(overviewTab).toHaveAttribute('aria-selected', 'true')
    expect(overviewTab).toHaveAttribute('data-active', '')
    expect(screen.getByText('Overview content')).toBeInTheDocument()
    expect(screen.queryByText('Details content')).not.toBeInTheDocument()

    fireEvent.click(detailsTab)
    expect(detailsTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText('Details content')).toBeInTheDocument()
    expect(onValueChange).toHaveBeenCalledWith('details')
  })

  it('supports controlled value updates', () => {
    function Controlled(): ReactNode {
      const [value, setValue] = useState<string | number>('one')
      return (
        <Tabs.Root value={value} onValueChange={setValue}>
          <Tabs.List>
            <Tabs.Tab value="one">One</Tabs.Tab>
            <Tabs.Tab value="two">Two</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="one">Panel One</Tabs.Panel>
          <Tabs.Panel value="two">Panel Two</Tabs.Panel>
        </Tabs.Root>
      )
    }

    render(<Controlled />)
    expect(screen.getByText('Panel One')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('tab', { name: 'Two' }))
    expect(screen.getByText('Panel Two')).toBeInTheDocument()
  })

  it('applies MD3 variant, color, and vertical orientation styling via context', () => {
    render(
      <Tabs.Root defaultValue="a" orientation="vertical" variant="secondary" color="success">
        <Tabs.List>
          <Tabs.Tab value="a" icon={<svg data-testid="icon-a" />}>
            Alpha
          </Tabs.Tab>
          <Tabs.Tab value="b" disabled>
            Beta
          </Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="a">Alpha panel</Tabs.Panel>
      </Tabs.Root>,
    )

    const alphaTab = screen.getByRole('tab', { name: 'Alpha' })
    const betaTab = screen.getByRole('tab', { name: 'Beta' })

    expect(alphaTab).toHaveClass('flex-row', 'data-[active]:text-on-surface')
    expect(screen.getByTestId('icon-a')).toBeInTheDocument()
    expect(betaTab).toHaveAttribute('aria-disabled', 'true')
    expect(betaTab).toHaveAttribute('data-disabled', '')
    fireEvent.click(betaTab)
    expect(alphaTab).toHaveAttribute('aria-selected', 'true')
    expect(alphaTab.closest('[role="tablist"]')).toHaveClass('flex-col', 'border-r')
  })

  it('supports keepMounted panels and native React 19 refs', () => {
    const rootRef = createRef<HTMLDivElement>()
    const tabRef = createRef<HTMLButtonElement>()
    const panelRef = createRef<HTMLDivElement>()

    render(
      <Tabs.Root ref={rootRef} defaultValue="a">
        <Tabs.List>
          <Tabs.Tab ref={tabRef} value="a">
            A
          </Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel ref={panelRef} value="a">
          Content A
        </Tabs.Panel>
        <Tabs.Panel value="b" keepMounted>
          Content B
        </Tabs.Panel>
      </Tabs.Root>,
    )

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement)
    expect(tabRef.current).toBeInstanceOf(HTMLButtonElement)
    expect(panelRef.current).toBeInstanceOf(HTMLDivElement)
    expect(screen.getByText('Content B')).toBeInTheDocument()
  })

  it('supports short pill indicator mode', () => {
    const { container } = render(
      <Tabs.Root defaultValue="a">
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
          <Tabs.Indicator short />
        </Tabs.List>
      </Tabs.Root>,
    )
    const indicator = container.querySelector('[data-short]')
    expect(indicator).toBeInTheDocument()
    expect(indicator).toHaveClass('bg-transparent', 'h-[3px]')
    expect(indicator?.firstElementChild).toHaveClass('w-8', 'bg-primary')
  })

  it('supports indicatorVariant="short" and indicatorPosition="reverse" on Tabs.Root', () => {
    const { container, rerender } = render(
      <Tabs.Root defaultValue="a" indicatorVariant="short" indicatorPosition="reverse">
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    let list = screen.getByRole('tablist')
    let indicator = container.querySelector('[data-short]')
    expect(list).toHaveClass('border-t')
    expect(indicator).toBeInTheDocument()
    expect(indicator).toHaveAttribute('data-indicator-position', 'reverse')
    expect(indicator).toHaveAttribute('data-indicator-variant', 'short')
    expect(indicator).toHaveClass('top-0', 'bg-transparent', 'h-[3px]')
    expect(indicator?.firstElementChild).toHaveClass('w-8', 'rounded-b-[3px]', 'bg-primary')

    rerender(
      <Tabs.Root
        defaultValue="a"
        orientation="vertical"
        indicatorVariant="short"
        indicatorPosition="reverse"
      >
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    list = screen.getByRole('tablist')
    indicator = container.querySelector('[data-short]')
    expect(list).toHaveClass('border-l')
    expect(indicator).toHaveClass('left-0', 'bg-transparent', 'w-[3px]')
    expect(indicator?.firstElementChild).toHaveClass('h-8', 'rounded-l-[3px]', 'bg-primary')

    rerender(
      <Tabs.Root defaultValue="a" indicatorVariant="short" indicatorPosition="normal">
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Indicator short={false} />
        </Tabs.List>
      </Tabs.Root>,
    )

    expect(container.querySelector('[data-short]')).not.toBeInTheDocument()
    expect(container.querySelector('[data-indicator-variant="full"]')).toHaveClass('bg-primary')
  })

  it('uses the Vue indicator tokens for full indicators and tab metrics', () => {
    render(
      <Tabs.Root defaultValue="a">
        <Tabs.List data-testid="list">
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    const list = screen.getByTestId('list')
    const indicator = list.querySelector('[data-indicator-variant="full"]')
    expect(indicator).toHaveClass('h-0.5', 'bg-primary')
    expect(list).toHaveClass('bg-body')
    expect(screen.getByRole('tab', { name: 'A' })).toHaveClass(
      'px-3',
      'text-sm',
      'leading-[inherit]',
      'font-normal',
      'text-on-surface-variant',
      'h-11',
    )
    expect(list.parentElement).toHaveClass('px-3', 'rounded-[2px]')
  })

  it('forwards HTMLAttributes rest props on all subcomponents', () => {
    render(
      <Tabs.Root defaultValue="a" id="tabs-root" data-testid="root" aria-label="Demo tabs">
        <Tabs.List id="tabs-list" data-testid="list" aria-label="Tab list">
          <Tabs.Tab value="a" id="tab-a" data-testid="tab-a" title="Tab A">
            A
          </Tabs.Tab>
          <Tabs.Indicator id="tabs-indicator" data-testid="indicator" />
        </Tabs.List>
        <Tabs.Panel value="a" id="panel-a" data-testid="panel-a" aria-label="Panel A">
          Content A
        </Tabs.Panel>
      </Tabs.Root>,
    )

    expect(screen.getByTestId('root')).toHaveAttribute('id', 'tabs-root')
    expect(screen.getByTestId('root')).toHaveAttribute('aria-label', 'Demo tabs')
    expect(screen.getByTestId('list')).toHaveAttribute('id', 'tabs-list')
    expect(screen.getByTestId('tab-a')).toHaveAttribute('title', 'Tab A')
    expect(screen.getByTestId('indicator')).toHaveAttribute('id', 'tabs-indicator')
    expect(screen.getByTestId('panel-a')).toHaveAttribute('aria-label', 'Panel A')
  })

  it('supports itemDirection distinct from orientation', () => {
    const { rerender } = render(
      <Tabs.Root defaultValue="a" variant="primary" itemDirection="horizontal">
        <Tabs.List>
          <Tabs.Tab value="a" icon={<svg data-testid="icon" />}>
            Alpha
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    )

    const root = document.querySelector('[data-tabs-root]')
    const tab = screen.getByRole('tab', { name: 'Alpha' })
    expect(root).toHaveAttribute('data-item-direction', 'horizontal')
    expect(tab).toHaveAttribute('data-item-direction', 'horizontal')
    expect(tab).toHaveClass('flex-row', 'h-11')

    rerender(
      <Tabs.Root defaultValue="a" variant="secondary" itemDirection="vertical">
        <Tabs.List>
          <Tabs.Tab value="a" icon={<svg data-testid="icon" />}>
            Alpha
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    )

    expect(root).toHaveAttribute('data-item-direction', 'vertical')
    expect(tab).toHaveAttribute('data-item-direction', 'vertical')
    expect(tab).toHaveClass('flex-col', 'h-[66px]')
  })

  it('wraps Tabs.Root with Sticky when sticky is enabled and forwards sticky props', () => {
    const { container } = render(
      <Tabs.Root
        defaultValue="a"
        sticky
        stickyCssMode
        stickyZIndex={42}
        offsetTop={16}
        data-testid="sticky-tabs"
      >
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    )

    const stickyRoot = container.querySelector('[data-sticky-position="top"]') as HTMLElement
    expect(stickyRoot).toBeInTheDocument()
    expect(stickyRoot).toHaveClass('sticky')
    expect(stickyRoot.style.top).toBe('16px')
    expect(stickyRoot.style.zIndex).toBe('42')
    expect(stickyRoot.contains(screen.getByTestId('sticky-tabs'))).toBe(true)
  })

  it('supports fixedBottom, safeArea, elevation, and scrollable', () => {
    const { rerender } = render(
      <Tabs.Root
        defaultValue="a"
        fixedBottom
        safeArea
        elevation
        scrollable="always"
        data-testid="root"
      >
        <Tabs.List data-testid="list">
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    )

    const root = screen.getByTestId('root')
    const list = screen.getByTestId('list')
    expect(root).toHaveAttribute('data-fixed-bottom', '')
    expect(root).toHaveAttribute('data-safe-area', '')
    expect(root).toHaveAttribute('data-scrollable', 'always')
    expect(root).toHaveClass(
      'fixed',
      'bottom-0',
      'z-[var(--z-nav)]',
      'pb-[env(safe-area-inset-bottom)]',
      'shadow-elevation-4',
    )
    expect(list).toHaveAttribute('data-scrollable', 'always')
    expect(list).toHaveClass('overflow-x-scroll')
    expect(screen.getByRole('tab', { name: 'A' })).toHaveClass('flex-none')

    rerender(
      <Tabs.Root
        defaultValue="a"
        elevation={8}
        orientation="vertical"
        scrollable="always"
        data-testid="root"
      >
        <Tabs.List data-testid="list">
          <Tabs.Tab value="a">A</Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    )

    expect(screen.getByTestId('root')).toHaveClass('shadow-elevation-8')
    expect(screen.getByTestId('list')).toHaveClass('overflow-y-scroll')
  })

  it('fires onTabClick on enabled tabs (including active tab) and respects tab onClick preventDefault', () => {
    const onTabClick = vi.fn()
    const onValueChange = vi.fn()
    const tabOnClick = vi.fn()
    const preventedOnClick = vi.fn((event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault()
    })

    render(
      <Tabs.Root defaultValue="a" onTabClick={onTabClick} onValueChange={onValueChange}>
        <Tabs.List>
          <Tabs.Tab value="a" onClick={tabOnClick}>
            A
          </Tabs.Tab>
          <Tabs.Tab value="b" disabled>
            B
          </Tabs.Tab>
          <Tabs.Tab value="c" onClick={preventedOnClick}>
            C
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    )

    // Clicking already-active tab still calls onTabClick
    fireEvent.click(screen.getByRole('tab', { name: 'A' }))
    expect(tabOnClick).toHaveBeenCalledTimes(1)
    expect(onTabClick).toHaveBeenCalledWith('a', expect.any(Object))
    expect(onValueChange).not.toHaveBeenCalled()

    // Clicking disabled tab does not call onTabClick
    fireEvent.click(screen.getByRole('tab', { name: 'B' }))
    expect(onTabClick).toHaveBeenCalledTimes(1)

    // Calling preventDefault in tab onClick skips root onTabClick
    fireEvent.click(screen.getByRole('tab', { name: 'C' }))
    expect(preventedOnClick).toHaveBeenCalledTimes(1)
    expect(onTabClick).toHaveBeenCalledTimes(1)
  })

  it('switches panels on horizontal pointer swipe, skips disabled tabs, and supports loop', () => {
    const onValueChange = vi.fn()
    render(
      <Tabs.Root defaultValue="a" canSwipe loop onValueChange={onValueChange}>
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b" disabled>
            B
          </Tabs.Tab>
          <Tabs.Tab value="c">C</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Panel A</Tabs.Panel>
        <Tabs.Panel value="b">Panel B</Tabs.Panel>
        <Tabs.Panel value="c">Panel C</Tabs.Panel>
      </Tabs.Root>,
    )

    // Swipe left from A skips disabled B -> C
    const panelA = screen.getByText('Panel A')
    expect(panelA).toHaveAttribute('data-can-swipe', '')
    expect(panelA).toHaveAttribute('data-animated', '')
    swipeElement(panelA, 200, 100)
    expect(screen.getByText('Panel C')).toBeInTheDocument()
    expect(onValueChange).toHaveBeenLastCalledWith('c')

    // Swipe left from C loops back to A
    swipeElement(screen.getByText('Panel C'), 200, 100)
    expect(screen.getByText('Panel A')).toBeInTheDocument()
    expect(onValueChange).toHaveBeenLastCalledWith('a')

    // Swipe right from A loops to C
    swipeElement(screen.getByText('Panel A'), 100, 200)
    expect(screen.getByText('Panel C')).toBeInTheDocument()
    expect(onValueChange).toHaveBeenLastCalledWith('c')
  })

  it('does not wrap when loop is false and ignores vertical drags or disabled animated transition', () => {
    const onValueChange = vi.fn()
    render(
      <Tabs.Root
        defaultValue="a"
        canSwipe
        animated={false}
        loop={false}
        onValueChange={onValueChange}
      >
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Panel A</Tabs.Panel>
        <Tabs.Panel value="b">Panel B</Tabs.Panel>
      </Tabs.Root>,
    )

    const panelA = screen.getByText('Panel A')
    expect(panelA).not.toHaveAttribute('data-animated')
    expect(panelA.style.transition).toBe('none')

    // Swipe right at first tab does not loop
    swipeElement(panelA, 100, 220)
    expect(screen.getByText('Panel A')).toBeInTheDocument()
    expect(onValueChange).not.toHaveBeenCalled()

    // Predominantly vertical drag does not switch
    fireEvent.pointerDown(panelA, { pointerId: 2, button: 0, clientX: 100, clientY: 100 })
    fireEvent.pointerMove(panelA, { pointerId: 2, button: 0, clientX: 105, clientY: 180 })
    fireEvent.pointerMove(panelA, { pointerId: 2, button: 0, clientX: 40, clientY: 220 })
    fireEvent.pointerUp(panelA, { pointerId: 2, button: 0, clientX: 40, clientY: 220 })
    expect(screen.getByText('Panel A')).toBeInTheDocument()
    expect(onValueChange).not.toHaveBeenCalled()

    // Cancelled pointer gesture resets drag state without switching tabs
    fireEvent.pointerDown(panelA, { pointerId: 3, button: 0, clientX: 200, clientY: 20 })
    fireEvent.pointerMove(panelA, { pointerId: 3, button: 0, clientX: 80, clientY: 20 })
    fireEvent.pointerCancel(panelA, { pointerId: 3, button: 0, clientX: 80, clientY: 20 })
    expect(screen.getByText('Panel A')).toBeInTheDocument()
    expect(panelA.style.transform).toBe('')
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('supports uncontrolled swipe without defaultValue or value', () => {
    render(
      <Tabs.Root canSwipe>
        <Tabs.List>
          <Tabs.Tab value="first">First</Tabs.Tab>
          <Tabs.Tab value="second">Second</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="first">First panel</Tabs.Panel>
        <Tabs.Panel value="second">Second panel</Tabs.Panel>
      </Tabs.Root>,
    )

    expect(screen.getByText('First panel')).toBeInTheDocument()
    swipeElement(screen.getByText('First panel'), 200, 80)
    expect(screen.getByText('Second panel')).toBeInTheDocument()
  })

  it('exposes resize and resizeSticky via actionsRef while keeping ref pointing to DOM', () => {
    const rootRef = createRef<HTMLDivElement>()
    const actionsRef = createRef<TabsHandle>()
    const resizeListener = vi.fn()
    window.addEventListener('resize', resizeListener)

    render(
      <Tabs.Root ref={rootRef} actionsRef={actionsRef} defaultValue="a" sticky>
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
          <Tabs.Indicator data-testid="indicator" />
        </Tabs.List>
      </Tabs.Root>,
    )

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement)
    expect(actionsRef.current).toBeDefined()

    const tabA = screen.getByRole('tab', { name: 'A' })
    Object.defineProperty(tabA, 'offsetLeft', { value: 24, configurable: true })
    Object.defineProperty(tabA, 'offsetTop', { value: 0, configurable: true })
    Object.defineProperty(tabA, 'offsetWidth', { value: 80, configurable: true })
    Object.defineProperty(tabA, 'offsetHeight', { value: 44, configurable: true })

    actionsRef.current?.resize()
    const indicator = screen.getByTestId('indicator')
    expect(indicator.style.getPropertyValue('--active-tab-left')).toBe('24px')
    expect(indicator.style.getPropertyValue('--active-tab-width')).toBe('80px')
    expect(indicator.style.getPropertyValue('--active-tab-height')).toBe('44px')

    actionsRef.current?.resizeSticky()
    expect(resizeListener).toHaveBeenCalledTimes(1)

    window.removeEventListener('resize', resizeListener)
  })
})
