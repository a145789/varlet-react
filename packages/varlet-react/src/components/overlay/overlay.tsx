import { useEffect, useState } from 'react'
import type {
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  ReactNode,
  Ref,
  TransitionEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { useControllableState } from '../../hooks/use-controllable-state'
import { usePortalContainer } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { getOverlayStyles } from './overlay.styles'

export interface OverlayProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'className' | 'style' | 'children'
> {
  /**
   * Controlled visibility state of the overlay.
   */
  open?: boolean
  /**
   * Initial visibility state when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean
  /**
   * Callback invoked when the overlay requests to open or close.
   */
  onOpenChange?: (open: boolean) => void
  /**
   * CSS `z-index` applied to the overlay backdrop.
   * @default 1000
   */
  zIndex?: number
  /**
   * Locks `document.body` scrolling while the overlay is open.
   * @default true
   */
  lockScroll?: boolean
  /**
   * Calls `onOpenChange(false)` (and closes uncontrolled state) when clicking the backdrop.
   * @default true
   */
  closeOnClick?: boolean
  /**
   * Whether pressing the Escape key closes the overlay.
   * @default true
   */
  closeOnKeyEscape?: boolean
  /**
   * Callback invoked when the Escape key is pressed while the overlay is open.
   */
  onKeyEscape?: () => void
  /**
   * Content rendered inside the overlay. Clicks on content stop propagation to the backdrop.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the overlay backdrop element.
   */
  className?: string
  /**
   * Inline styles applied to the overlay backdrop element.
   */
  style?: CSSProperties
  /**
   * Native React 19 ref to the overlay backdrop element.
   */
  ref?: Ref<HTMLDivElement>
}

let activeScrollLocks = 0
let previousBodyOverflow = ''

const OVERLAY_EXIT_MS = 280

export function Overlay({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  zIndex = 1000,
  lockScroll = true,
  closeOnClick = true,
  closeOnKeyEscape = true,
  onKeyEscape,
  children,
  className,
  style,
  onClick,
  ref,
  ...rest
}: OverlayProps): ReactNode {
  const portalContainer = usePortalContainer()
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const [rendered, setRendered] = useState(open)
  const [prevOpen, setPrevOpen] = useState(open)

  if (open !== prevOpen) {
    setPrevOpen(open)
    if (open) {
      setRendered(true)
    }
  }

  useEffect(() => {
    if (!open || !lockScroll || typeof document === 'undefined') {
      return
    }

    if (activeScrollLocks === 0) {
      previousBodyOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    }
    activeScrollLocks += 1

    return () => {
      activeScrollLocks -= 1
      if (activeScrollLocks === 0) {
        document.body.style.overflow = previousBodyOverflow
      }
    }
  }, [open, lockScroll])

  useEffect(() => {
    if (!open || typeof window === 'undefined') {
      return
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') {
        return
      }
      onKeyEscape?.()
      if (closeOnKeyEscape) {
        event.preventDefault()
        setOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, closeOnKeyEscape, onKeyEscape, setOpen])

  useEffect(() => {
    if (open || !rendered || typeof window === 'undefined') {
      return
    }

    const timer = window.setTimeout(() => {
      setRendered(false)
    }, OVERLAY_EXIT_MS)

    return () => {
      window.clearTimeout(timer)
    }
  }, [open, rendered])

  if (!rendered || typeof document === 'undefined') {
    return null
  }

  const styles = getOverlayStyles()
  const hasChildren = children !== undefined && children !== null && children !== false
  const mergedStyle: CSSProperties = { zIndex, ...style }

  function handleOverlayClick(event: MouseEvent<HTMLDivElement>): void {
    onClick?.(event)
    if (!event.defaultPrevented && closeOnClick) {
      setOpen(false)
    }
  }

  function handleContentClick(event: MouseEvent<HTMLDivElement>): void {
    event.stopPropagation()
  }

  function handleTransitionEnd(event: TransitionEvent<HTMLDivElement>): void {
    if (!open && event.target === event.currentTarget) {
      setRendered(false)
    }
  }

  return createPortal(
    <div
      {...rest}
      ref={ref}
      aria-hidden={!open ? true : undefined}
      inert={!open ? true : undefined}
      data-open={open ? '' : undefined}
      data-ending-style={!open ? '' : undefined}
      style={mergedStyle}
      onClick={handleOverlayClick}
      onTransitionEnd={handleTransitionEnd}
      className={cn(styles.root, className)}
    >
      {hasChildren && (
        <div className={styles.content} onClick={handleContentClick}>
          {children}
        </div>
      )}
    </div>,
    portalContainer ?? document.body,
  )
}
