import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { createContext, useContext, useImperativeHandle, useRef, useState } from 'react'
import type {
  ButtonHTMLAttributes,
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  PointerEvent,
  ReactNode,
  Ref,
} from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { Sticky } from '../sticky'
import { getTabsStyles } from './tabs.styles'
import type {
  TabsColor,
  TabsDirection,
  TabsIndicatorPosition,
  TabsIndicatorVariant,
  TabsOrientation,
  TabsScrollable,
  TabsVariant,
} from './tabs.styles'

export type {
  TabsColor,
  TabsDirection,
  TabsIndicatorPosition,
  TabsIndicatorVariant,
  TabsOrientation,
  TabsScrollable,
  TabsVariant,
}
export type TabsValue = string | number

/**
 * Imperative handle exposed via `actionsRef` on `<Tabs.Root>`.
 */
export interface TabsHandle {
  /**
   * Recalculates the active tab indicator metrics and scrolls the active tab into view.
   */
  resize: () => void
  /**
   * Recalculates sticky positioning when `sticky` is enabled.
   */
  resizeSticky: () => void
}

interface RegisteredTabEntry {
  element: HTMLButtonElement
  value: TabsValue
  disabled: boolean
}

interface TabsStyleContextValue {
  orientation: TabsOrientation
  itemDirection?: TabsDirection
  variant: TabsVariant
  color: TabsColor
  indicatorPosition: TabsIndicatorPosition
  indicatorVariant: TabsIndicatorVariant
  scrollable: TabsScrollable
  canSwipe: boolean
  animated: boolean
  loop: boolean
  onTabClick?: (value: TabsValue, event: MouseEvent<HTMLElement>) => void
  registerList: (element: HTMLDivElement | null) => void
  registerIndicator: (element: HTMLSpanElement | null) => void
  registerTab: (element: HTMLButtonElement, value: TabsValue, disabled: boolean) => () => void
  getAdjacentTab: (
    direction: 'prev' | 'next',
    currentPanelValue: TabsValue,
    allowLoop: boolean,
  ) => RegisteredTabEntry | null
  selectBySwipe: (target: RegisteredTabEntry) => void
}

const TabsStyleContext = createContext<TabsStyleContextValue>({
  orientation: 'horizontal',
  variant: 'primary',
  color: 'primary',
  indicatorPosition: 'normal',
  indicatorVariant: 'full',
  scrollable: 'auto',
  canSwipe: false,
  animated: true,
  loop: false,
  registerList: () => {},
  registerIndicator: () => {},
  registerTab: () => () => {},
  getAdjacentTab: () => null,
  selectBySwipe: () => {},
})

function mergeRefs<T>(
  internal: (node: T | null) => (() => void) | void,
  external: Ref<T> | undefined,
): (node: T | null) => () => void {
  return (node: T | null): (() => void) => {
    const cleanupInternal = internal(node)
    let cleanupExternal: (() => void) | void

    if (typeof external === 'function') {
      cleanupExternal = external(node)
    } else if (external != null) {
      external.current = node
    }

    return () => {
      cleanupInternal?.()
      if (typeof cleanupExternal === 'function') {
        cleanupExternal()
      } else if (external != null && typeof external !== 'function') {
        external.current = null
      }
    }
  }
}

