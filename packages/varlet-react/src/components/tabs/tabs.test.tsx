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

function renderBasicTabs(): void {
  render(
    <Tabs.Root defaultValue={0}>
      <Tabs.List>
        <Tabs.Tab value={0}>Option 1</Tabs.Tab>
        <Tabs.Tab value={1}>Option 2</Tabs.Tab>
        <Tabs.Tab value={2}>Option 3</Tabs.Tab>
        <Tabs.Indicator />
      </Tabs.List>
    </Tabs.Root>,
  )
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

  it('matches the Vue default horizontal strip and fills the available width', () => {
    renderBasicTabs()

    const root = document.querySelector('[data-tabs-root]') as HTMLElement
    const list = screen.getByRole('tablist')
    const tab = screen.getByRole('tab', { name: 'Option 1' })
    const indicator = list.querySelector('[data-indicator-variant="full"]') as HTMLElement

    expect(root).toHaveClass('flex', 'flex-col')
    expect(root).toHaveAttribute('data-item-direction', 'horizontal')
    expect(list).toHaveClass(
      'relative',
      'flex',
      'flex-row',
      'h-11',
      'items-stretch',
      'px-3',
      'bg-surface',
      'rounded-[2px]',
      'overflow-x-auto',
    )
    expect(list).not.toHaveClass('border-b')
    expect(tab).toHaveClass(
      'grow',
      'shrink-0',
      'basis-auto',
      'flex-row',
      'px-3',
      'text-sm',
      'leading-[normal]',
      'font-normal',
      'text-on-surface-variant',
      'data-[active]:text-primary',
      'data-[disabled]:text-text-disabled',
    )
    expect(tab).not.toHaveClass('flex-col')
    expect(tab).not.toHaveClass('h-[66px]')
    expect(indicator).toHaveClass('bottom-0', 'left-0', 'h-0.5', 'bg-primary')
    expect(indicator).toHaveClass(
      'w-[var(--active-tab-width)]',
      'translate-x-[var(--active-tab-left)]',
      '[[hidden]]:hidden',
    )
    expect(indicator.firstElementChild).toHaveClass('h-full', 'w-full', 'bg-inherit')
  })

  it('supports vertical layout and vertical item direction independently', () => {
    const { rerender } = render(
      <Tabs.Root defaultValue={0} orientation="vertical">
        <Tabs.List>
          <Tabs.Tab value={0}>Option 1</Tabs.Tab>
          <Tabs.Tab value={1}>Option 2</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    let list = screen.getByRole('tablist')
    expect(list).toHaveClass('flex-col', 'overflow-y-auto')
    expect(list).toHaveClass('h-11')
    expect(screen.getByRole('tab', { name: 'Option 1' })).toHaveClass('flex-row')
    let indicator = list.querySelector('[data-indicator-variant="full"]') as HTMLElement
    expect(indicator).toHaveClass(
      'top-0',
      'left-0',
      'w-0.5',
      'h-[var(--active-tab-height)]',
      'translate-y-[var(--active-tab-top)]',
    )

    rerender(
      <Tabs.Root defaultValue={0} orientation="vertical" itemDirection="vertical">
        <Tabs.List>
          <Tabs.Tab value={0}>Option 1</Tabs.Tab>
          <Tabs.Tab value={1}>Option 2</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    list = screen.getByRole('tablist')
    expect(list).toHaveClass('h-[66px]')
    expect(screen.getByRole('tab', { name: 'Option 1' })).toHaveClass('flex-col')
    expect(document.querySelector('[data-tabs-root]')).toHaveAttribute(
      'data-item-direction',
      'vertical',
    )
  })

  it('supports custom color props including active, inactive, disabled and indicator colors', () => {
    render(
      <Tabs.Root
        defaultValue={0}
        color="rgb(1, 2, 3)"
        activeColor="rgb(4, 5, 6)"
        inactiveColor="rgb(7, 8, 9)"
        disabledColor="rgb(10, 11, 12)"
        indicatorColor="rgb(13, 14, 15)"
      >
        <Tabs.List>
          <Tabs.Tab value={0}>Active</Tabs.Tab>
          <Tabs.Tab value={1}>Inactive</Tabs.Tab>
          <Tabs.Tab value={2} disabled>
            Disabled
          </Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    const list = screen.getByRole('tablist')
    const activeTab = screen.getByRole('tab', { name: 'Active' })
    const inactiveTab = screen.getByRole('tab', { name: 'Inactive' })
    const disabledTab = screen.getByRole('tab', { name: 'Disabled' })
    const indicator = list.querySelector('[data-indicator-variant="full"]') as HTMLElement

    expect(list.style.background).toBe('rgb(1, 2, 3)')
    expect(activeTab.style.color).toBe('rgb(4, 5, 6)')
    expect(inactiveTab.style.color).toBe('rgb(7, 8, 9)')
    expect(disabledTab.style.color).toBe('rgb(10, 11, 12)')
    expect(indicator.firstElementChild).toHaveStyle({ background: 'rgb(13, 14, 15)' })
  })

  it('falls back to the active color for the indicator and supports custom thickness', () => {
    const { rerender } = render(
      <Tabs.Root defaultValue={0} activeColor="rgb(1, 2, 3)" indicatorSize={6}>
        <Tabs.List>
          <Tabs.Tab value={0}>A</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    let indicator = screen
      .getByRole('tablist')
      .querySelector('[data-indicator-variant="full"]') as HTMLElement
    expect(indicator.style.height).toBe('6px')
    expect(indicator.firstElementChild).toHaveStyle({ background: 'rgb(1, 2, 3)' })

    rerender(
      <Tabs.Root
        defaultValue={0}
        orientation="vertical"
        activeColor="rgb(1, 2, 3)"
        indicatorSize="5px"
      >
        <Tabs.List>
          <Tabs.Tab value={0}>A</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    indicator = screen
      .getByRole('tablist')
      .querySelector('[data-indicator-variant="full"]') as HTMLElement
    expect(indicator.style.width).toBe('5px')
  })

  it('supports short pill indicators and reverse position in both orientations', () => {
    const { rerender } = render(
      <Tabs.Root defaultValue={0} indicatorVariant="short">
        <Tabs.List>
          <Tabs.Tab value={0}>A</Tabs.Tab>
          <Tabs.Tab value={1}>B</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    let indicator = screen.getByRole('tablist').querySelector('[data-short]') as HTMLElement
    expect(indicator).toHaveClass('h-[3px]', 'bg-transparent', 'bottom-0')
    expect(indicator.firstElementChild).toHaveClass(
      'w-8',
      'max-w-full',
      'rounded-t-[3px]',
      'bg-primary',
    )

    rerender(
      <Tabs.Root defaultValue={0} indicatorPosition="reverse" indicatorVariant="short">
        <Tabs.List>
          <Tabs.Tab value={0}>A</Tabs.Tab>
          <Tabs.Tab value={1}>B</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    indicator = screen.getByRole('tablist').querySelector('[data-short]') as HTMLElement
    expect(indicator).toHaveClass('top-0', 'h-[3px]')
    expect(indicator.firstElementChild).toHaveClass('rounded-b-[3px]')

    rerender(
      <Tabs.Root
        defaultValue={0}
        orientation="vertical"
        indicatorPosition="reverse"
        indicatorVariant="short"
      >
        <Tabs.List>
          <Tabs.Tab value={0}>A</Tabs.Tab>
          <Tabs.Tab value={1}>B</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    indicator = screen.getByRole('tablist').querySelector('[data-short]') as HTMLElement
    expect(indicator).toHaveClass('right-0', 'w-[3px]', 'bg-transparent')
    expect(indicator.firstElementChild).toHaveClass(
      'h-8',
      'max-h-full',
      'rounded-l-[3px]',
      'bg-primary',
    )

    rerender(
      <Tabs.Root defaultValue={0} indicatorVariant="short">
        <Tabs.List>
          <Tabs.Tab value={0}>A</Tabs.Tab>
          <Tabs.Indicator short={false} />
        </Tabs.List>
      </Tabs.Root>,
    )

    expect(screen.getByRole('tablist').querySelector('[data-short]')).not.toBeInTheDocument()
    indicator = screen
      .getByRole('tablist')
      .querySelector('[data-indicator-variant="full"]') as HTMLElement
    expect(indicator).toHaveClass('h-0.5', 'bg-primary')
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

  it('renders an icon slot and supports independent ripple toggling', () => {
    const { rerender } = render(
      <Tabs.Root defaultValue={0} itemDirection="vertical">
        <Tabs.List>
          <Tabs.Tab value={0} icon={<svg data-testid="icon" />}>
            Alpha
          </Tabs.Tab>
          <Tabs.Tab value={1} ripple={false}>
            Beta
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    )

    const alphaTab = screen.getByRole('tab', { name: 'Alpha' })
    expect(screen.getByTestId('icon')).toBeInTheDocument()
    expect(alphaTab).toHaveClass('flex-col')
    expect(alphaTab).not.toHaveClass('h-[66px]')
    expect(alphaTab).not.toHaveClass('gap-1')

    rerender(
      <Tabs.Root defaultValue={0} itemDirection="vertical">
        <Tabs.List>
          <Tabs.Tab value={0} icon={<svg data-testid="icon" />} ripple={false}>
            Alpha
          </Tabs.Tab>
        </Tabs.List>
      </Tabs.Root>,
    )

    expect(screen.getByRole('tab', { name: 'Alpha' })).toBeInTheDocument()
  })

  it('wraps only the tab strip with Sticky when sticky is enabled', () => {
    const { container } = render(
      <Tabs.Root
        defaultValue="a"
        sticky
        stickyCssMode
        stickyZIndex={42}
        offsetTop={16}
        data-testid="tabs-root"
      >
        <Tabs.List>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="a">Panel A</Tabs.Panel>
      </Tabs.Root>,
    )

    const stickyRoot = container.querySelector('[data-sticky-position="top"]') as HTMLElement
    const root = screen.getByTestId('tabs-root')
    const list = screen.getByRole('tablist')
    const panel = screen.getByText('Panel A')

    expect(stickyRoot).toBeInTheDocument()
    expect(stickyRoot).toHaveClass('sticky')
    expect(stickyRoot.style.top).toBe('16px')
    expect(stickyRoot.style.zIndex).toBe('42')
    expect(stickyRoot.contains(list)).toBe(true)
    expect(root).not.toBe(stickyRoot)
    expect(stickyRoot.contains(panel)).toBe(false)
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
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    const root = screen.getByTestId('root')
    const list = screen.getByTestId('list')
    expect(root).toHaveAttribute('data-fixed-bottom', '')
    expect(root).toHaveAttribute('data-safe-area', '')
    expect(root).toHaveAttribute('data-scrollable', 'always')
    expect(list).toHaveClass(
      'fixed',
      'bottom-0',
      'z-[var(--z-nav)]',
      'box-content',
      'pb-[env(safe-area-inset-bottom)]',
      'shadow-elevation-4',
      'overflow-x-scroll',
    )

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
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>,
    )

    expect(screen.getByTestId('root')).not.toHaveClass('shadow-elevation-8')
    expect(screen.getByTestId('list')).toHaveClass('shadow-elevation-8', 'overflow-y-scroll')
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

    fireEvent.click(screen.getByRole('tab', { name: 'A' }))
    expect(tabOnClick).toHaveBeenCalledTimes(1)
    expect(onTabClick).toHaveBeenCalledWith('a', expect.any(Object))
    expect(onValueChange).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('tab', { name: 'B' }))
    expect(onTabClick).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole('tab', { name: 'C' }))
    expect(preventedOnClick).toHaveBeenCalledTimes(1)
    expect(onTabClick).toHaveBeenCalledTimes(1)
  })

  it('switches panels on horizontal pointer swipe, skips disabled tabs, and supports loop', () => {
    const onValueChange = vi.fn()
    render(
      <Tabs.Root defaultValue="a" loop onValueChange={onValueChange}>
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

    const panelA = screen.getByText('Panel A')
    expect(panelA).toHaveAttribute('data-can-swipe', '')
    expect(panelA).toHaveAttribute('data-animated', '')
    swipeElement(panelA, 200, 100)
    expect(screen.getByText('Panel C')).toBeInTheDocument()
    expect(onValueChange).toHaveBeenLastCalledWith('c')

    swipeElement(screen.getByText('Panel C'), 200, 100)
    expect(screen.getByText('Panel A')).toBeInTheDocument()
    expect(onValueChange).toHaveBeenLastCalledWith('a')

    swipeElement(screen.getByText('Panel A'), 100, 200)
    expect(screen.getByText('Panel C')).toBeInTheDocument()
    expect(onValueChange).toHaveBeenLastCalledWith('c')
  })

  it('does not wrap when loop is false and ignores vertical drags or disabled transition', () => {
    const onValueChange = vi.fn()
    render(
      <Tabs.Root defaultValue="a" animated={false} loop={false} onValueChange={onValueChange}>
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

    swipeElement(panelA, 100, 220)
    expect(screen.getByText('Panel A')).toBeInTheDocument()
    expect(onValueChange).not.toHaveBeenCalled()

    fireEvent.pointerDown(panelA, { pointerId: 2, button: 0, clientX: 100, clientY: 100 })
    fireEvent.pointerMove(panelA, { pointerId: 2, button: 0, clientX: 105, clientY: 180 })
    fireEvent.pointerMove(panelA, { pointerId: 2, button: 0, clientX: 40, clientY: 220 })
    fireEvent.pointerUp(panelA, { pointerId: 2, button: 0, clientX: 40, clientY: 220 })
    expect(screen.getByText('Panel A')).toBeInTheDocument()
    expect(onValueChange).not.toHaveBeenCalled()

    fireEvent.pointerDown(panelA, { pointerId: 3, button: 0, clientX: 200, clientY: 20 })
    fireEvent.pointerMove(panelA, { pointerId: 3, button: 0, clientX: 80, clientY: 20 })
    fireEvent.pointerCancel(panelA, { pointerId: 3, button: 0, clientX: 80, clientY: 20 })
    expect(screen.getByText('Panel A')).toBeInTheDocument()
    expect(panelA.style.transform).toBe('')
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('supports uncontrolled swipe without value or defaultValue', () => {
    render(
      <Tabs.Root>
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
