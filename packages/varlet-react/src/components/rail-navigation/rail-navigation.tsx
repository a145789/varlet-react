import { createContext, useContext } from 'react'
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { Badge } from '../badge'
import { getRailNavigationItemStyles, getRailNavigationRootStyles } from './rail-navigation.styles'

export type RailNavigationValue = string | number

interface RailNavigationContextValue {
  value: RailNavigationValue | undefined
  expanded: boolean
  showLabel: boolean
  ripple: boolean
  onSelect: (value: RailNavigationValue) => void
}

const RailNavigationContext = createContext<RailNavigationContextValue | null>(null)

export interface RailNavigationProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'className' | 'defaultValue' | 'onChange'
> {
  /**
   * Controlled value of the currently active navigation item.
   */
  value?: RailNavigationValue
  /**
   * Initial active item value when uncontrolled.
   */
  defaultValue?: RailNavigationValue
  /**
   * Callback fired when the active navigation item changes.
   */
  onValueChange?: (value: RailNavigationValue) => void
  /**
   * Toggles the rail between compact vertical mode (`false`) and expanded horizontal mode (`true`).
   * @default false
   */
  expanded?: boolean
  /**
   * Displays text labels beneath or beside icons.
   * @default true
   */
  showLabel?: boolean
  /**
   * Enables ripple feedback on navigation items.
   * @default false
   */
  ripple?: boolean
  /**
   * Renders a right hairline border using the MD3 `outline` token.
   * @default false
   */
  border?: boolean
  /**
   * Adds safe-area inset padding for edge-to-edge viewports.
   * @default false
   */
  safeArea?: boolean
  /**
   * Optional slot rendered at the top of the rail (e.g., menu toggle or FAB).
   */
  start?: ReactNode
  /**
   * Optional slot rendered at the bottom of the rail (e.g., settings or profile).
   */
  end?: ReactNode
  /**
   * `RailNavigationItem` children.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root `<aside>` element.
   */
  className?: string
  /**
   * Native React 19 ref to the rendered `<aside>` element.
   */
  ref?: Ref<HTMLElement>
}

export interface RailNavigationItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'className' | 'children' | 'disabled'
> {
  /**
   * Unique value identifying this navigation item.
   */
  value: RailNavigationValue
  /**
   * Item label text or node. Falls back to `children` when omitted.
   */
  label?: ReactNode
  /**
   * Icon element rendered when inactive (and as fallback when active).
   */
  icon?: ReactNode
  /**
   * Optional icon element rendered when this item is active.
   */
  activeIcon?: ReactNode
  /**
   * Optional badge indicator. Pass `true` for a dot, a number/string for a `<Badge>`, or a custom node.
   */
  badge?: ReactNode | boolean | number
  /**
   * Disables user interaction with this item.
   * @default false
   */
  disabled?: boolean
  /**
   * Alternative label content when `label` is omitted.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the item `<button>` element.
   */
  className?: string
  /**
   * Native React 19 ref to the rendered `<button>` element.
   */
  ref?: Ref<HTMLButtonElement>
}

function renderIconWithBadge(
  icon: ReactNode,
  badge: ReactNode | boolean | number | undefined,
  expanded: boolean,
): ReactNode {
  if (badge === undefined || badge === false || badge === null) {
    return icon
  }

  if (expanded) {
    return icon
  }

  if (badge === true) {
    return icon !== undefined && icon !== null ? <Badge dot>{icon}</Badge> : <Badge dot />
  }

  if (typeof badge === 'number' || typeof badge === 'string') {
    return icon !== undefined && icon !== null ? (
      <Badge value={badge}>{icon}</Badge>
    ) : (
      <Badge value={badge} />
    )
  }

  return (
    <span className="relative inline-flex items-center justify-center">
      {icon}
      <span className="absolute -top-1 -right-2 z-10">{badge}</span>
    </span>
  )
}

