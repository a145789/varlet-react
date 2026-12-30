import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { useLocale } from '../../provider/varlet-provider'
import { cn } from '../../utils/cn'
import { Popup } from '../popup'
import { getActionSheetStyles } from './action-sheet.styles'

export interface ActionSheetAction {
  /**
   * Display label or node for the action item.
   */
  name: ReactNode
  /**
   * Optional stable React key and identifier for the action.
   */
  key?: string | number
  /**
   * Optional leading icon element rendered before `name`.
   */
  icon?: ReactNode
  /**
   * Optional custom CSS text color applied when not disabled.
   */
  color?: string
  /**
   * Disables user interaction with this action item.
   * @default false
   */
  disabled?: boolean
  /**
   * Custom class name merged onto this action item button.
   */
  className?: string
}

export interface ActionSheetClassNames {
  /**
   * Custom class name for the backdrop overlay.
   */
  backdrop?: string
  /**
   * Custom class name for the popup sheet surface.
   */
  popup?: string
  /**
   * Custom class name for the sheet title element.
   */
  title?: string
  /**
   * Custom class name for each action item button.
   */
  action?: string
  /**
   * Custom class name for the cancel button.
   */
  cancelButton?: string
}

export interface ActionSheetProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title' | 'className' | 'style' | 'children' | 'onSelect'
> {
  /**
   * Controlled open state of the action sheet.
   */
  open?: boolean
  /**
   * Initial open state when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean
  /**
   * Callback fired when the action sheet requests to open or close.
   */
  onOpenChange?: (open: boolean) => void
  /**
   * Sheet heading text or node.
   * Defaults to the active locale's `actionSheetTitle` when `undefined`. Pass `null` to hide.
   */
  title?: ReactNode
  /**
   * List of selectable action items.
   * @default []
   */
  actions?: readonly ActionSheetAction[]
  /**
   * Callback fired when an enabled action item is clicked.
   */
  onSelect?: (action: ActionSheetAction, index: number) => void
  /**
   * Whether to render the cancel button at the bottom of the sheet.
   * @default true
   */
  cancelButton?: boolean
  /**
   * Custom text or node for the cancel button.
   * Defaults to the active locale's `dialogCancelButtonText`.
   */
  cancelButtonText?: ReactNode
  /**
   * Whether selecting an action automatically closes the sheet.
   * @default true
   */
  closeOnClickAction?: boolean
  /**
   * Whether clicking the backdrop overlay closes the sheet.
   * @default true
   */
  closeOnClickOverlay?: boolean
  /**
   * Whether pressing Escape closes the sheet.
   * @default true
   */
  closeOnEscape?: boolean
  /**
   * Whether to render the backdrop overlay behind the action sheet.
   * @default true
   */
  overlay?: boolean
  /**
   * Inline styles applied to the backdrop overlay.
   */
  overlayStyle?: CSSProperties
  /**
   * Whether to lock document body scrolling while the action sheet is open.
   * @default true
   */
  lockScroll?: boolean
  /**
   * Fired after the action sheet finishes opening.
   */
  onOpened?: () => void
  /**
   * Fired after the action sheet finishes closing.
   */
  onClosed?: () => void
  /**
   * Fired when the backdrop overlay is clicked.
   */
  onClickOverlay?: () => void
  /**
   * Whether to apply bottom safe-area inset padding.
   * @default true
   */
  safeArea?: boolean
  /**
   * Custom class name applied to the popup sheet surface.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: ActionSheetClassNames
}

interface ActionSheetItemProps {
  action: ActionSheetAction
  className: string
  iconClassName: string
  nameClassName: string
  onClick: () => void
}

function ActionSheetItem({
  action,
  className,
  iconClassName,
  nameClassName,
  onClick,
}: ActionSheetItemProps): ReactNode {
  const rippleRef = useRipple({ disabled: action.disabled })

  return (
    <button
      ref={rippleRef}
      type="button"
      disabled={action.disabled}
      data-disabled={action.disabled ? '' : undefined}
      style={action.color && !action.disabled ? { color: action.color } : undefined}
      className={cn(className, action.className)}
      onClick={onClick}
    >
      {action.icon !== undefined && action.icon !== null && (
        <span className={iconClassName} aria-hidden="true">
          {action.icon}
        </span>
      )}
      <span className={nameClassName}>{action.name}</span>
    </button>
  )
}

interface ActionSheetCancelButtonProps {
  className: string
  onClick: () => void
  children: ReactNode
}

function ActionSheetCancelButton({
  className,
  onClick,
  children,
}: ActionSheetCancelButtonProps): ReactNode {
  const rippleRef = useRipple()

  return (
    <button ref={rippleRef} type="button" className={className} onClick={onClick}>
      {children}
    </button>
  )
}

export function ActionSheet({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  title,
  actions = [],
  onSelect,
  cancelButton = true,
  cancelButtonText,
  closeOnClickAction = true,
  closeOnClickOverlay = true,
  closeOnEscape = true,
  overlay = true,
  overlayStyle,
  lockScroll = true,
  onOpened,
  onClosed,
  onClickOverlay,
  safeArea = true,
  className,
  classNames,
  ...rest
}: ActionSheetProps): ReactNode {
  const locale = useLocale()
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })

  const styles = getActionSheetStyles()
  const resolvedTitle = title === undefined ? locale.actionSheetTitle : title
  const resolvedCancelText = cancelButtonText ?? locale.dialogCancelButtonText
  const hasTitle = resolvedTitle !== null && resolvedTitle !== false && resolvedTitle !== ''

  function handleSelect(action: ActionSheetAction, index: number): void {
    if (action.disabled) {
      return
    }
    onSelect?.(action, index)
    if (closeOnClickAction) {
      setOpen(false)
    }
  }

  return (
    <Popup
      {...rest}
      open={open}
      onOpenChange={setOpen}
      position="bottom"
      overlay={overlay}
      overlayStyle={overlayStyle}
      lockScroll={lockScroll}
      onOpened={onOpened}
      onClosed={onClosed}
      onClickOverlay={onClickOverlay}
      safeArea={safeArea}
      closeOnClickOverlay={closeOnClickOverlay}
      closeOnEscape={closeOnEscape}
      classNames={{
        backdrop: classNames?.backdrop,
        popup: cn(styles.popup, classNames?.popup, className),
      }}
    >
      <div className={styles.inner}>
        {hasTitle && <div className={cn(styles.title, classNames?.title)}>{resolvedTitle}</div>}

        <div className={styles.list}>
          {actions.map((action, index) => (
            <ActionSheetItem
              key={action.key ?? index}
              action={action}
              className={cn(styles.action, classNames?.action)}
              iconClassName={styles.actionIcon}
              nameClassName={styles.actionName}
              onClick={() => handleSelect(action, index)}
            />
          ))}
        </div>

        {cancelButton && (
          <>
            <div className={styles.cancelDivider} aria-hidden="true" />
            <ActionSheetCancelButton
              className={cn(styles.cancelButton, classNames?.cancelButton)}
              onClick={() => setOpen(false)}
            >
              {resolvedCancelText}
            </ActionSheetCancelButton>
          </>
        )}
      </div>
    </Popup>
  )
}