export interface TabsRootProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'color' | 'onChange' | 'className'
> {
  /**
   * Controlled value of the currently active tab.
   */
  value?: TabsValue
  /**
   * Initial active tab value when uncontrolled.
   * @default 0
   */
  defaultValue?: TabsValue
  /**
   * Callback fired when the active tab changes.
   */
  onValueChange?: (value: TabsValue) => void
  /**
   * Callback fired whenever an enabled tab is clicked (even if already active).
   */
  onTabClick?: (value: TabsValue, event: MouseEvent<HTMLElement>) => void
  /**
   * Layout orientation of the tab list and indicator (maps to Vue `layoutDirection`).
   * @default 'horizontal'
   */
  orientation?: TabsOrientation
  /**
   * Layout direction of icon and label inside each tab item.
   * When omitted, follows the MD3 `variant` default (`'vertical'` for `'primary'`, `'horizontal'` for `'secondary'`).
   */
  itemDirection?: TabsDirection
  /**
   * Material Design 3 tab bar style variant.
   * @default 'primary'
   */
  variant?: TabsVariant
  /**
   * Semantic accent color for the indicator and active primary tab text.
   * @default 'primary'
   */
  color?: TabsColor
  /**
   * Placement edge of the active indicator bar relative to the tab list.
   * `'normal'` places it at bottom (horizontal) or right (vertical); `'reverse'` flips to top or left.
   * @default 'normal'
   */
  indicatorPosition?: TabsIndicatorPosition
  /**
   * Visual width/length mode of the active indicator bar.
   * Can be overridden per `<Tabs.Indicator short={...} />`.
   * @default 'full'
   */
  indicatorVariant?: TabsIndicatorVariant
  /**
   * Pins the tab bar using `<Sticky>` when scrolling past it.
   * @default false
   */
  sticky?: boolean
  /**
   * Uses native CSS `position: sticky` inside `<Sticky>` when `sticky` is enabled.
   * @default false
   */
  stickyCssMode?: boolean
  /**
   * CSS `z-index` forwarded to `<Sticky>` when `sticky` is enabled.
   * @default 10
   */
  stickyZIndex?: number | string
  /**
   * Distance from the top edge forwarded to `<Sticky>` when `sticky` is enabled (numbers default to `px`).
   * @default 0
   */
  offsetTop?: number | string
  /**
   * Fixes the tab container to the bottom edge of the viewport.
   * @default false
   */
  fixedBottom?: boolean
  /**
   * Adds bottom safe-area inset padding (`env(safe-area-inset-bottom)`).
   * @default false
   */
  safeArea?: boolean
  /**
   * Elevation shadow level (`true` maps to level `4`).
   * @default false
   */
  elevation?: boolean | number | string
  /**
   * Controls tab list scrolling behavior (`'auto'` or `'always'`).
   * @default 'auto'
   */
  scrollable?: TabsScrollable
  /**
   * Enables horizontal pointer drag gestures on `<Tabs.Panel>` to switch tabs.
   * @default false
   */
  canSwipe?: boolean
  /**
   * Enables smooth transition animations when swiping or resetting `<Tabs.Panel>`.
   * @default true
   */
  animated?: boolean
  /**
   * Loops panel swipe navigation from the last enabled tab back to the first (and vice versa).
   * @default false
   */
  loop?: boolean
  /**
   * Imperative handle ref exposing `{ resize, resizeSticky }`.
   */
  actionsRef?: Ref<TabsHandle>
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Tab list and panel children.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered root element.
   */
  ref?: Ref<HTMLDivElement>
}

export interface TabsListProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  /**
   * Automatically activate tabs when navigating with arrow keys.
   * @default false
   */
  activateOnFocus?: boolean
  /**
   * Loop keyboard focus from the last tab back to the first.
   * @default true
   */
  loopFocus?: boolean
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * `<Tabs.Tab>` items and optional `<Tabs.Indicator />`.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered list element.
   */
  ref?: Ref<HTMLDivElement>
}

export interface TabsTabProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'disabled' | 'className'
> {
  /**
   * Unique value identifying this tab and matching its `<Tabs.Panel>`.
   */
  value: TabsValue
  /**
   * Disables user interaction with this tab.
   * @default false
   */
  disabled?: boolean
  /**
   * Optional icon element rendered before/above the label depending on variant or `itemDirection`.
   */
  icon?: ReactNode
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Tab label content.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered tab button element.
   */
  ref?: Ref<HTMLButtonElement>
}

export interface TabsIndicatorProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'className'> {
  /**
   * Renders a compact MD3 pill indicator (`3px` thick, `32px` centered bar).
   * When omitted, inherits `indicatorVariant === 'short'` from `<Tabs.Root>`.
   */
  short?: boolean
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Native React 19 ref to the rendered indicator element.
   */
  ref?: Ref<HTMLSpanElement>
}

