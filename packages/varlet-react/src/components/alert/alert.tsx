import { useEffect, useState } from 'react'
import type { HTMLAttributes, ReactNode, Ref, TransitionEvent } from 'react'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { getAlertStyles } from './alert.styles'
import type { AlertColor, AlertVariant } from './alert.styles'

export type { AlertColor, AlertVariant }

export interface AlertClassNames {
  /**
   * Custom class name for the root alert surface.
   */
  root?: string
  /**
   * Custom class name for the leading icon container.
   */
  icon?: string
  /**
   * Custom class name for the content container wrapping title and message.
   */
  content?: string
  /**
   * Custom class name for the title element.
   */
  title?: string
  /**
   * Custom class name for the message element.
   */
  message?: string
  /**
   * Custom class name for the dismiss close button.
   */
  closeButton?: string
}

export interface AlertProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title' | 'color' | 'className'
> {
  /**
   * Material Design 3 visual variant.
   * @default 'tonal'
   */
  variant?: AlertVariant
  /**
   * Semantic color token from the unified 6-color palette.
   * @default 'info'
   */
  color?: AlertColor
  /**
   * Optional heading text or node displayed above the message.
   */
  title?: ReactNode
  /**
   * Primary alert body text or node.
   */
  message?: ReactNode
  /**
   * Controls the leading icon. Pass `true` for the default semantic inline SVG,
   * `false` to hide the icon, or a custom `ReactNode`.
   * @default true
   */
  icon?: ReactNode | boolean
  /**
   * Displays a dismiss button that closes the alert internally and invokes `onClose`.
   * @default false
   */
  closable?: boolean
  /**
   * Callback fired when the user clicks the close button.
   */
  onClose?: () => void
  /**
   * Elevation shadow level (`0`–`24`).
   */
  elevation?: boolean | number
  /**
   * Optional action slot rendered beside the content before the close button.
   */
  action?: ReactNode
  /**
   * Additional content rendered inside the message area.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root element via `tailwind-merge`.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: AlertClassNames
  /**
   * Native React 19 ref to the rendered alert root element.
   */
  ref?: Ref<HTMLDivElement>
}

function renderDefaultIcon(color: AlertColor): ReactNode {
  if (color === 'success') {
    return (
      <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path
          d="m8.5 12.5 2.3 2.3 4.7-5.1"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (color === 'warning') {
    return (
      <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M12 9v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="17" r="1" fill="currentColor" />
      </svg>
    )
  }

  if (color === 'danger') {
    return (
      <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path d="m15 9-6 6m0-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M12 11v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="8" r="1" fill="currentColor" />
    </svg>
  )
}

function CloseIcon(): ReactNode {
  return (
    <svg className="h-5.5 w-5.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

const ALERT_EXIT_MS = 220

export function Alert({
  variant = 'tonal',
  color = 'info',
  title,
  message,
  icon = true,
  closable = false,
  onClose,
  elevation,
  action,
  children,
  className,
  classNames,
  role,
  ref,
  ...rest
}: AlertProps): ReactNode {
  const [closed, setClosed] = useState(false)
  const [rendered, setRendered] = useState(true)

  useEffect(() => {
    if (!closed || !rendered || typeof window === 'undefined') {
      return
    }

    const timer = window.setTimeout(() => {
      setRendered(false)
    }, ALERT_EXIT_MS)

    return () => {
      window.clearTimeout(timer)
    }
  }, [closed, rendered])

  if (!rendered) {
    return null
  }

  const styles = getAlertStyles({ variant, color })
  const elevationClass = formatElevation(elevation)
  const resolvedRole = role ?? (color === 'danger' || color === 'warning' ? 'alert' : 'status')

  const hasTitle = title !== undefined && title !== null && title !== false
  const hasMessage = message !== undefined && message !== null && message !== false
  const hasChildren = children !== undefined && children !== null && children !== false
  const hasAction = action !== undefined && action !== null && action !== false
  const renderedIcon =
    icon === false || icon === null || icon === undefined
      ? null
      : icon === true
        ? renderDefaultIcon(color)
        : icon

  function handleClose(): void {
    setClosed(true)
    onClose?.()
  }

  function handleTransitionEnd(event: TransitionEvent<HTMLDivElement>): void {
    if (closed && event.target === event.currentTarget) {
      setRendered(false)
    }
  }

  return (
    <div
      {...rest}
      ref={ref}
      role={closed ? undefined : resolvedRole}
      aria-hidden={closed ? true : undefined}
      inert={closed ? true : undefined}
      data-ending-style={closed ? '' : undefined}
      data-variant={variant}
      data-color={color}
      onTransitionEnd={handleTransitionEnd}
      className={cn(styles.root, elevationClass, classNames?.root, className)}
    >
      {renderedIcon !== null && (
        <span className={cn(styles.icon, classNames?.icon)}>{renderedIcon}</span>
      )}
      <div className={cn(styles.content, classNames?.content)}>
        {hasTitle && <div className={cn(styles.title, classNames?.title)}>{title}</div>}
        {(hasMessage || hasChildren) && (
          <div
            className={cn(
              styles.message,
              hasTitle && 'mt-1', // vue: --alert-message-margin-top@margin-top
              classNames?.message,
            )}
          >
            {hasMessage && message}
            {hasChildren && children}
          </div>
        )}
      </div>
      {hasAction && <div className={styles.action}>{action}</div>}
      {closable && (
        <button
          type="button"
          aria-label="Close"
          onClick={handleClose}
          className={cn(styles.closeButton, classNames?.closeButton)}
        >
          <CloseIcon />
        </button>
      )}
    </div>
  )
}
