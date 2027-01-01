import { Children } from 'react'
import type {
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  MouseEventHandler,
  ReactNode,
  Ref,
} from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { toSizeUnit } from '../../utils/style'
import { Drag } from '../drag'
import type { DragProps } from '../drag'
import { getFabStyles } from './fab.styles'
import type { FabColor, FabDirection, FabPosition, FabTrigger } from './fab.styles'

export type { FabColor, FabDirection, FabPosition, FabTrigger }

/**
 * Enables dragging on the FAB when `true`, or passes axis/attraction/boundary configuration to `<Drag />`.
 */
export type FabDrag = boolean | Pick<DragProps, 'direction' | 'attraction' | 'boundary'>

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

export interface FabProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'className' | 'color' | 'onClick'
> {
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
   * Controls FAB button visibility independently from the speed-dial `open` state.
   * @default true
   */
  visible?: boolean
  /**
   * Enables dragging on the FAB, optionally passing `direction`, `attraction`, and `boundary` options to `<Drag />`.
   * @default false
   */
  drag?: FabDrag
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
   * Custom CSS `top` offset overriding the vertical corner position.
   */
  top?: number | string
  /**
   * Custom CSS `bottom` offset overriding the vertical corner position.
   */
  bottom?: number | string
  /**
   * Custom CSS `left` offset overriding the horizontal corner position.
   */
  left?: number | string
  /**
   * Custom CSS `right` offset overriding the horizontal corner position.
   */
  right?: number | string
  /**
   * Custom CSS `z-index` applied to the FAB root container.
   */
  zIndex?: number | string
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
 * Material Design 3 Floating Action Button with optional expandable speed-dial actions and drag support.
 */
export function Fab({
  open,
  defaultOpen = false,
  onOpenChange,
  visible = true,
  drag = false,
  color = 'primary',
  position = 'right-bottom',
  direction = 'top',
  trigger = 'click',
  fixed = true,
  top,
  bottom,
  left,
  right,
  zIndex,
  disabled = false,
  inactiveIcon,
  activeIcon,
  elevation = true,
  safeArea = true,
  onClick,
  onMouseEnter,
  onMouseLeave,
  children,
  style,
  className,
  classNames,
  ref,
  ...rest
}: FabProps): ReactNode {
  const [isOpen, setIsOpen] = useControllableState<boolean>({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const rippleRef = useRipple({ disabled: disabled || !visible })
  const hasActions = Children.toArray(children).length > 0
  const customVertical = top !== undefined || bottom !== undefined
  const customHorizontal = left !== undefined || right !== undefined
  const styles = getFabStyles({
    color,
    position,
    direction,
    fixed,
    safeArea,
    visible,
    customVertical,
    customHorizontal,
  })
  const elevationClass = disabled ? undefined : formatElevation(elevation, 3)

  function handleTriggerClick(event: MouseEvent<HTMLButtonElement>): void {
    if (disabled || !visible) {
      event.preventDefault()
      return
    }
    onClick?.(event)
    if (!event.defaultPrevented && hasActions && trigger === 'click') {
      setIsOpen(!isOpen)
    }
  }

  function handleMouseEnter(event: MouseEvent<HTMLDivElement>): void {
    onMouseEnter?.(event)
    if (!disabled && visible && hasActions && trigger === 'hover') {
      setIsOpen(true)
    }
  }

  function handleMouseLeave(event: MouseEvent<HTMLDivElement>): void {
    onMouseLeave?.(event)
    if (!disabled && visible && hasActions && trigger === 'hover') {
      setIsOpen(false)
    }
  }

  const resolvedTop = toSizeUnit(top)
  const resolvedBottom = toSizeUnit(bottom)
  const resolvedLeft = toSizeUnit(left)
  const resolvedRight = toSizeUnit(right)

  const numericZIndex =
    typeof zIndex === 'number'
      ? zIndex
      : zIndex !== undefined && zIndex.trim() !== '' && Number.isFinite(Number(zIndex))
        ? Number(zIndex)
        : undefined

  const rootStyle: CSSProperties | undefined =
    resolvedTop !== undefined ||
    resolvedBottom !== undefined ||
    resolvedLeft !== undefined ||
    resolvedRight !== undefined ||
    zIndex !== undefined ||
    style !== undefined
      ? {
          ...style,
          ...(resolvedTop !== undefined ? { top: resolvedTop } : undefined),
          ...(resolvedBottom !== undefined ? { bottom: resolvedBottom } : undefined),
          ...(resolvedLeft !== undefined ? { left: resolvedLeft } : undefined),
          ...(resolvedRight !== undefined ? { right: resolvedRight } : undefined),
          ...(zIndex !== undefined ? { zIndex } : undefined),
        }
      : undefined

  const showActiveIcon = hasActions && isOpen

  const content = (
    <>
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
            'transition-[opacity,scale,rotate,transform] duration-250 ease-standard',
            'starting:opacity-0 starting:scale-[0.4] starting:rotate-45',
            showActiveIcon
              ? 'text-[22px]' // vue: --fab-trigger-active-icon-size@font-size
              : 'text-[26px]', // vue: --fab-trigger-inactive-icon-size@font-size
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
    </>
  )

  if (drag) {
    const dragOptions = typeof drag === 'object' ? drag : {}
    return (
      <Drag
        {...rest}
        direction={dragOptions.direction}
        attraction={dragOptions.attraction}
        boundary={dragOptions.boundary}
        disabled={disabled}
        fixed={fixed}
        zIndex={numericZIndex}
        style={rootStyle}
        data-open={isOpen ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        data-hidden={!visible ? '' : undefined}
        data-draggable=""
        aria-hidden={!visible ? true : undefined}
        inert={!visible ? true : undefined}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={cn(styles.root, classNames?.root, className)}
      >
        <div ref={ref} className="relative inline-flex items-center justify-center">
          {content}
        </div>
      </Drag>
    )
  }

  return (
    <div
      {...rest}
      ref={ref}
      style={rootStyle}
      data-open={isOpen ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-hidden={!visible ? '' : undefined}
      aria-hidden={!visible ? true : undefined}
      inert={!visible ? true : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(styles.root, classNames?.root, className)}
    >
      {content}
    </div>
  )
}
