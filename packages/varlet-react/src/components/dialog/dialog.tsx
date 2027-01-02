import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import type {
  DialogBackdropProps,
  DialogDescriptionProps,
  DialogPopupProps,
  DialogPortalProps,
  DialogRootChangeEventDetails,
  DialogTitleProps,
} from '@base-ui/react/dialog'
import { useRef } from 'react'
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useLocale, usePortalContainer } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { Button } from '../button/button'
import type { ButtonProps } from '../button/button'
import { getDialogStyles } from './dialog.styles'
import type { DialogMessageAlign } from './dialog.styles'

export type { DialogMessageAlign }
export type DialogAction = 'confirm' | 'cancel' | 'close'

/**
 * Interceptor called before the dialog closes.
 * - Return `false` (or a Promise resolving to `false`) to keep the dialog open.
 * - Return `true` / `undefined` (or a Promise resolving to `true` / `void`) to proceed.
 * - When accepting the 2nd parameter `(action, done)`, closing waits until `done()` is invoked.
 */
export type DialogBeforeClose = (
  action: DialogAction,
  done: () => void,
) => boolean | void | Promise<boolean | void>

export interface DialogClassNames {
  /**
   * Custom class name for the backdrop overlay.
   */
  backdrop?: string
  /**
   * Custom class name for the dialog viewport wrapper.
   */
  viewport?: string
  /**
   * Custom class name for the dialog popup surface.
   */
  popup?: string
  /**
   * Custom class name for the top-right close button.
   */
  closeButton?: string
  /**
   * Custom class name for the dialog title element.
   */
  title?: string
  /**
   * Custom class name for the dialog message/description element.
   */
  message?: string
  /**
   * Custom class name for the footer actions container.
   */
  actions?: string
}

export interface DialogProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title' | 'children' | 'className' | 'style' | 'onClose'
> {
  /**
   * Controlled open state of the dialog.
   */
  open?: boolean
  /**
   * Initial open state when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean
  /**
   * Callback fired when the dialog requests to open or close.
   */
  onOpenChange?: (open: boolean) => void
  /**
   * Dialog heading text or node.
   * Defaults to the active locale's `dialogTitle`. Pass `null` or `''` to omit.
   */
  title?: ReactNode
  /**
   * Dialog body message text or node.
   */
  message?: ReactNode
  /**
   * Horizontal text alignment of the dialog message body.
   * @default 'left'
   */
  messageAlign?: DialogMessageAlign
  /**
   * Optional custom content rendered below `message` inside the dialog popup.
   */
  children?: ReactNode
  /**
   * Whether to show the confirm button.
   * @default true
   */
  confirmButton?: boolean
  /**
   * Whether to show the cancel button.
   * @default true
   */
  cancelButton?: boolean
  /**
   * Custom text or node for the confirm button.
   * Defaults to the active locale's `dialogConfirmButtonText`.
   */
  confirmButtonText?: ReactNode
  /**
   * Custom text or node for the cancel button.
   * Defaults to the active locale's `dialogCancelButtonText`.
   */
  cancelButtonText?: ReactNode
  /**
   * Additional props forwarded to the confirm `<Button />`.
   */
  confirmButtonProps?: Omit<ButtonProps, 'children'>
  /**
   * Additional props forwarded to the cancel `<Button />`.
   */
  cancelButtonProps?: Omit<ButtonProps, 'children'>
  /**
   * Whether to render an inline SVG close button in the top-right corner.
   * @default false
   */
  showCloseButton?: boolean
  /**
   * Whether to render the backdrop overlay behind the dialog.
   * @default true
   */
  overlay?: boolean
  /**
   * Whether to lock document body scrolling while the dialog is open.
   * When `false` and `modal` is `true`, focus remains trapped without locking page scroll.
   * @default true
   */
  lockScroll?: boolean
  /**
   * Whether clicking the backdrop closes the dialog.
   * @default true
   */
  closeOnClickOverlay?: boolean
  /**
   * Whether pressing Escape closes the dialog.
   * @default true
   */
  closeOnEscape?: boolean
  /**
   * Whether the dialog traps focus and locks body scroll when open.
   * @default true
   */
  modal?: boolean | 'trap-focus'
  /**
   * Fired after enter/exit animations complete when open state changes.
   */
  onOpenChangeComplete?: (open: boolean) => void
  /**
   * Fired after the dialog finishes opening.
   */
  onOpened?: () => void
  /**
   * Fired after the dialog finishes closing.
   */
  onClosed?: () => void
  /**
   * Fired when the backdrop overlay is clicked.
   */
  onClickOverlay?: () => void
  /**
   * Fired when the Escape key is pressed while the dialog is open.
   */
  onKeyEscape?: () => void
  /**
   * Fired when the user clicks the confirm button.
   */
  onConfirm?: () => void
  /**
   * Fired when the user clicks the cancel button.
   */
  onCancel?: () => void
  /**
   * Fired when the dialog closes via close button, backdrop press, or Escape.
   */
  onClose?: () => void
  /**
   * Interceptor invoked before closing.
   * Supports both callback `(action, done) => void` and return-value `(action) => boolean | Promise<boolean | void>`.
   */
  onBeforeClose?: DialogBeforeClose
  /**
   * Slot-level class name overrides.
   */
  classNames?: DialogClassNames
  /**
   * Custom class name applied to the dialog popup surface.
   */
  className?: string
  /**
   * Width of the dialog popup surface. Numbers are converted to `px`.
   */
  width?: number | string
  /**
   * Inline styles applied to the dialog popup surface.
   */
  style?: CSSProperties
  /**
   * Inline styles applied to the dialog popup surface (merged after `style`).
   */
  dialogStyle?: CSSProperties
  /**
   * Inline styles applied to the backdrop overlay.
   */
  overlayStyle?: CSSProperties
}

