import { useEffect, useImperativeHandle, useRef } from 'react'
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { useRipple } from '../../hooks/use-ripple'
import { useLocale } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { getListStyles } from './list.styles'

export interface ListHandle {
  /**
   * Manually checks whether the scroll position has reached the bottom threshold and triggers `onLoad` if eligible.
   */
  check: () => void
}

export interface ListProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onLoad'> {
  /**
   * Whether the list is currently fetching the next page.
   * When `true`, scroll checks will not trigger `onLoad`.
   * @default false
   */
  loading?: boolean
  /**
   * Whether all data has been loaded. Displays `finishedText` when `true`.
   * @default false
   */
  finished?: boolean
  /**
   * Whether the last load failed. Displays clickable `errorText` to retry.
   * @default false
   */
  error?: boolean
  /**
   * Distance (in px) from the bottom edge that triggers `onLoad`.
   * @default 0
   */
  offset?: number | string
  /**
   * Whether to check scroll position immediately after mount.
   * @default true
   */
  immediateCheck?: boolean
  /**
   * Custom loading indicator text or node. Defaults to `useLocale().listLoadingText`.
   */
  loadingText?: ReactNode
  /**
   * Custom finished message text or node. Defaults to `useLocale().listFinishedText`.
   */
  finishedText?: ReactNode
  /**
   * Custom error retry message text or node. Defaults to `useLocale().listErrorText`.
   */
  errorText?: ReactNode
  /**
   * Callback fired when the scroll position reaches the bottom threshold.
   */
  onLoad?: () => void
  /**
   * Callback fired when the user clicks the error prompt to retry loading.
   */
  onErrorRetry?: () => void
  /**
   * Custom class name merged on the root element via `tailwind-merge`.
   */
  className?: string
  /**
   * Inline styles applied to the root element.
   */
  style?: CSSProperties
  /**
   * Rendered list items.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered root element.
   */
  ref?: Ref<HTMLDivElement>
  /**
   * Imperative actions ref exposing `{ check }`.
   */
  actionsRef?: Ref<ListHandle>
}

function ListSpinnerIcon({ className }: { className: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.25" />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function getScrollParent(el: HTMLElement): HTMLElement | Window {
  let parent = el.parentElement
  while (parent && parent !== document.body && parent !== document.documentElement) {
    const overflowY = window.getComputedStyle(parent).overflowY
    if (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') {
      return parent
    }
    parent = parent.parentElement
  }
  return window
}

function parseOffset(value: number | string): number {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0
  }
  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) ? parsed : 0
}

/**
 * Infinite-scroll list container with loading, finished, and retryable error states.
 */
export function List({
  loading = false,
  finished = false,
  error = false,
  offset = 0,
  immediateCheck = true,
  loadingText,
  finishedText,
  errorText,
  onLoad,
  onErrorRetry,
  className,
  style,
  children,
  ref,
  actionsRef,
  ...rest
}: ListProps): ReactNode {
  const locale = useLocale()
  const styles = getListStyles()
  const rootRef = useRef<HTMLDivElement | null>(null)
  const detectorRef = useRef<HTMLDivElement | null>(null)
  const parsedOffset = parseOffset(offset)
  const stateRef = useRef({ loading, finished, error, offset: parsedOffset })
  const onLoadRef = useRef(onLoad)

  useEffect(() => {
    stateRef.current = { loading, finished, error, offset: parsedOffset }
    onLoadRef.current = onLoad
  })

  const checkReachBottom = (): void => {
    const detectorEl = detectorRef.current
    const rootEl = rootRef.current
    const current = stateRef.current

    if (!detectorEl || !rootEl || current.loading || current.finished || current.error) {
      return
    }

    const scroller = getScrollParent(rootEl)
    const detectorRect = detectorEl.getBoundingClientRect()
    const scrollerBottom =
      scroller === window
        ? window.innerHeight
        : (scroller as HTMLElement).getBoundingClientRect().bottom

    if (detectorRect.top - scrollerBottom <= current.offset) {
      onLoadRef.current?.()
    }
  }

  useEffect(() => {
    const rootEl = rootRef.current
    if (!rootEl) {
      return
    }

    const scroller = getScrollParent(rootEl)
    const handleScroll = (): void => {
      checkReachBottom()
    }

    scroller.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      scroller.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  useEffect(() => {
    if (immediateCheck && !loading && !finished && !error) {
      checkReachBottom()
    }
  }, [immediateCheck, loading, finished, error])

  useImperativeHandle(actionsRef, () => ({
    check: (): void => {
      checkReachBottom()
    },
  }))

  const errorRippleRef = useRipple({ disabled: !error || loading || finished })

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

  const resolvedLoadingText = loadingText ?? locale.listLoadingText
  const resolvedFinishedText = finishedText ?? locale.listFinishedText
  const resolvedErrorText = errorText ?? locale.listErrorText

  return (
    <div
      role="feed"
      aria-busy={loading || undefined}
      {...rest}
      ref={setRootRef}
      className={cn(styles.root, className)}
      style={style}
    >
      {children}

      {loading && (
        <div className={styles.status} role="status" aria-live="polite">
          <ListSpinnerIcon className={styles.spinner} />
          <span>{resolvedLoadingText}</span>
        </div>
      )}

      {!loading && finished && (
        <div className={styles.status} data-list-finished="">
          {resolvedFinishedText}
        </div>
      )}

      {!loading && !finished && error && (
        <button
          type="button"
          ref={errorRippleRef}
          className={styles.errorButton}
          data-list-error=""
          onClick={() => onErrorRetry?.()}
        >
          {resolvedErrorText}
        </button>
      )}

      <div ref={detectorRef} className={styles.detector} aria-hidden="true" />
    </div>
  )
}
