import { useEffect } from 'react'
import type { CSSProperties, HTMLAttributes, MouseEvent, ReactNode, Ref } from 'react'
import { createPortal } from 'react-dom'
import { useControllableState } from '../../hooks/use-controllable-state'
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

export function Overlay({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  zIndex = 1000,
  lockScroll = true,
  closeOnClick = true,
  children,
  className,
  style,
  onClick,
  ref,
  ...rest
}: OverlayProps): ReactNode {
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })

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

  if (!open || typeof document === 'undefined') {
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

  return createPortal(
    <div
      {...rest}
      ref={ref}
      data-open=""
      style={mergedStyle}
      onClick={handleOverlayClick}
      className={cn(styles.root, className)}
    >
      {hasChildren && (
        <div className={styles.content} onClick={handleContentClick}>
          {children}
        </div>
      )}
    </div>,
    document.body,
  )
}
