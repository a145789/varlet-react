import { createContext, useContext } from 'react'
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/style'
import { Badge } from '../badge'
import {
  getBottomNavigationItemStyles,
  getBottomNavigationRootStyles,
} from './bottom-navigation.styles'

export type BottomNavigationValue = string | number

interface BottomNavigationContextValue {
  value: BottomNavigationValue | undefined
  onSelect: (value: BottomNavigationValue) => void
}

const BottomNavigationContext = createContext<BottomNavigationContextValue | null>(null)

export interface BottomNavigationRootProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'className' | 'defaultValue' | 'onChange'
> {
  /**
   * Controlled value of the currently active navigation item.
   */
  value?: BottomNavigationValue
  /**
   * Initial active item value when uncontrolled.
   */
  defaultValue?: BottomNavigationValue
  /**
   * Callback fired when the active navigation item changes.
   */
  onValueChange?: (value: BottomNavigationValue) => void
  /**
   * Fixes the navigation bar to the bottom of the viewport.
   * @default false
   */
  fixed?: boolean
  /**
   * Renders a top hairline border using the MD3 `outline` token.
   * @default false
   */
  border?: boolean
  /**
   * Adds bottom safe-area inset padding (`env(safe-area-inset-bottom)`).
   * @default false
   */
  safeArea?: boolean
  /**
   * Elevation shadow level. `true` maps to level `3`.
   * @default false
   */
  elevation?: boolean | number
  /**
   * Custom `z-index` applied when provided.
   */
  zIndex?: number
  /**
   * Optional floating action button rendered centered along the top edge.
   */
  fab?: ReactNode
  /**
   * Navigation item children (`<BottomNavigation.Item>`).
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root `<nav>` element.
   */
  className?: string
  /**
   * Native React 19 ref to the rendered `<nav>` element.
   */
  ref?: Ref<HTMLElement>
}

export interface BottomNavigationItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'className' | 'children' | 'disabled'
> {
  /**
   * Unique value identifying this navigation item.
   */
  value: BottomNavigationValue
  /**
   * Item label displayed below the icon container.
   * Falls back to `children` when omitted.
   */
  label?: ReactNode
  /**
   * Icon element rendered inside the active pill indicator container.
   */
  icon?: ReactNode
  /**
   * Optional badge indicator rendered on the icon.
   * Pass `true` for a dot, a number/string for a `<Badge>`, or any custom `ReactNode`.
   */
  badge?: ReactNode | boolean | number
  /**
   * Disables user interaction with this item.
   * @default false
   */
  disabled?: boolean
  /**
   * Alternative label content rendered below the icon when `label` is omitted.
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
): ReactNode {
  if (badge === undefined || badge === false || badge === null) {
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

function BottomNavigationRoot({
  value: valueProp,
  defaultValue,
  onValueChange,
  fixed = false,
  border = false,
  safeArea = false,
  elevation = false,
  zIndex,
  fab,
  children,
  className,
  style,
  ref,
  ...rest
}: BottomNavigationRootProps): ReactNode {
  const [value, setValue] = useControllableState<BottomNavigationValue | undefined>({
    value: valueProp,
    defaultValue,
    onChange: (next) => {
      if (next !== undefined) {
        onValueChange?.(next)
      }
    },
  })

  const styles = getBottomNavigationRootStyles({ fixed, border, safeArea })
  const elevationClass = formatElevation(elevation, 3)
  const mergedStyle = zIndex !== undefined ? { ...style, zIndex } : style

  const handleSelect = (nextValue: BottomNavigationValue): void => {
    setValue(nextValue)
  }

  return (
    <BottomNavigationContext value={{ value, onSelect: handleSelect }}>
      <nav
        {...rest}
        ref={ref}
        style={mergedStyle}
        data-fixed={fixed ? '' : undefined}
        data-border={border ? '' : undefined}
        className={cn(styles.root, elevationClass, className)}
      >
        {fab !== undefined && fab !== null && <div className={styles.fab}>{fab}</div>}
        {children}
      </nav>
    </BottomNavigationContext>
  )
}

function BottomNavigationItem({
  value,
  label,
  icon,
  badge,
  disabled = false,
  children,
  className,
  onClick,
  ref,
  ...rest
}: BottomNavigationItemProps): ReactNode {
  const context = useContext(BottomNavigationContext)
  const isActive = context !== null && context.value === value
  const styles = getBottomNavigationItemStyles(isActive)
  const rippleRef = useRipple({ disabled })

  const labelContent = label ?? children
  const hasIconArea =
    (icon !== undefined && icon !== null) ||
    (badge !== undefined && badge !== false && badge !== null)
  const hasLabel = labelContent !== undefined && labelContent !== null && labelContent !== false

  function setItemRef(node: HTMLButtonElement | null): () => void {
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
          {renderIconWithBadge(icon, badge)}
        </span>
      )}
      {hasLabel && <span className={styles.label}>{labelContent}</span>}
    </button>
  )
}

export interface BottomNavigationComponent {
  Root: (props: BottomNavigationRootProps) => ReactNode
  Item: (props: BottomNavigationItemProps) => ReactNode
}

export const BottomNavigation: BottomNavigationComponent = {
  Root: BottomNavigationRoot,
  Item: BottomNavigationItem,
}