export interface TabsPanelProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'value' | 'className'
> {
  /**
   * Value matching the corresponding `<Tabs.Tab>`.
   */
  value: TabsValue
  /**
   * Keeps the panel mounted in the DOM while inactive.
   * @default false
   */
  keepMounted?: boolean
  /**
   * Overrides `<Tabs.Root canSwipe>` for this panel.
   */
  canSwipe?: boolean
  /**
   * Overrides `<Tabs.Root animated>` for this panel.
   */
  animated?: boolean
  /**
   * Overrides `<Tabs.Root loop>` for this panel.
   */
  loop?: boolean
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Panel body content.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered panel element.
   */
  ref?: Ref<HTMLDivElement>
}

function TabsRoot({
  value: valueProp,
  defaultValue,
  onValueChange,
  onTabClick,
  orientation = 'horizontal',
  itemDirection,
  variant = 'primary',
  color = 'primary',
  indicatorPosition = 'normal',
  indicatorVariant = 'full',
  sticky = false,
  stickyCssMode = false,
  stickyZIndex = 10,
  offsetTop = 0,
  fixedBottom = false,
  safeArea = false,
  elevation = false,
  scrollable = 'auto',
  canSwipe = false,
  animated = true,
  loop = false,
  actionsRef,
  className,
  children,
  ref,
  ...rest
}: TabsRootProps): ReactNode {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const listRef = useRef<HTMLDivElement | null>(null)
  const indicatorRef = useRef<HTMLSpanElement | null>(null)
  const tabRegistryRef = useRef<Map<HTMLButtonElement, RegisteredTabEntry>>(new Map())

  // Lock whether BaseTabs.Root runs controlled on initial render to prevent uncontrolled-to-controlled warnings.
  const [useManagedValue] = useState(() => valueProp !== undefined || defaultValue !== undefined)
  const [managedValue, setManagedValue] = useControllableState<TabsValue | undefined>({
    value: valueProp,
    defaultValue,
    onChange: (next) => {
      if (next !== undefined) {
        onValueChange?.(next)
      }
    },
  })

  function getOrderedTabs(): RegisteredTabEntry[] {
    const rootEl = rootRef.current
    const registry = tabRegistryRef.current
    if (!rootEl) {
      return Array.from(registry.values())
    }
    const ordered: RegisteredTabEntry[] = []
    const tabButtons = rootEl.querySelectorAll<HTMLButtonElement>('[role="tab"]')
    for (const button of tabButtons) {
      if (button.closest('[data-tabs-root]') !== rootEl) {
        continue
      }
      const entry = registry.get(button)
      if (entry) {
        ordered.push(entry)
      }
    }
    return ordered
  }

  function getAdjacentTab(
    direction: 'prev' | 'next',
    currentPanelValue: TabsValue,
    allowLoop: boolean,
  ): RegisteredTabEntry | null {
    const ordered = getOrderedTabs()
    if (ordered.length === 0) {
      return null
    }

    const currentIndex = ordered.findIndex((entry) => entry.value === currentPanelValue)
    if (currentIndex === -1) {
      return null
    }

    const step = direction === 'next' ? 1 : -1
    for (let offset = 1; offset < ordered.length; offset += 1) {
      const rawIndex = currentIndex + step * offset
      if (!allowLoop && (rawIndex < 0 || rawIndex >= ordered.length)) {
        return null
      }
      const normalizedIndex = ((rawIndex % ordered.length) + ordered.length) % ordered.length
      const candidate = ordered[normalizedIndex]
      if (candidate && !candidate.disabled) {
        return candidate
      }
    }
    return null
  }

  function selectBySwipe(target: RegisteredTabEntry): void {
    if (useManagedValue) {
      setManagedValue(target.value)
    } else {
      target.element.click()
    }
  }

  function resize(): void {
    const listEl = listRef.current
    if (!listEl) {
      return
    }
    const activeTab =
      listEl.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]') ??
      listEl.querySelector<HTMLElement>('[role="tab"][data-active]')
    if (!activeTab) {
      return
    }

    const indicatorEl =
      indicatorRef.current ?? listEl.querySelector<HTMLElement>('[data-indicator-variant]')
    if (indicatorEl) {
      const left = activeTab.offsetLeft
      const top = activeTab.offsetTop
      const width = activeTab.offsetWidth
      const height = activeTab.offsetHeight
      const right = Math.max(0, listEl.scrollWidth - left - width)
      const bottom = Math.max(0, listEl.scrollHeight - top - height)

      indicatorEl.style.setProperty('--active-tab-left', `${left}px`)
      indicatorEl.style.setProperty('--active-tab-right', `${right}px`)
      indicatorEl.style.setProperty('--active-tab-top', `${top}px`)
      indicatorEl.style.setProperty('--active-tab-bottom', `${bottom}px`)
      indicatorEl.style.setProperty('--active-tab-width', `${width}px`)
      indicatorEl.style.setProperty('--active-tab-height', `${height}px`)
      if (width > 0 && height > 0) {
        indicatorEl.removeAttribute('hidden')
      }
    }

    if (typeof listEl.scrollTo === 'function') {
      if (orientation === 'horizontal' && listEl.scrollWidth > listEl.clientWidth) {
        const left = activeTab.offsetLeft + activeTab.offsetWidth / 2 - listEl.clientWidth / 2
        listEl.scrollTo({ left, behavior: 'smooth' })
      } else if (orientation === 'vertical' && listEl.scrollHeight > listEl.clientHeight) {
        const top = activeTab.offsetTop + activeTab.offsetHeight / 2 - listEl.clientHeight / 2
        listEl.scrollTo({ top, behavior: 'smooth' })
      }
    }
  }

  function resizeSticky(): void {
    if (sticky && typeof window !== 'undefined') {
      window.dispatchEvent(new Event('resize'))
    }
  }

  useImperativeHandle(actionsRef, () => ({
    resize,
    resizeSticky,
  }))

  const resolvedItemDirection = itemDirection ?? (variant === 'primary' ? 'vertical' : 'horizontal')
  const styles = getTabsStyles({
    orientation,
    itemDirection,
    variant,
    color,
    indicatorPosition,
    fixedBottom,
    safeArea,
    scrollable,
  })
  const elevationClass = formatElevation(elevation, 4)

  const setRootRef = mergeRefs<HTMLDivElement>((node) => {
    rootRef.current = node
    return () => {
      rootRef.current = null
    }
  }, ref)

  const handleBaseValueChange = (nextValue: TabsValue): void => {
    if (useManagedValue) {
      setManagedValue(nextValue)
    } else {
      onValueChange?.(nextValue)
    }
  }

  const rootElement = (
    <BaseTabs.Root
      {...rest}
      ref={setRootRef}
      value={useManagedValue ? managedValue : undefined}
      defaultValue={useManagedValue ? undefined : defaultValue}
      onValueChange={handleBaseValueChange}
      orientation={orientation}
      data-tabs-root=""
      data-item-direction={resolvedItemDirection}
      data-indicator-position={indicatorPosition}
      data-indicator-variant={indicatorVariant}
      data-scrollable={scrollable}
      data-fixed-bottom={fixedBottom ? '' : undefined}
      data-safe-area={safeArea ? '' : undefined}
      className={cn(styles.root, elevationClass, className)}
    >
      {children}
    </BaseTabs.Root>
  )

  return (
    <TabsStyleContext
      value={{
        orientation,
        itemDirection,
        variant,
        color,
        indicatorPosition,
        indicatorVariant,
        scrollable,
        canSwipe,
        animated,
        loop,
        onTabClick,
        registerList: (element) => {
          listRef.current = element
        },
        registerIndicator: (element) => {
          indicatorRef.current = element
        },
        registerTab: (element, tabValue, disabled) => {
          const entry: RegisteredTabEntry = { element, value: tabValue, disabled }
          tabRegistryRef.current.set(element, entry)
          return () => {
            if (tabRegistryRef.current.get(element) === entry) {
              tabRegistryRef.current.delete(element)
            }
          }
        },
        getAdjacentTab,
        selectBySwipe,
      }}
    >
      {sticky ? (
        <Sticky cssMode={stickyCssMode} zIndex={stickyZIndex} offsetTop={offsetTop}>
          {rootElement}
        </Sticky>
      ) : (
        rootElement
      )}
    </TabsStyleContext>
  )
}