function CloseIcon(): ReactNode {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function DialogBackdrop({ className, ...rest }: DialogBackdropProps): ReactNode {
  const styles = getDialogStyles()
  return (
    <BaseDialog.Backdrop
      {...rest}
      className={(state) =>
        cn(styles.backdrop, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

function DialogPopup({ className, ...rest }: DialogPopupProps): ReactNode {
  const styles = getDialogStyles()
  return (
    <BaseDialog.Popup
      {...rest}
      className={(state) =>
        cn(styles.popup, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

function DialogTitle({ className, ...rest }: DialogTitleProps): ReactNode {
  const styles = getDialogStyles()
  return (
    <BaseDialog.Title
      {...rest}
      className={(state) =>
        cn(styles.title, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

function DialogDescription({ className, ...rest }: DialogDescriptionProps): ReactNode {
  const styles = getDialogStyles()
  return (
    <BaseDialog.Description
      {...rest}
      className={(state) =>
        cn(styles.message, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

function DialogPortal({ container, ...rest }: DialogPortalProps): ReactNode {
  const portalContainer = usePortalContainer()
  return (
    <BaseDialog.Portal
      {...rest}
      container={container !== undefined ? container : (portalContainer ?? undefined)}
    />
  )
}

function DialogFlat({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  title,
  message,
  messageAlign = 'left',
  children,
  confirmButton = true,
  cancelButton = true,
  confirmButtonText,
  cancelButtonText,
  confirmButtonProps,
  cancelButtonProps,
  showCloseButton = false,
  overlay = true,
  lockScroll = true,
  closeOnClickOverlay = true,
  closeOnEscape = true,
  modal = true,
  onOpenChangeComplete,
  onOpened,
  onClosed,
  onClickOverlay,
  onKeyEscape,
  onConfirm,
  onCancel,
  onClose,
  onBeforeClose,
  classNames,
  className,
  width,
  style,
  dialogStyle,
  overlayStyle,
  ...rest
}: DialogProps): ReactNode {
  const locale = useLocale()
  const portalContainer = usePortalContainer()
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const closingApprovedRef = useRef(false)

  const styles = getDialogStyles({ messageAlign })
  const widthUnit = toSizeUnit(width)
  const popupStyle: CSSProperties | undefined =
    widthUnit !== undefined || style !== undefined || dialogStyle !== undefined
      ? {
          ...(widthUnit !== undefined ? { width: widthUnit } : undefined),
          ...style,
          ...dialogStyle,
        }
      : undefined
  const resolvedTitle = title === undefined ? locale.dialogTitle : title
  const resolvedConfirmText = confirmButtonText ?? locale.dialogConfirmButtonText
  const resolvedCancelText = cancelButtonText ?? locale.dialogCancelButtonText
  const hasTitle = resolvedTitle !== null && resolvedTitle !== false && resolvedTitle !== ''
  const hasMessage =
    message !== null && message !== undefined && message !== false && message !== ''
  const hasActions = confirmButton || cancelButton

  function finalizeClose(action: DialogAction): void {
    closingApprovedRef.current = true
    if (action === 'confirm') {
      onConfirm?.()
    } else if (action === 'cancel') {
      onCancel?.()
    } else {
      onClose?.()
    }
    setOpen(false)
    closingApprovedRef.current = false
  }

  function requestClose(action: DialogAction): void {
    if (!onBeforeClose) {
      finalizeClose(action)
      return
    }

    let doneCalled = false
    const done = (): void => {
      if (!doneCalled) {
        doneCalled = true
        finalizeClose(action)
      }
    }

    const usesCallback = onBeforeClose.length >= 2
    const result = onBeforeClose(action, done)

    if (result === false) {
      return
    }

    if (result instanceof Promise) {
      result.then((resolved) => {
        if (resolved === false) {
          return
        }
        if (!usesCallback || resolved === true) {
          done()
        }
      })
      return
    }

    if (!usesCallback) {
      done()
    }
  }

  const resolvedModal: boolean | 'trap-focus' = modal === true && !lockScroll ? 'trap-focus' : modal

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

    if (closingApprovedRef.current) {
      return
    }

    if (onBeforeClose) {
      eventDetails.cancel()
      requestClose('close')
      return
    }

    onClose?.()
    setOpen(false)
  }

  return (
    <BaseDialog.Root
      open={open}
      modal={resolvedModal}
      disablePointerDismissal={!closeOnClickOverlay}
      onOpenChange={handleRootOpenChange}
      onOpenChangeComplete={handleOpenChangeComplete}
    >
      <BaseDialog.Portal container={portalContainer ?? undefined}>
        {overlay && (
          <BaseDialog.Backdrop
            className={cn(styles.backdrop, classNames?.backdrop)}
            style={overlayStyle}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                onClickOverlay?.()
              }
            }}
          />
        )}
        <BaseDialog.Viewport className={cn(styles.viewport, classNames?.viewport)}>
          <BaseDialog.Popup
            {...rest}
            className={cn(styles.popup, classNames?.popup, className)}
            style={popupStyle}
          >
            {showCloseButton && (
              <button
                type="button"
                aria-label="Close"
                className={cn(styles.closeButton, classNames?.closeButton)}
                onClick={() => requestClose('close')}
              >
                <CloseIcon />
              </button>
            )}

            {hasTitle && (
              <BaseDialog.Title
                className={cn(styles.title, showCloseButton && 'pr-12', classNames?.title)}
              >
                {resolvedTitle}
              </BaseDialog.Title>
            )}

            {hasMessage && (
              <BaseDialog.Description
                data-message-align={messageAlign}
                className={cn(styles.message, classNames?.message)}
              >
                {message}
              </BaseDialog.Description>
            )}

            {children}

            {hasActions && (
              <div className={cn(styles.actions, classNames?.actions)}>
                {cancelButton && (
                  <Button
                    variant="text"
                    color="primary"
                    {...cancelButtonProps}
                    className={cn(styles.cancelButton, cancelButtonProps?.className)}
                    onClick={(event) => {
                      cancelButtonProps?.onClick?.(event)
                      if (!event.defaultPrevented) {
                        requestClose('cancel')
                      }
                    }}
                  >
                    {resolvedCancelText}
                  </Button>
                )}
                {confirmButton && (
                  <Button
                    variant="text"
                    color="primary"
                    {...confirmButtonProps}
                    className={cn(styles.confirmButton, confirmButtonProps?.className)}
                    onClick={(event) => {
                      confirmButtonProps?.onClick?.(event)
                      if (!event.defaultPrevented) {
                        requestClose('confirm')
                      }
                    }}
                  >
                    {resolvedConfirmText}
                  </Button>
                )}
              </div>
            )}
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}

export interface DialogComponent {
  (props: DialogProps): ReactNode
  Root: typeof BaseDialog.Root
  Trigger: typeof BaseDialog.Trigger
  Portal: typeof DialogPortal
  Viewport: typeof BaseDialog.Viewport
  Backdrop: typeof DialogBackdrop
  Popup: typeof DialogPopup
  Title: typeof DialogTitle
  Description: typeof DialogDescription
  Close: typeof BaseDialog.Close
}

export const Dialog: DialogComponent = Object.assign(DialogFlat, {
  Root: BaseDialog.Root,
  Trigger: BaseDialog.Trigger,
  Portal: DialogPortal,
  Viewport: BaseDialog.Viewport,
  Backdrop: DialogBackdrop,
  Popup: DialogPopup,
  Title: DialogTitle,
  Description: DialogDescription,
  Close: BaseDialog.Close,
})
