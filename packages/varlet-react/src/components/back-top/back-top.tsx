import { useEffect, useRef, useState } from 'react'
import type { HTMLAttributes, MouseEvent, ReactNode, Ref } from 'react'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { toSizeUnit } from '../../utils/style'
import { getBackTopStyles } from './back-top.styles'

export type BackTopTarget = string | HTMLElement | Window | (() => HTMLElement | Window | null)

export interface BackTopProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  /**
   * Scroll distance in pixels after which the button becomes visible.
   * @default 200
   */
  visibilityHeight?: number
  /**
   * Distance from the right edge of the viewport or container.
   * @default 40
   */
  right?: number | string
  /**
   * Distance from the bottom edge of the viewport or container.
   * @default 40
   */
  bottom?: number | string
  /**
   * Smooth scroll-to-top animation duration in milliseconds.
   * @default 300
   */
  duration?: number
  /**
   * Elevation shadow level for the default button (`true` maps to level `3`).
   * @default true
   */
  elevation?: boolean | number
  /**
   * Size (width and height) of the default circular button. Numbers are converted to `px`.
   */
  size?: number | string
  /**
   * Custom scroll container target (CSS selector, element, `window`, or resolver function).
   */
  target?: BackTopTarget
  /**
   * Uses `fixed` viewport positioning (`false` renders `sticky` for local scroll containers).
   * @default true
   */
  fixed?: boolean
  /**
   * Custom button content replacing the default circular MD3 arrow-up button.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root wrapper.
   */
  className?: string
  /**
   * Native React 19 ref to the root wrapper `<div>`.
   */
  ref?: Ref<HTMLDivElement>
}

function ArrowUpSvg(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
      aria-hidden="true"
    >
      <path d="M18 15l-6-6-6 6" />
    </svg>
  )
}

function getParentScroller(el: HTMLElement | null): HTMLElement | Window {
  let node = el?.parentElement ?? null
  while (node) {
    const { overflowY } = window.getComputedStyle(node)
    if (/(auto|scroll|overlay)/.test(overflowY)) {
      return node
    }
    node = node.parentElement
  }
  return window
}

function resolveTarget(
  target: BackTopTarget | undefined,
  el: HTMLElement | null,
): HTMLElement | Window {
  if (typeof window === 'undefined') {
    return el as unknown as Window
  }
  if (!target) {
    return getParentScroller(el)
  }
  if (typeof target === 'function') {
    return target() ?? window
  }
  if (typeof target === 'string') {
    return document.querySelector<HTMLElement>(target) ?? window
  }
  return target
}

function getScrollTop(scroller: HTMLElement | Window): number {
  if (scroller === window) {
    return window.scrollY || document.documentElement.scrollTop || 0
  }
  return (scroller as HTMLElement).scrollTop
}

function setScrollTop(scroller: HTMLElement | Window, top: number): void {
  if (scroller === window) {
    window.scrollTo({ top })
  } else {
    ;(scroller as HTMLElement).scrollTop = top
  }
}

/**
 * Floating button that appears after scrolling down and smoothly returns to the top.
 */
export function BackTop({
  visibilityHeight = 200,
  right,
  bottom,
  duration = 300,
  elevation = true,
  size,
  target,
  fixed = true,
  children,
  className,
  style,
  onClick,
  ref,
  ...rest
}: BackTopProps): ReactNode {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const [visible, setVisible] = useState(false)
  const rippleRef = useRipple()

  useEffect(() => {
    const scroller = resolveTarget(target, rootRef.current)
    if (!scroller) {
      return
    }

    const updateVisibility = (): void => {
      setVisible(getScrollTop(scroller) >= visibilityHeight)
    }

    updateVisibility()
    scroller.addEventListener('scroll', updateVisibility, { passive: true })

    return () => {
      scroller.removeEventListener('scroll', updateVisibility)
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [target, visibilityHeight])

  const scrollToTop = (): void => {
    const scroller = resolveTarget(target, rootRef.current)
    if (!scroller) {
      return
    }

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }

    const startTop = getScrollTop(scroller)
    if (startTop <= 0) {
      return
    }

    if (duration <= 0) {
      setScrollTop(scroller, 0)
      return
    }

    const startTime = performance.now()
    const step = (now: number): void => {
      const progress = Math.min(1, (now - startTime) / duration)
      const eased =
        progress < 0.5 ? 4 * progress * progress * progress : 1 - (-2 * progress + 2) ** 3 / 2
      setScrollTop(scroller, startTop * (1 - eased))

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(step)
      } else {
        rafRef.current = null
      }
    }

    rafRef.current = window.requestAnimationFrame(step)
  }

  const handleClick = (event: MouseEvent<HTMLDivElement>): void => {
    event.stopPropagation()
    onClick?.(event)
    if (!event.defaultPrevented) {
      scrollToTop()
    }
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

  const styles = getBackTopStyles({ fixed, visible })
  const elevationClass = formatElevation(elevation, 3)
  const sizeUnit = toSizeUnit(size)
  const buttonStyle = sizeUnit !== undefined ? { width: sizeUnit, height: sizeUnit } : undefined

  return (
    <div
      {...rest}
      ref={setRootRef}
      data-active={visible ? '' : undefined}
      style={{
        ...style,
        ...(right !== undefined ? { right: toSizeUnit(right) } : {}),
        ...(bottom !== undefined ? { bottom: toSizeUnit(bottom) } : {}),
      }}
      className={cn(styles.root, className)}
      onClick={handleClick}
    >
      {children ?? (
        <button
          ref={rippleRef}
          type="button"
          aria-label="Back to top"
          tabIndex={visible ? 0 : -1}
          style={buttonStyle}
          className={cn(styles.button, elevationClass)}
        >
          <ArrowUpSvg />
        </button>
      )}
    </div>
  )
}
