import { useState } from 'react'

export interface UseInViewOptions {
  /**
   * Margin around the root element passed to `IntersectionObserver`.
   */
  rootMargin?: string
  /**
   * Intersection threshold(s) at which the callback should trigger.
   */
  threshold?: number | number[]
  /**
   * Stops observing after the element enters the viewport for the first time.
   * @default true
   */
  once?: boolean
}

export interface UseInViewReturn {
  /**
   * React 19 ref cleanup callback to attach to the observed element.
   */
  ref: (el: HTMLElement | null) => () => void
  /**
   * Whether the observed element is currently (or has been, when `once` is true) in view.
   */
  isInView: boolean
}

/**
 * Tracks whether an element enters the viewport using `IntersectionObserver`
 * and a React 19 ref cleanup callback.
 *
 * SSR-safe: when `IntersectionObserver` is unavailable, schedules a microtask
 * fallback to set `isInView` to `true` so lazy content never remains stuck.
 */
export function useInView(options: UseInViewOptions = {}): UseInViewReturn {
  const { rootMargin, threshold, once = true } = options
  const [isInView, setIsInView] = useState(false)

  const ref = (el: HTMLElement | null): (() => void) => {
    if (!el || (once && isInView)) {
      return () => {}
    }

    if (typeof IntersectionObserver === 'undefined') {
      let cancelled = false
      queueMicrotask(() => {
        if (!cancelled) {
          setIsInView(true)
        }
      })
      return () => {
        cancelled = true
      }
    }

    let disconnected = false
    const disconnect = (): void => {
      if (!disconnected) {
        disconnected = true
        observer.disconnect()
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) {
          return
        }

        if (entry.isIntersecting) {
          setIsInView(true)
          if (once) {
            disconnect()
          }
        } else if (!once) {
          setIsInView(false)
        }
      },
      { rootMargin, threshold },
    )

    observer.observe(el)

    return disconnect
  }

  return { ref, isInView }
}
