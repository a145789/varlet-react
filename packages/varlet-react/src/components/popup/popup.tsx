import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import type { DialogRootChangeEventDetails } from '@base-ui/react/dialog'
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { usePortalContainer } from '../../provider/varlet-context'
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

export interface PopupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'className' | 'style' | 'children'
> {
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
   * Whether to lock document body scrolling while the popup is open.
   * @default true
   */
  lockScroll?: boolean
  /**
   * Whether to apply the default MD3 popup surface background, elevation, and rounded corners.
   * @default true
   */
  defaultStyle?: boolean
  /**
   * Portal mount container element. Defaults to the nearest `<VarletProvider>` or `<StyleProvider>`
   * portal container (or `document.body` when rendered outside any provider).
   */
  container?: HTMLElement | null
  /**
   * Fired after enter/exit animations complete when open state changes.
   */
  onOpenChangeComplete?: (open: boolean) => void
  /**
   * Fired after the popup finishes opening.
   */
  onOpened?: () => void
  /**
   * Fired after the popup finishes closing.
   */
  onClosed?: () => void
  /**
   * Fired when the backdrop overlay is clicked.
   */
  onClickOverlay?: () => void
  /**
   * Fired when the Escape key is pressed while the popup is open.
   */
  onKeyEscape?: () => void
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
  lockScroll = true,
  defaultStyle = true,
  container,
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
  onOpenChangeComplete,
  onOpened,
  onClosed,
  onClickOverlay,
  onKeyEscape,
  ref,
  ...rest
}: PopupProps): ReactNode {
  const portalContainer = usePortalContainer()
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })

  const styles = getPopupStyles(position, safeArea, safeAreaTop, defaultStyle)
  const backdropStyle: CSSProperties | undefined =
    zIndex !== undefined || overlayStyle !== undefined
      ? {
          ...(zIndex !== undefined ? { zIndex } : undefined),
          ...overlayStyle,
        }
      : undefined
  const viewportStyle: CSSProperties | undefined = zIndex !== undefined ? { zIndex } : undefined
  const popupStyle: CSSProperties | undefined =
    zIndex !== undefined || style !== undefined
      ? {
          ...(zIndex !== undefined ? { zIndex } : undefined),
          ...style,
        }
      : undefined

  function handleOpenChangeComplete(nextOpen: boolean): void {
    onOpenChangeComplete?.(nextOpen)
    if (nextOpen) {
      onOpened?.()
    } else {
      onClosed?.()
    }
  }

  function handleRootOpenChange(
    nextOpen: boolean,
    eventDetails: DialogRootChangeEventDetails,
  ): void {
    if (nextOpen) {
      setOpen(true)
      return
    }

    if (eventDetails.reason === 'escape-key') {
      onKeyEscape?.()
      if (!closeOnEscape) {
        eventDetails.cancel()
        return
      }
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
      modal={lockScroll ? true : 'trap-focus'}
      disablePointerDismissal={!closeOnClickOverlay}
      onOpenChange={handleRootOpenChange}
      onOpenChangeComplete={handleOpenChangeComplete}
    >
      <BaseDialog.Portal container={container ?? portalContainer ?? undefined}>
        {overlay && (
          <BaseDialog.Backdrop
            className={cn(styles.backdrop, classNames?.backdrop)}
            style={backdropStyle}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                onClickOverlay?.()
              }
            }}
          />
        )}
        <BaseDialog.Viewport className={styles.viewport} style={viewportStyle}>
          <BaseDialog.Popup
            {...rest}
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
