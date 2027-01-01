import { createContext, useContext, useRef } from 'react'
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { Badge } from '../badge'
import {
  getBottomNavigationItemStyles,
  getBottomNavigationRootStyles,
} from './bottom-navigation.styles'

export type BottomNavigationValue = string | number

interface BottomNavigationContextValue {
  value: BottomNavigationValue | undefined
  variant: boolean
  animated: boolean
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
   * Guard callback invoked before switching active items.
   * Return `false` (or a Promise resolving to `false`) to cancel the change.
   */
  beforeChange?: (nextValue: BottomNavigationValue) => boolean | void | Promise<boolean | void>
  /**
   * Enables the MD3 active indicator pill variant (`66px` height with pill highlight behind the active icon).
   * @default false
   */
  variant?: boolean
  /**
   * Enables transition animations when switching active items.
   * @default true
   */
  animated?: boolean
  /**
   * Fixes the navigation bar to the bottom of the viewport.
   * @default false
   */
  fixed?: boolean
  /**
   * Renders a spacer element matching the navigation bar height when `fixed` is `true`.
   * @default false
   */
  placeholder?: boolean
  /**
   * Renders a top hairline border using the MD3 `outline-variant` token.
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
    return icon !== undefined && icon !== null ? (
      <Badge dot position="left-top">
        {icon}
      </Badge>
    ) : (
      <Badge dot position="left-top" />
    )
  }

  if (typeof badge === 'number' || typeof badge === 'string') {
    return icon !== undefined && icon !== null ? (
      <Badge value={badge} position="left-top">
        {icon}
      </Badge>
    ) : (
      <Badge value={badge} position="left-top" />
    )
  }

  return (
    <span className="relative inline-flex items-center justify-center">
      {icon}
      <span className="absolute -top-1 -left-2 z-10">{badge}</span>
    </span>
  )
}

function BottomNavigationRoot({
  value: valueProp,
  defaultValue,
  onValueChange,
  beforeChange,
  variant = false,
  animated = true,
  fixed = false,
  placeholder = false,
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
  const navRef = useRef<HTMLElement | null>(null)
  const placeholderRef = useRef<HTMLDivElement | null>(null)

  const [value, setValue] = useControllableState<BottomNavigationValue | undefined>({
    value: valueProp,
    defaultValue,
    onChange: (next) => {
      if (next !== undefined) {
        onValueChange?.(next)
      }
    },
  })

  const styles = getBottomNavigationRootStyles({ fixed, border, safeArea, variant })
  const elevationClass = formatElevation(elevation, 3)
  const mergedStyle = zIndex !== undefined ? { ...style, zIndex } : style
  const showPlaceholder = fixed && placeholder

  function syncPlaceholderHeight(): void {
    const navEl = navRef.current
    const placeholderEl = placeholderRef.current
    if (!navEl || !placeholderEl) {
      return
    }
    const measuredHeight = navEl.getBoundingClientRect().height || navEl.offsetHeight
    if (measuredHeight > 0) {
      placeholderEl.style.height = `${measuredHeight}px`
    }
  }

  function setNavRef(node: HTMLElement | null): () => void {
    navRef.current = node
    let cleanupUserRef: (() => void) | void

    if (typeof ref === 'function') {
      cleanupUserRef = ref(node)
    } else if (ref != null) {
      ref.current = node
    }

    let resizeObserver: ResizeObserver | null = null
    if (node && showPlaceholder) {
      syncPlaceholderHeight()
      window.addEventListener('resize', syncPlaceholderHeight)
      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(syncPlaceholderHeight)
        resizeObserver.observe(node)
      }
    }

    return () => {
      if (showPlaceholder) {
        window.removeEventListener('resize', syncPlaceholderHeight)
      }
      resizeObserver?.disconnect()
      navRef.current = null
      if (typeof cleanupUserRef === 'function') {
        cleanupUserRef()
      } else if (ref != null && typeof ref !== 'function') {
        ref.current = null
      }
    }
  }

  const handleSelect = (nextValue: BottomNavigationValue): void => {
    if (value === nextValue) {
      return
    }

    if (beforeChange) {
      const result = beforeChange(nextValue)
      if (result === false) {
        return
      }
      if (result instanceof Promise) {
        void result.then((resolved) => {
          if (resolved !== false) {
            setValue(nextValue)
          }
        })
        return
      }
    }

    setValue(nextValue)
  }

  const navNode = (
    <BottomNavigationContext value={{ value, variant, animated, onSelect: handleSelect }}>
      <nav
        {...rest}
        ref={setNavRef}
        style={mergedStyle}
        data-fixed={fixed ? '' : undefined}
        data-border={border ? '' : undefined}
        data-variant={variant ? '' : undefined}
        data-animated={animated ? '' : undefined}
        className={cn(styles.root, elevationClass, className)}
      >
        {fab !== undefined && fab !== null && <div className={styles.fab}>{fab}</div>}
        {children}
      </nav>
    </BottomNavigationContext>
  )

  if (!showPlaceholder) {
    return navNode
  }

  return (
    <>
      {navNode}
      <div
        ref={placeholderRef}
        aria-hidden="true"
        data-placeholder=""
        style={{ height: variant ? '66px' : '50px' }}
        className={styles.placeholder}
      />
    </>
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
  const isVariant = context?.variant ?? false
  const isAnimated = context?.animated ?? true
  const styles = getBottomNavigationItemStyles({
    active: isActive,
    variant: isVariant,
    animated: isAnimated,
  })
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
      data-variant={isVariant ? '' : undefined}
      data-animated={isAnimated ? '' : undefined}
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
