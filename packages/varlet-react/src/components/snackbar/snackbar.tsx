import { useEffect, useRef, useState } from 'react'
import type { ReactNode, Ref, TransitionEvent } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/style'
import { Loading } from '../loading'
import { getSnackbarStyles } from './snackbar.styles'
import type { SnackbarPosition, SnackbarType } from './snackbar.styles'

export type { SnackbarPosition, SnackbarType }

export interface SnackbarClassNames {
  /**
   * Custom class name for the snackbar surface element.
   */
  root?: string
  /**
   * Custom class name for the content and icon container.
   */
  content?: string
  /**
   * Custom class name for the action slot container.
   */
  action?: string
}

export interface SnackbarProps {
  /**
   * Controlled visibility state of the snackbar.
   */
  open?: boolean
  /**
   * Initial visibility state when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean
  /**
   * Callback fired when the snackbar opens or closes (including auto-dismiss).
   */
  onOpenChange?: (open: boolean) => void
  /**
   * Primary message content displayed inside the snackbar. Falls back to `children`.
   */
  content?: ReactNode
  /**
   * Semantic notification type controlling color and leading icon.
   * @default 'default'
   */
  type?: SnackbarType
  /**
   * Vertical viewport anchor position.
   * @default 'bottom'
   */
  position?: SnackbarPosition
  /**
   * Auto-dismiss timeout in milliseconds. Pass `0` to disable auto-dismiss.
   * Defaults to `0` when `type="loading"` and `3000` otherwise.
   * @default 3000
   */
  duration?: number
  /**
   * Optional trailing action element (e.g., an Undo button or close trigger).
   */
  action?: ReactNode
  /**
   * Elevation shadow level (`0–24`) or boolean. `true` maps to level `4`.
   * @default true
   */
  elevation?: boolean | number | string
  /**
   * Stacks the action below the content instead of placing it inline.
   * @default false
   */
  vertical?: boolean
  /**
   * Custom class name merged onto the snackbar surface.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: SnackbarClassNames
  /**
   * Optional content rendered when `content` is omitted.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the snackbar surface element.
   */
  ref?: Ref<HTMLDivElement>
}

function renderTypeIcon(type: SnackbarType, className: string): ReactNode {
  if (type === 'loading') {
    return (
      <Loading
        size="small"
        color="currentColor"
        role={undefined}
        aria-live={undefined}
        aria-hidden="true"
        className="shrink-0"
      />
    )
  }

  if (type === 'info') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path d="M12 11v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="8" r="1" fill="currentColor" />
      </svg>
    )
  }

  if (type === 'success') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

  if (type === 'warning') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

  if (type === 'danger') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path d="m15 9-6 6m0-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }

  return null
}

const SNACKBAR_EXIT_MS = 320

export function Snackbar({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  content,
  type = 'default',
  position = 'bottom',
  duration,
  action,
  elevation = true,
  vertical = false,
  className,
  classNames,
  children,
  ref,
}: SnackbarProps): ReactNode {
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

  const setOpenRef = useRef(setOpen)
  useEffect(() => {
    setOpenRef.current = setOpen
  })

  const resolvedDuration = duration ?? (type === 'loading' ? 0 : 3000)

  useEffect(() => {
    if (!open || resolvedDuration <= 0 || typeof window === 'undefined') {
      return
    }

    const timer = window.setTimeout(() => {
      setOpenRef.current(false)
    }, resolvedDuration)

    return () => {
      window.clearTimeout(timer)
    }
  }, [open, resolvedDuration])

  useEffect(() => {
    if (open || !rendered || typeof window === 'undefined') {
      return
    }

    const timer = window.setTimeout(() => {
      setRendered(false)
    }, SNACKBAR_EXIT_MS)

    return () => {
      window.clearTimeout(timer)
    }
  }, [open, rendered])

  if (!rendered) {
    return null
  }

  const styles = getSnackbarStyles(type, position, vertical)
  const elevationClass = formatElevation(elevation, 4)
  const body = content ?? children
  const icon = renderTypeIcon(type, styles.icon)

  function handleTransitionEnd(event: TransitionEvent<HTMLDivElement>): void {
    if (!open && event.target === event.currentTarget) {
      setRendered(false)
    }
  }

  return (
    <div className={styles.container}>
      <div
        ref={ref}
        role={open ? (type === 'danger' ? 'alert' : 'status') : undefined}
        aria-live={open ? (type === 'danger' ? 'assertive' : 'polite') : undefined}
        aria-hidden={!open ? true : undefined}
        inert={!open ? true : undefined}
        data-open={open ? '' : undefined}
        data-ending-style={!open ? '' : undefined}
        data-type={type}
        data-position={position}
        data-vertical={vertical ? '' : undefined}
        onTransitionEnd={handleTransitionEnd}
        className={cn(styles.root, elevationClass, classNames?.root, className)}
      >
        <div className={cn(styles.content, classNames?.content)}>
          {icon}
          <span className="min-w-0 flex-1">{body}</span>
        </div>
        {action !== undefined && action !== null && action !== false && (
          <div className={cn(styles.action, classNames?.action)}>{action}</div>
        )}
      </div>
    </div>
  )
}