function TabsList({
  activateOnFocus = false,
  loopFocus = true,
  className,
  children,
  ref,
  ...rest
}: TabsListProps): ReactNode {
  const styleContext = useContext(TabsStyleContext)
  const styles = getTabsStyles(styleContext)

  const setListRef = mergeRefs<HTMLDivElement>((node) => {
    styleContext.registerList(node)
    return () => {
      styleContext.registerList(null)
    }
  }, ref)

  return (
    <BaseTabs.List
      {...rest}
      ref={setListRef}
      activateOnFocus={activateOnFocus}
      loopFocus={loopFocus}
      data-scrollable={styleContext.scrollable}
      className={cn(styles.list, className)}
    >
      {children}
    </BaseTabs.List>
  )
}

function TabsTab({
  value,
  disabled = false,
  icon,
  className,
  children,
  onClick,
  ref,
  ...rest
}: TabsTabProps): ReactNode {
  const styleContext = useContext(TabsStyleContext)
  const styles = getTabsStyles(styleContext)
  const rippleRef = useRipple({ disabled })
  const resolvedItemDirection =
    styleContext.itemDirection ?? (styleContext.variant === 'primary' ? 'vertical' : 'horizontal')

  const setTabRef = mergeRefs<HTMLButtonElement>((node) => {
    const cleanupRipple = rippleRef(node)
    const cleanupRegistry = node ? styleContext.registerTab(node, value, disabled) : undefined
    return () => {
      cleanupRipple()
      cleanupRegistry?.()
    }
  }, ref)

  return (
    <BaseTabs.Tab
      {...rest}
      ref={setTabRef}
      value={value}
      disabled={disabled}
      data-item-direction={resolvedItemDirection}
      className={cn(styles.tab, className)}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented && !disabled) {
          styleContext.onTabClick?.(value, event)
        }
      }}
    >
      {icon !== undefined && icon !== null && (
        <span className="inline-flex shrink-0 items-center justify-center" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </BaseTabs.Tab>
  )
}

