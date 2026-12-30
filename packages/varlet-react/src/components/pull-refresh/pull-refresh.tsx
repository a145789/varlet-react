import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, HTMLAttributes, PointerEvent, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getPullRefreshStyles } from './pull-refresh.styles'
import type { PullRefreshStatus } from './pull-refresh.styles'

export type { PullRefreshStatus }

/**
 * Scroll container target used to check whether pull-to-refresh can activate.
 */
export type PullRefreshTarget = string | HTMLElement | (() => HTMLElement | Window | null)

export interface PullRefreshProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  /**
   * Controlled refreshing state. Transitioning from `true` to `false` briefly displays `successText`.
   * @default false
   */
  refreshing?: boolean
  /**
   * Callback invoked when the user pulls past the threshold and releases.
   */
  onRefresh?: () => void
  /**
   * Disables pull-to-refresh gestures.
   * @default false
   */
  disabled?: boolean
  /**
   * Height of the refresh header area in pixels.
   * @default 56
   */
  headHeight?: number
  /**
   * Pull distance threshold in pixels required to trigger a refresh.
   * Defaults to `headHeight`.
   */
  pullDistance?: number
  /**
   * Duration in milliseconds to display the success state after refreshing completes.
   * @default 500
   */
  successDuration?: number
  /**
   * Reset/snap transition duration in milliseconds (or a CSS duration string).
   * @default 300
   */
  animationDuration?: number | string
  /**
   * Custom scroll container target (CSS selector, element, or getter returning an element/window).
   * Defaults to the nearest scrollable ancestor.
   */
  target?: PullRefreshTarget
  /**
   * Text displayed while pulling below the release threshold.
   * @default 'Pull down to refresh'
   */
  pullingText?: ReactNode
  /**
   * Text displayed after pulling past the release threshold.
   * @default 'Release to refresh'
   */
  loosingText?: ReactNode
  /**
   * Text displayed while refreshing is in progress.
   * @default 'Refreshing...'
   */
  loadingText?: ReactNode
  /**
   * Text displayed briefly when refreshing finishes.
   * @default 'Refreshed'
   */
  successText?: ReactNode
  /**
   * Scrollable content rendered inside the container.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Native React 19 ref to the root `<div>` element.
   */
  ref?: Ref<HTMLDivElement>
}

function ArrowDownSvg({ className }: { className: string }): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 5v14" />
      <path d="M19 12l-7 7-7-7" />
    </svg>
  )
}

function SpinnerSvg({
  className,
  svgClassName,
  circleClassName,
}: {
  className: string
  svgClassName: string
  circleClassName: string
}): ReactNode {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="25 25 50 50" fill="none" className={svgClassName} aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          className={circleClassName}
        />
      </svg>
    </span>
  )
}

function CheckCircleSvg({ className }: { className: string }): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" />
    </svg>
  )
}

function toDurationCss(value: number | string): string {
  if (typeof value === 'number') {
    return `${value}ms`
  }
  const trimmed = value.trim()
  if (/^-?(?:\d+\.?\d*|\.\d+)$/.test(trimmed)) {
    return `${trimmed}ms`
  }
  return value
}

function getElementScrollTop(node: HTMLElement | Window): number {
  if (node === window) {
    return window.scrollY || document.documentElement.scrollTop || 0
  }
  return (node as HTMLElement).scrollTop
}

function resolveTarget(target: PullRefreshTarget): HTMLElement | Window | null {
  if (typeof target === 'string') {
    return document.querySelector<HTMLElement>(target)
  }
  if (typeof target === 'function') {
    return target()
  }
  return target
}

function getParentScrollTop(el: HTMLElement | null): number {
  let node = el?.parentElement ?? null
  while (node) {
    const { overflowY } = window.getComputedStyle(node)
    if (/(auto|scroll|overlay)/.test(overflowY)) {
      return node.scrollTop
    }
    node = node.parentElement
  }
  return window.scrollY || document.documentElement.scrollTop || 0
}

/**
 * Native Pointer Events pull-to-refresh container with GPU `translate3d` feedback.
 */