function renderTrailingBadge(badge: ReactNode | boolean | number | undefined): ReactNode {
  if (badge === undefined || badge === false || badge === null) {
    return null
  }
  if (badge === true) {
    return <span data-dot="" className="h-2 w-2 rounded-full bg-danger shrink-0" />
  }
  if (typeof badge === 'number' || typeof badge === 'string') {
    return (
      <span className="inline-flex items-center justify-center rounded-full bg-danger px-1.5 min-w-[20px] h-5 text-[11px] font-medium text-on-danger shrink-0">
        {badge}
      </span>
    )
  }
  return <span className="shrink-0">{badge}</span>
}

/**
 * Material Design 3 vertical navigation rail supporting compact and expanded layouts.
 */
export function RailNavigation({
  value: valueProp,
  defaultValue,
  onValueChange,
  expanded = false,
  showLabel = true,
  ripple = false,
  border = false,
  safeArea = false,
  start,
  end,
  children,
  className,
  ref,
  ...rest
}: RailNavigationProps): ReactNode {
  const [value, setValue] = useControllableState<RailNavigationValue | undefined>({
    value: valueProp,
    defaultValue,
    onChange: (next) => {
      if (next !== undefined) {
        onValueChange?.(next)
      }
    },
  })

  const styles = getRailNavigationRootStyles({ expanded, border, safeArea })

  const handleSelect = (nextValue: RailNavigationValue): void => {
    setValue(nextValue)
  }

  return (
    <RailNavigationContext
      value={{
        value,
        expanded,
        showLabel,
        ripple,
        onSelect: handleSelect,
      }}
    >
      <aside
        {...rest}
        ref={ref}
        data-expanded={expanded ? '' : undefined}
        data-border={border ? '' : undefined}
        className={cn(styles.root, className)}
      >
        {start !== undefined && start !== null && <div className={styles.start}>{start}</div>}
        <nav className={styles.nav}>{children}</nav>
        {end !== undefined && end !== null && <div className={styles.end}>{end}</div>}
      </aside>
    </RailNavigationContext>
  )
}

/**
 * Interactive navigation destination rendered inside `<RailNavigation>`.
 */
export function RailNavigationItem({
  value,
  label,
  icon,
  activeIcon,
  badge,
  disabled = false,
  children,
  className,
  onClick,
  ref,
  ...rest
}: RailNavigationItemProps): ReactNode {
  const context = useContext(RailNavigationContext)
  const isActive = context !== null && context.value === value
  const expanded = context?.expanded ?? false
  const showLabel = context?.showLabel ?? true
  const rippleDisabled = disabled || context?.ripple === false
  const styles = getRailNavigationItemStyles({
    expanded,
    active: isActive,
    ripple: !rippleDisabled,
  })
  const rippleRef = useRipple({ disabled: rippleDisabled })

  const displayedIcon = isActive && activeIcon !== undefined ? activeIcon : icon
  const labelContent = label ?? children
  const hasIconArea =
    (displayedIcon !== undefined && displayedIcon !== null) ||
    (!expanded && badge !== undefined && badge !== false && badge !== null)
  const hasLabel =
    showLabel && labelContent !== undefined && labelContent !== null && labelContent !== false

  const setItemRef = (node: HTMLButtonElement | null): (() => void) => {
    const cleanupRipple = rippleRef(node)
    let cleanupUserRef: (() => void) | void

    if (typeof ref === 'function') {
      cleanupUserRef = ref(node)
    } else if (ref != null) {
      ref.current = node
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
    <button
      {...rest}
      ref={setItemRef}
      type="button"
      disabled={disabled}
      data-active={isActive ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      aria-current={isActive ? 'page' : undefined}
      className={cn(styles.item, className)}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented && !disabled) {
          context?.onSelect(value)
        }
      }}
    >
      {hasIconArea && (
        <span className={styles.iconContainer} data-active={isActive ? '' : undefined}>
          {!expanded && <span aria-hidden="true" className={styles.indicator} />}
          <span className="relative z-10 inline-flex items-center justify-center">
            {renderIconWithBadge(displayedIcon, badge, expanded)}
          </span>
        </span>
      )}
      {hasLabel && <span className={styles.label}>{labelContent}</span>}
      {expanded && renderTrailingBadge(badge)}
    </button>
  )
}