function TabsIndicator({ short, className, ref, ...rest }: TabsIndicatorProps): ReactNode {
  const styleContext = useContext(TabsStyleContext)
  const isShort = short ?? styleContext.indicatorVariant === 'short'
  const styles = getTabsStyles({ ...styleContext, short: isShort })

  const setIndicatorRef = mergeRefs<HTMLSpanElement>((node) => {
    styleContext.registerIndicator(node)
    return () => {
      styleContext.registerIndicator(null)
    }
  }, ref)

  return (
    <BaseTabs.Indicator
      {...rest}
      ref={setIndicatorRef}
      data-short={isShort ? '' : undefined}
      data-indicator-position={styleContext.indicatorPosition}
      data-indicator-variant={isShort ? 'short' : 'full'}
      className={cn(styles.indicator, className)}
    >
      {isShort && <span className={styles.indicatorInner} aria-hidden="true" />}
    </BaseTabs.Indicator>
  )
}

function TabsPanel({
  value,
  keepMounted = false,
  canSwipe,
  animated,
  loop,
  className,
  style,
  children,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  ref,
  ...rest
}: TabsPanelProps): ReactNode {
  const styleContext = useContext(TabsStyleContext)
  const effectiveCanSwipe = canSwipe ?? styleContext.canSwipe
  const effectiveAnimated = animated ?? styleContext.animated
  const effectiveLoop = loop ?? styleContext.loop

  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const pointerIdRef = useRef<number | null>(null)
  const startXRef = useRef(0)
  const startYRef = useRef(0)
  const deltaXRef = useRef(0)
  const directionLockRef = useRef<'none' | 'horizontal' | 'vertical'>('none')

  const styles = getTabsStyles({ ...styleContext, animated: effectiveAnimated && !isDragging })

  function handlePointerDown(event: PointerEvent<HTMLDivElement>): void {
    onPointerDown?.(event)
    if (!effectiveCanSwipe || event.button > 0) {
      return
    }
    pointerIdRef.current = event.pointerId
    startXRef.current = event.clientX
    startYRef.current = event.clientY
    deltaXRef.current = 0
    directionLockRef.current = 'none'
    setIsDragging(true)
    setDragOffset(0)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>): void {
    onPointerMove?.(event)
    if (!isDragging || pointerIdRef.current !== event.pointerId) {
      return
    }
    const rawDeltaX = event.clientX - startXRef.current
    const rawDeltaY = event.clientY - startYRef.current

    if (directionLockRef.current === 'none') {
      if (Math.abs(rawDeltaY) > Math.abs(rawDeltaX) && Math.abs(rawDeltaY) > 6) {
        directionLockRef.current = 'vertical'
        pointerIdRef.current = null
        deltaXRef.current = 0
        setIsDragging(false)
        setDragOffset(0)
        return
      }
      if (Math.abs(rawDeltaX) > Math.abs(rawDeltaY) && Math.abs(rawDeltaX) > 6) {
        directionLockRef.current = 'horizontal'
      }
    }

    if (directionLockRef.current === 'vertical') {
      return
    }

    let nextDelta = rawDeltaX
    if (!effectiveLoop) {
      const hasNeighbor =
        nextDelta < 0
          ? styleContext.getAdjacentTab('next', value, false) !== null
          : styleContext.getAdjacentTab('prev', value, false) !== null
      if (!hasNeighbor) {
        nextDelta *= 0.35
      }
    }
    deltaXRef.current = nextDelta
    setDragOffset(nextDelta)
  }

  function resetDrag(): void {
    pointerIdRef.current = null
    deltaXRef.current = 0
    directionLockRef.current = 'none'
    setIsDragging(false)
    setDragOffset(0)
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>): void {
    if (!isDragging || pointerIdRef.current !== event.pointerId) {
      return
    }
    const deltaX = deltaXRef.current
    const width = event.currentTarget.clientWidth
    const threshold = width > 0 ? Math.min(80, Math.max(40, width * 0.2)) : 50
    const wasVertical = directionLockRef.current === 'vertical'

    resetDrag()

    if (wasVertical || Math.abs(deltaX) < threshold) {
      return
    }

    const target =
      deltaX < 0
        ? styleContext.getAdjacentTab('next', value, effectiveLoop)
        : styleContext.getAdjacentTab('prev', value, effectiveLoop)
    if (target) {
      styleContext.selectBySwipe(target)
    }
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>): void {
    onPointerUp?.(event)
    finishDrag(event)
  }

  function handlePointerCancel(event: PointerEvent<HTMLDivElement>): void {
    onPointerCancel?.(event)
    if (!isDragging || pointerIdRef.current !== event.pointerId) {
      return
    }
    resetDrag()
  }

  const mergedStyle: CSSProperties | undefined =
    effectiveCanSwipe || !effectiveAnimated || style !== undefined
      ? {
          ...style,
          ...(effectiveCanSwipe && dragOffset !== 0
            ? { transform: `translate3d(${dragOffset}px, 0, 0)` }
            : undefined),
          ...(!effectiveAnimated ? { transition: 'none' } : undefined),
        }
      : undefined

  return (
    <BaseTabs.Panel
      {...rest}
      ref={ref}
      value={value}
      keepMounted={keepMounted}
      style={mergedStyle}
      data-can-swipe={effectiveCanSwipe ? '' : undefined}
      data-animated={effectiveAnimated ? '' : undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className={cn(styles.panel, className)}
    >
      {children}
    </BaseTabs.Panel>
  )
}

export interface TabsComponent {
  Root: (props: TabsRootProps) => ReactNode
  List: (props: TabsListProps) => ReactNode
  Tab: (props: TabsTabProps) => ReactNode
  Indicator: (props: TabsIndicatorProps) => ReactNode
  Panel: (props: TabsPanelProps) => ReactNode
}

export const Tabs: TabsComponent = {
  Root: TabsRoot,
  List: TabsList,
  Tab: TabsTab,
  Indicator: TabsIndicator,
  Panel: TabsPanel,
}
