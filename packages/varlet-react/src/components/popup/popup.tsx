import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import type { DialogRootChangeEventDetails } from '@base-ui/react/dialog'
import type { CSSProperties, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { cn } from '../../utils/cn'
import { getPopupStyles } from './popup.styles'
import type { PopupPosition } from './popup.styles'

export type { PopupPosition }

export interface PopupClassNames {
  /**
   * Custom class name for the backdrop overlay.
   */
  backdrop?: string
  /**
   * Custom class name for the popup surface element.
   */
  popup?: string
}

export interface PopupProps {
  /**
   * Controlled open state of the popup.
   */
  open?: boolean
  /**
   * Initial open state when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean
  /**
   * Callback fired when the popup requests to open or close.
   */
  onOpenChange?: (open: boolean) => void
  /**
   * Placement position and entrance direction of the popup.
   * @default 'center'
   */
  position?: PopupPosition
  /**
   * Whether to render the dimmed backdrop overlay behind the popup.
   * @default true
   */
  overlay?: boolean
  /**
   * Whether clicking outside the popup (on the overlay) closes it.
   * @default true
   */
  closeOnClickOverlay?: boolean
  /**
   * Whether pressing Escape closes the popup.
   * @default true
   */
  closeOnEscape?: boolean
  /**
   * Whether to apply safe-area inset padding matching `position`.
   * @default false
   */
  safeArea?: boolean
  /**
   * Whether to apply top safe-area inset padding (`env(safe-area-inset-top)`).
   * @default false
   */
  safeAreaTop?: boolean
  /**
   * Custom `z-index` applied to the popup surface.
   */
  zIndex?: number
  /**
   * Inline styles applied to the popup surface.
   */
  style?: CSSProperties
  /**
   * Inline styles applied to the backdrop overlay.
   */
  overlayStyle?: CSSProperties
  /**
   * Custom class name merged onto the popup surface.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: PopupClassNames
  /**
   * Content rendered inside the popup surface.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the popup surface element.
   */
  ref?: Ref<HTMLDivElement>
}

export function Popup({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  position = 'center',
  overlay = true,
  closeOnClickOverlay = true,
  closeOnEscape = true,
  safeArea = false,
  safeAreaTop = false,
  zIndex,
  style,
  overlayStyle,
  className,
  classNames,
  children,
  ref,
}: PopupProps): ReactNode {
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })

  const styles = getPopupStyles(position, safeArea, safeAreaTop)
  const popupStyle: CSSProperties | undefined =
    zIndex !== undefined || style !== undefined
      ? {
          ...(zIndex !== undefined ? { zIndex } : undefined),
          ...style,
        }
      : undefined

  function handleRootOpenChange(
    nextOpen: boolean,
    eventDetails: DialogRootChangeEventDetails,
  ): void {
    if (nextOpen) {
      setOpen(true)
      return
    }

    if (eventDetails.reason === 'escape-key' && !closeOnEscape) {
      eventDetails.cancel()
      return
    }

    if (eventDetails.reason === 'outside-press' && !closeOnClickOverlay) {
      eventDetails.cancel()
      return
    }

    setOpen(false)
  }

  return (
    <BaseDialog.Root
      open={open}
      disablePointerDismissal={!closeOnClickOverlay}
      onOpenChange={handleRootOpenChange}
    >
      <BaseDialog.Portal>
        {overlay && (
          <BaseDialog.Backdrop
            className={cn(styles.backdrop, classNames?.backdrop)}
            style={overlayStyle}
          />
        )}
        <BaseDialog.Viewport className={styles.viewport}>
          <BaseDialog.Popup
            ref={ref}
            data-position={position}
            style={popupStyle}
            className={cn(styles.popup, classNames?.popup, className)}
          >
            {children}
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}