export function PullRefresh({
  refreshing = false,
  onRefresh,
  disabled = false,
  headHeight = 56,
  pullDistance,
  successDuration = 500,
  animationDuration = 300,
  target,
  pullingText = 'Pull down to refresh',
  loosingText = 'Release to refresh',
  loadingText = 'Refreshing...',
  successText = 'Refreshed',
  children,
  className,
  ref,
  ...rest
}: PullRefreshProps): ReactNode {
  const threshold = pullDistance ?? headHeight
  const rootRef = useRef<HTMLDivElement | null>(null)

  const sessionRef = useRef<{
    active: boolean
    pointerId: number
    startY: number
  }>({
    active: false,
    pointerId: -1,
    startY: 0,
  })

  const [prevRefreshing, setPrevRefreshing] = useState(refreshing)
  const [status, setStatus] = useState<PullRefreshStatus>(refreshing ? 'loading' : 'idle')
  const [distance, setDistance] = useState<number>(refreshing ? headHeight : 0)
  const [withTransition, setWithTransition] = useState(false)

  if (refreshing !== prevRefreshing) {
    setPrevRefreshing(refreshing)
    setWithTransition(true)
    if (refreshing) {
      setStatus('loading')
      setDistance(headHeight)
    } else {
      setStatus('success')
      setDistance(headHeight)
    }
  }

  useEffect(() => {
    if (status !== 'success') {
      return
    }
    const timer = window.setTimeout(() => {
      setWithTransition(true)
      setStatus('idle')
      setDistance(0)
    }, successDuration)

    return () => {
      window.clearTimeout(timer)
    }
  }, [status, successDuration])

  const isInteractable = !disabled && status !== 'loading' && status !== 'success'
  const styles = getPullRefreshStyles({ status, transition: withTransition })
  const transitionDuration = withTransition ? toDurationCss(animationDuration) : undefined

  const trackStyle: CSSProperties = {
    transform: `translate3d(0, ${distance}px, 0)`,
    ...(transitionDuration !== undefined ? { transitionDuration } : undefined),
  }

  const setRootRef = (node: HTMLDivElement | null): (() => void) => {
    rootRef.current = node
    let cleanupUserRef: (() => void) | void

    if (typeof ref === 'function') {
      cleanupUserRef = ref(node)
    } else if (ref != null) {
      ref.current = node
    }

    return () => {
      rootRef.current = null
      if (typeof cleanupUserRef === 'function') {
        cleanupUserRef()
      } else if (ref != null && typeof ref !== 'function') {
        ref.current = null
      }
    }
  }

  const getScrollTop = (): number => {
    if (target !== undefined) {
      const resolved = resolveTarget(target)
      if (resolved) {
        return getElementScrollTop(resolved)
      }
    }
    return getParentScrollTop(rootRef.current)
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (!isInteractable || (event.button !== 0 && event.pointerType === 'mouse')) {
      return
    }
    if (getScrollTop() > 0) {
      return
    }

    sessionRef.current = {
      active: true,
      pointerId: event.pointerId,
      startY: event.clientY,
    }
    setWithTransition(false)
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    const session = sessionRef.current
    if (!session.active || event.pointerId !== session.pointerId || !isInteractable) {
      return
    }

    const rawDelta = event.clientY - session.startY
    if (rawDelta <= 0) {
      setDistance(0)
      setStatus('idle')
      return
    }

    const damped =
      rawDelta <= threshold ? rawDelta * 0.65 : threshold * 0.65 + (rawDelta - threshold) * 0.3
    setDistance(damped)
    setStatus(damped >= threshold ? 'loosing' : 'pulling')
  }

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>): void => {
    const session = sessionRef.current
    if (!session.active || event.pointerId !== session.pointerId) {
      return
    }

    session.active = false
    event.currentTarget.releasePointerCapture?.(event.pointerId)
    setWithTransition(true)

    if (status === 'loosing') {
      setStatus('loading')
      setDistance(headHeight)
      onRefresh?.()
    } else {
      setStatus('idle')
      setDistance(0)
    }
  }

  const renderStatusContent = (): ReactNode => {
    if (status === 'loading') {
      return (
        <>
          <span className={styles.icon}>
            <SpinnerSvg
              className={styles.spinner}
              svgClassName={styles.spinnerSvg}
              circleClassName={styles.spinnerCircle}
            />
          </span>
          <span>{loadingText}</span>
        </>
      )
    }
    if (status === 'success') {
      return (
        <>
          <span className={styles.icon}>
            <CheckCircleSvg className={styles.successIcon} />
          </span>
          <span>{successText}</span>
        </>
      )
    }
    if (status === 'loosing') {
      return (
        <>
          <span className={styles.icon}>
            <ArrowDownSvg className={styles.arrow} />
          </span>
          <span>{loosingText}</span>
        </>
      )
    }
    return (
      <>
        <span className={styles.icon}>
          <ArrowDownSvg className={styles.arrow} />
        </span>
        <span>{pullingText}</span>
      </>
    )
  }

  return (
    <div
      {...rest}
      ref={setRootRef}
      data-status={status}
      className={cn(styles.root, className)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
    >
      <div className={styles.track} style={trackStyle}>
        <div
          aria-live="polite"
          style={{ height: `${headHeight}px`, top: `${-headHeight}px` }}
          className={styles.head}
        >
          {renderStatusContent()}
        </div>
        {children}
      </div>
    </div>
  )
}
