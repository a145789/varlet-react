import { Children } from 'react'
import type { MouseEvent, MouseEventHandler, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/style'
import { getFabStyles } from './fab.styles'
import type { FabColor, FabDirection, FabPosition, FabTrigger } from './fab.styles'

export type { FabColor, FabDirection, FabPosition, FabTrigger }

export interface FabClassNames {
  /**
   * Custom class name applied to the root wrapper element.
   */
  root?: string
  /**
   * Custom class name applied to the primary trigger button.
   */
  trigger?: string
  /**
   * Custom class name applied to the expandable actions container.
   */
  actions?: string
}

export interface FabProps {
  /**
   * Controlled open state of the speed-dial action stack.
   */
  open?: boolean
  /**
   * Initial open state when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean
  /**
   * Callback fired when the speed-dial open state changes.
   */
  onOpenChange?: (open: boolean) => void
  /**
   * Semantic MD3 background/foreground color palette.
   * @default 'primary'
   */
  color?: FabColor
  /**
   * Corner position when `fixed` is enabled.
   * @default 'right-bottom'
   */
  position?: FabPosition
  /**
   * Expansion direction for the speed-dial action items.
   * @default 'top'
   */
  direction?: FabDirection
  /**
   * Interaction event that toggles the speed-dial action stack.
   * @default 'click'
   */
  trigger?: FabTrigger
  /**
   * Fixes the FAB to the viewport corner when enabled.
   * @default true
   */
  fixed?: boolean
  /**
   * Disables interactions and ripple feedback.
   * @default false
   */
  disabled?: boolean
  /**
   * Custom icon rendered when the speed-dial is closed (or standalone).
   */
  inactiveIcon?: ReactNode
  /**
   * Custom icon rendered when the speed-dial is open.
   */
  activeIcon?: ReactNode
  /**
   * Shadow elevation level (`true` maps to level `3`).
   * @default true
   */
  elevation?: boolean | number
  /**
   * Adds CSS `env(safe-area-inset-*)` offsets when `fixed` is enabled.
   * @default true
   */
  safeArea?: boolean
  /**
   * Click handler attached to the FAB trigger button.
   */
  onClick?: MouseEventHandler<HTMLButtonElement>
  /**
   * Optional speed-dial action elements. When omitted, renders as a standalone FAB.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root wrapper element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: FabClassNames
  /**
   * Native React 19 ref to the rendered root element.
   */
  ref?: Ref<HTMLDivElement>
}

function PlusIcon(): ReactNode {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  )
}

function CloseIcon(): ReactNode {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

/**
 * Material Design 3 Floating Action Button with optional expandable speed-dial actions.
 */
export function Fab({
  open,
  defaultOpen = false,
  onOpenChange,
  color = 'primary',
  position = 'right-bottom',
  direction = 'top',
  trigger = 'click',
  fixed = true,
  disabled = false,
  inactiveIcon,
  activeIcon,
  elevation = true,
  safeArea = true,
  onClick,
  children,
  className,
  classNames,
  ref,
}: FabProps): ReactNode {
  const [isOpen, setIsOpen] = useControllableState<boolean>({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const rippleRef = useRipple({ disabled })
  const hasActions = Children.toArray(children).length > 0
  const styles = getFabStyles({ color, position, direction, fixed, safeArea })
  const elevationClass = disabled ? undefined : formatElevation(elevation, 3)

  function handleTriggerClick(event: MouseEvent<HTMLButtonElement>): void {
    if (disabled) {
      event.preventDefault()
      return
    }
    onClick?.(event)
    if (!event.defaultPrevented && hasActions && trigger === 'click') {
      setIsOpen(!isOpen)
    }
  }

  function handleMouseEnter(): void {
    if (!disabled && hasActions && trigger === 'hover') {
      setIsOpen(true)
    }
  }

  function handleMouseLeave(): void {
    if (!disabled && hasActions && trigger === 'hover') {
      setIsOpen(false)
    }
  }

  const showActiveIcon = hasActions && isOpen

  return (
    <div
      ref={ref}
      data-open={isOpen ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(styles.root, classNames?.root, className)}
    >
      <button
        ref={rippleRef}
        type="button"
        disabled={disabled}
        aria-expanded={hasActions ? isOpen : undefined}
        data-open={isOpen ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        onClick={handleTriggerClick}
        className={cn(styles.trigger, elevationClass, classNames?.trigger)}
      >
        <span
          key={showActiveIcon ? 'active' : 'inactive'}
          className={cn(
            'inline-flex items-center justify-center leading-none',
            'transition-[opacity,scale,rotate,transform] duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
            'starting:opacity-0 starting:scale-[0.4] starting:rotate-45',
            showActiveIcon ? 'text-[22px]' : 'text-[26px]',
          )}
        >
          {showActiveIcon ? (activeIcon ?? <CloseIcon />) : (inactiveIcon ?? <PlusIcon />)}
        </span>
      </button>
      {hasActions && (
        <div
          data-open={isOpen ? '' : undefined}
          aria-hidden={!isOpen}
          inert={!isOpen ? true : undefined}
          className={cn(styles.actions, classNames?.actions)}
        >
          {children}
        </div>
      )}
    </div>
  )
}
