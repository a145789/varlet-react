import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getStickyStyles } from './sticky.styles'

export type StickyPosition = 'top' | 'bottom'

export interface StickyHandle {
  /**
   * Recalculates sticky positioning and dimensions against the scroll container.
   */
  resize: () => void
}

export interface StickyProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'onScroll'> {
  /**
   * Distance from the top edge when `position="top"` (numbers default to `px`).
   * @default 0
   */
  offsetTop?: number | string
  /**
   * Distance from the bottom edge when `position="bottom"` (numbers default to `px`).
   * @default 0
   */
  offsetBottom?: number | string
  /**
   * Sticky edge alignment.
   * @default 'top'
   */
  position?: StickyPosition
  /**
   * CSS `z-index` applied while sticky/fixed.
   * @default 10
   */
  zIndex?: number | string
  /**
   * Disables sticky positioning when `true`.
   * @default false
   */
  disabled?: boolean
  /**
   * Uses native CSS `position: sticky` instead of scroll-listener `position: fixed`.
   * @default false
   */
  cssMode?: boolean
  /**
   * Callback fired whenever the sticky fixed state changes.
   */
  onChange?: (isFixed: boolean) => void
  /**
   * Callback fired on scroll with the measured distance from the viewport/container edge and fixed state.
   */
  onScroll?: (offset: number, isFixed: boolean) => void
  /**
   * Custom class name merged on the root placeholder element via `tailwind-merge`.
   */
  className?: string
  /**
   * Inline styles applied to the root element.
   */
  style?: CSSProperties
  /**
   * Content pinned to the viewport or scroll container.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered root element.
   */
  ref?: Ref<HTMLDivElement>
  /**
   * Imperative actions ref exposing `{ resize }`.
   */
  actionsRef?: Ref<StickyHandle>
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
 * Pins content to the top or bottom edge of the viewport or nearest scrollable ancestor.
 */
export function Sticky({
  offsetTop = 0,
  offsetBottom = 0,
  position = 'top',
  zIndex = 10,
  disabled = false,
  cssMode = false,
  onChange,
  onScroll,
  className,
  style,
  children,
  ref,
  actionsRef,
  ...rest
}: StickyProps): ReactNode {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const prevFixedRef = useRef(false)
  const resizeFnRef = useRef<(() => void) | null>(null)
  const onChangeRef = useRef(onChange)
  const onScrollRef = useRef(onScroll)

  useEffect(() => {
    onChangeRef.current = onChange
    onScrollRef.current = onScroll
  })

  const [isFixed, setIsFixed] = useState(false)
  const [metrics, setMetrics] = useState<{
    height: number | undefined
    width: number | undefined
    left: number | undefined
    containerOffset: number
  }>({
    height: undefined,
    width: undefined,
    left: undefined,
    containerOffset: 0,
  })

  const useCssSticky = cssMode && !disabled
  const activeOffsetTop = parseOffset(offsetTop)
  const activeOffsetBottom = parseOffset(offsetBottom)

  useEffect(() => {
    const rootEl = rootRef.current
    if (!rootEl || disabled || cssMode) {
      resizeFnRef.current = null
      if (prevFixedRef.current) {
        prevFixedRef.current = false
        setIsFixed(false)
        onChangeRef.current?.(false)
      }
      return
    }

    const scrollParent = getScrollParent(rootEl)

    const update = (): void => {
      const rootRect = rootEl.getBoundingClientRect()
      const wrapperRect = wrapperRef.current?.getBoundingClientRect()
      const scrollerRect =
        scrollParent === window ? undefined : (scrollParent as HTMLElement).getBoundingClientRect()

      const containerTop = scrollerRect ? scrollerRect.top : 0
      const containerBottom = scrollerRect ? scrollerRect.bottom : window.innerHeight

      let nextFixed = false
      let currentOffset = 0

      if (position === 'top') {
        currentOffset = rootRect.top - containerTop
        nextFixed = currentOffset <= activeOffsetTop
      } else {
        currentOffset = containerBottom - rootRect.bottom
        nextFixed = currentOffset <= activeOffsetBottom
      }

      const containerOffset =
        position === 'top'
          ? containerTop + activeOffsetTop
          : window.innerHeight - containerBottom + activeOffsetBottom

      if (nextFixed) {
        setMetrics({
          height: wrapperRect?.height ?? rootRect.height,
          width: rootRect.width,
          left: rootRect.left,
          containerOffset,
        })
      }

      if (prevFixedRef.current !== nextFixed) {
        prevFixedRef.current = nextFixed
        setIsFixed(nextFixed)
        onChangeRef.current?.(nextFixed)
      }

      onScrollRef.current?.(currentOffset, nextFixed)
    }

    update()
    resizeFnRef.current = update
    scrollParent.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })

    return () => {
      resizeFnRef.current = null
      scrollParent.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [disabled, cssMode, position, activeOffsetTop, activeOffsetBottom])

  useImperativeHandle(actionsRef, () => ({
    resize: (): void => {
      resizeFnRef.current?.()
    },
  }))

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

  const activeFixed = !disabled && !cssMode && isFixed
  const styles = getStickyStyles({ cssMode: useCssSticky, fixed: activeFixed })

  const rootStyle: CSSProperties = {
    ...(useCssSticky
      ? {
          [position === 'top' ? 'top' : 'bottom']: toSizeUnit(
            position === 'top' ? offsetTop : offsetBottom,
          ),
          zIndex,
        }
      : undefined),
    ...(activeFixed && metrics.height !== undefined
      ? { height: `${metrics.height}px` }
      : undefined),
    ...style,
  }

  const wrapperStyle: CSSProperties | undefined = activeFixed
    ? {
        [position === 'top' ? 'top' : 'bottom']: `${metrics.containerOffset}px`,
        left: metrics.left !== undefined ? `${metrics.left}px` : undefined,
        width: metrics.width !== undefined ? `${metrics.width}px` : undefined,
        zIndex,
      }
    : undefined

  return (
    <div
      {...rest}
      ref={setRootRef}
      data-sticky-fixed={activeFixed ? '' : undefined}
      data-sticky-position={position}
      className={cn(styles.root, className)}
      style={rootStyle}
    >
      <div ref={wrapperRef} className={styles.wrapper} style={wrapperStyle}>
        {children}
      </div>
    </div>
  )
}
