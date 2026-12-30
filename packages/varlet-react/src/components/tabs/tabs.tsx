import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { createContext, useContext } from 'react'
import type { ReactNode, Ref } from 'react'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { getTabsStyles } from './tabs.styles'
import type {
  TabsColor,
  TabsIndicatorPosition,
  TabsIndicatorVariant,
  TabsOrientation,
  TabsVariant,
} from './tabs.styles'

export type { TabsColor, TabsIndicatorPosition, TabsIndicatorVariant, TabsOrientation, TabsVariant }
export type TabsValue = string | number

interface TabsStyleContextValue {
  orientation: TabsOrientation
  variant: TabsVariant
  color: TabsColor
  indicatorPosition: TabsIndicatorPosition
  indicatorVariant: TabsIndicatorVariant
}

const TabsStyleContext = createContext<TabsStyleContextValue>({
  orientation: 'horizontal',
  variant: 'primary',
  color: 'primary',
  indicatorPosition: 'normal',
  indicatorVariant: 'full',
})

export interface TabsRootProps {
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
   * Layout orientation of the tab list and indicator.
   * @default 'horizontal'
   */
  orientation?: TabsOrientation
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

export interface TabsListProps {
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

export interface TabsTabProps {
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
   * Optional icon element rendered before/above the label depending on variant.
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

export interface TabsIndicatorProps {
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

export interface TabsPanelProps {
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
  value,
  defaultValue,
  onValueChange,
  orientation = 'horizontal',
  variant = 'primary',
  color = 'primary',
  indicatorPosition = 'normal',
  indicatorVariant = 'full',
  className,
  children,
  ref,
}: TabsRootProps): ReactNode {
  const styles = getTabsStyles({ orientation, variant, color, indicatorPosition })

  return (
    <TabsStyleContext value={{ orientation, variant, color, indicatorPosition, indicatorVariant }}>
      <BaseTabs.Root
        ref={ref}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange ? (nextValue) => onValueChange(nextValue) : undefined}
        orientation={orientation}
        data-indicator-position={indicatorPosition}
        data-indicator-variant={indicatorVariant}
        className={cn(styles.root, className)}
      >
        {children}
      </BaseTabs.Root>
    </TabsStyleContext>
  )
}

function TabsList({
  activateOnFocus = false,
  loopFocus = true,
  className,
  children,
  ref,
}: TabsListProps): ReactNode {
  const styleContext = useContext(TabsStyleContext)
  const styles = getTabsStyles(styleContext)

  return (
    <BaseTabs.List
      ref={ref}
      activateOnFocus={activateOnFocus}
      loopFocus={loopFocus}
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
  ref,
}: TabsTabProps): ReactNode {
  const styleContext = useContext(TabsStyleContext)
  const styles = getTabsStyles(styleContext)
  const rippleRef = useRipple({ disabled })

  function setTabRef(node: HTMLElement | null): () => void {
    const cleanupRipple = rippleRef(node)
    const buttonNode = node as HTMLButtonElement | null
    let cleanupUserRef: (() => void) | void

    if (typeof ref === 'function') {
      cleanupUserRef = ref(buttonNode)
    } else if (ref != null) {
      ref.current = buttonNode
    }

    return () => {
      cleanupRipple()
      if (typeof cleanupUserRef === 'function') {
        cleanupUserRef()
      } else if (ref != null && typeof ref !== 'function') {
        ref.current = null
      }
    }
  }

  return (
    <BaseTabs.Tab
      ref={setTabRef}
      value={value}
      disabled={disabled}
      className={cn(styles.tab, className)}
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

function TabsIndicator({ short, className, ref }: TabsIndicatorProps): ReactNode {
  const styleContext = useContext(TabsStyleContext)
  const isShort = short ?? styleContext.indicatorVariant === 'short'
  const styles = getTabsStyles({ ...styleContext, short: isShort })

  return (
    <BaseTabs.Indicator
      ref={ref}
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
  className,
  children,
  ref,
}: TabsPanelProps): ReactNode {
  const styleContext = useContext(TabsStyleContext)
  const styles = getTabsStyles(styleContext)

  return (
    <BaseTabs.Panel
      ref={ref}
      value={value}
      keepMounted={keepMounted}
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
