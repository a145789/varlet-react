import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import type { CSSProperties, HTMLAttributes, PointerEvent, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getSwipeIndicatorClass, getSwipeStyles } from './swipe.styles'

/**
 * Controls visibility of prev/next navigation arrow buttons.
 */
export type SwipeNavigation = boolean | 'hover'

export interface SwipeClassNames {
  /**
   * Custom class name for the outer swipe viewport.
   */
  root?: string
  /**
   * Custom class name for the sliding track container.
   */
  track?: string
  /**
   * Custom class name for the indicator wrapper.
   */
  indicators?: string
  /**
   * Custom class name for each default indicator dot.
   */
  indicator?: string
  /**
   * Custom class name for the previous/next navigation arrow buttons.
   */
  navigation?: string
}

export interface SwipeIndicatorRenderProps {
  /**
   * Zero-based index of the currently active slide.
   */
  index: number
  /**
   * Total number of slides.
   */
  length: number
  /**
   * Navigate directly to a slide index.
   */
  to: (targetIndex: number) => void
}

export interface SwipeToOptions {
  /**
   * Whether to invoke `onChange` when navigating imperatively.
   * @default true
   */
  event?: boolean
}

export interface SwipeHandle {
  /**
   * Navigate to the previous slide.
   */
  prev: (options?: SwipeToOptions) => void
  /**
   * Navigate to the next slide.
   */
  next: (options?: SwipeToOptions) => void
  /**
   * Navigate to a specific zero-based slide index.
   */
  to: (index: number, options?: SwipeToOptions) => void
}

export interface SwipeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /**
   * Initial zero-based slide index.
   * @default 0
   */
  initialIndex?: number
  /**
   * Automatically advance slides at the given interval in milliseconds.
   */
  autoplay?: number
  /**
   * Slide transition duration in milliseconds.
   * @default 300
   */
  duration?: number
  /**
   * Whether navigation wraps from the last slide back to the first (and vice versa).
   * @default true
   */
  loop?: boolean
  /**
   * Enables vertical sliding instead of horizontal sliding.
   * @default false
   */
  vertical?: boolean
  /**
   * Shows default indicator dots or renders a custom indicator.
   * @default true
   */
  indicator?: boolean | ((props: SwipeIndicatorRenderProps) => ReactNode)
  /**
   * Custom CSS color applied to the active default indicator dot.
   */
  indicatorColor?: string
  /**
   * Displays previous/next arrow buttons (`'hover'` reveals them on hover or focus-within).
   * @default false
   */
  navigation?: SwipeNavigation
  /**
   * Enables touch and pointer drag gestures.
   * @default true
   */
  touchable?: boolean
  /**
   * Callback invoked whenever the active slide index changes.
   */
  onChange?: (index: number) => void
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: SwipeClassNames
  /**
   * Slide items (`<SwipeItem />`).
   */
  children?: ReactNode
  /**
   * Native React 19 ref exposing `{ prev, next, to }` imperative methods.
   */
  ref?: Ref<SwipeHandle>
}

export interface SwipeItemProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Custom class name merged onto the slide item container.
   */
  className?: string
  /**
   * Content rendered inside this slide.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the slide DOM element.
   */
  ref?: Ref<HTMLDivElement>
}

interface SwipeContextValue {
  vertical: boolean
}

const SwipeContext = createContext<SwipeContextValue>({ vertical: false })

function NavChevronIcon({ direction }: { direction: 'left' | 'right' | 'up' | 'down' }): ReactNode {
  const pathMap: Record<'left' | 'right' | 'up' | 'down', string> = {
    left: 'M15 18l-6-6 6-6',
    right: 'M9 18l6-6-6-6',
    up: 'M18 15l-6-6-6 6',
    down: 'M6 9l6 6 6-6',
  }
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={pathMap[direction]} />
    </svg>
  )
}

function normalizeIndex(target: number, length: number, loop: boolean): number {
  if (length <= 0) {
    return 0
  }
  if (loop) {
    return ((target % length) + length) % length
  }
  return Math.max(0, Math.min(length - 1, target))
}

/**
 * Touch and pointer friendly carousel supporting horizontal/vertical layout,
 * autoplay, looping, custom indicators, optional prev/next navigation, and imperative navigation via `ref`.
 */
export function Swipe({
  initialIndex = 0,
  autoplay,
  duration = 300,
  loop = true,
  vertical = false,
  indicator = true,
  indicatorColor,
  navigation = false,
  touchable = true,
  onChange,
  className,
  classNames,
  style,
  children,
  ref,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  ...rest
}: SwipeProps): ReactNode {
  const slides = Children.toArray(children).filter((child) => isValidElement(child))
  const length = slides.length
  const safeInitial = normalizeIndex(initialIndex, length, loop)

  const [activeIndex, setActiveIndex] = useState<number>(safeInitial)
  const [dragOffset, setDragOffset] = useState<number>(0)
  const [isDragging, setIsDragging] = useState<boolean>(false)

  const rootRef = useRef<HTMLDivElement | null>(null)
  const pointerIdRef = useRef<number | null>(null)
  const startCoordRef = useRef<number>(0)
  const currentOffsetRef = useRef<number>(0)
  const activeIndexRef = useRef<number>(safeInitial)
  const onChangeRef = useRef<SwipeProps['onChange']>(onChange)

  const clampedIndex = length > 0 ? Math.min(activeIndex, length - 1) : 0

  useEffect(() => {
    activeIndexRef.current = clampedIndex
  }, [clampedIndex])

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  function goTo(targetIndex: number, options?: SwipeToOptions): void {
    if (length === 0) {
      return
    }
    const nextIndex = normalizeIndex(targetIndex, length, loop)
    const shouldEmit = options?.event !== false
    if (nextIndex !== clampedIndex) {
      setActiveIndex(nextIndex)
      if (shouldEmit) {
        onChange?.(nextIndex)
      }
    }
  }

  function prev(options?: SwipeToOptions): void {
    goTo(clampedIndex - 1, options)
  }

  function next(options?: SwipeToOptions): void {
    goTo(clampedIndex + 1, options)
  }

  useImperativeHandle(ref, () => ({
    prev,
    next,
    to: goTo,
  }))

  useEffect(() => {
    if (!autoplay || autoplay <= 0 || length <= 1 || isDragging) {
      return
    }
    const timer = window.setInterval(() => {
      const prevIndex = activeIndexRef.current
      const nextIndex = loop ? (prevIndex + 1) % length : Math.min(prevIndex + 1, length - 1)
      if (nextIndex !== prevIndex) {
        activeIndexRef.current = nextIndex
        setActiveIndex(nextIndex)
        onChangeRef.current?.(nextIndex)
      }
    }, autoplay)

    return () => {
      window.clearInterval(timer)
    }
  }, [autoplay, length, loop, isDragging])

  function getContainerSize(): number {
    const el = rootRef.current
    if (!el) {
      return 1
    }
    return Math.max(1, vertical ? el.clientHeight : el.clientWidth)
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>): void {
    onPointerDown?.(event)
    if (!touchable || length <= 1 || event.button > 0) {
      return
    }
    pointerIdRef.current = event.pointerId
    startCoordRef.current = vertical ? event.clientY : event.clientX
    currentOffsetRef.current = 0
    setIsDragging(true)
    setDragOffset(0)
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId)
    } catch {
      // Ignore synthetic events without active pointer capture support.
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>): void {
    onPointerMove?.(event)
    if (!isDragging || pointerIdRef.current !== event.pointerId) {
      return
    }
    const coord = vertical ? event.clientY : event.clientX
    let delta = coord - startCoordRef.current
    if (!loop) {
      if ((clampedIndex === 0 && delta > 0) || (clampedIndex === length - 1 && delta < 0)) {
        delta *= 0.35
      }
    }
    currentOffsetRef.current = delta
    setDragOffset(delta)
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>): void {
    if (!isDragging || pointerIdRef.current !== event.pointerId) {
      return
    }
    try {
      event.currentTarget.releasePointerCapture?.(event.pointerId)
    } catch {
      // Ignore release errors for synthetic pointer events.
    }

    const delta = currentOffsetRef.current
    const size = getContainerSize()
    const threshold = Math.min(80, size * 0.2)

    pointerIdRef.current = null
    currentOffsetRef.current = 0
    setIsDragging(false)
    setDragOffset(0)

    if (Math.abs(delta) >= threshold) {
      if (delta < 0) {
        goTo(clampedIndex + 1)
      } else {
        goTo(clampedIndex - 1)
      }
    }
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>): void {
    onPointerUp?.(event)
    finishDrag(event)
  }

  function handlePointerCancel(event: PointerEvent<HTMLDivElement>): void {
    onPointerCancel?.(event)
    finishDrag(event)
  }

  const hoverOnly = navigation === 'hover'
  const showNavigation = navigation !== false && length > 1
  const styles = getSwipeStyles(vertical, hoverOnly)
  const translateBase = -(clampedIndex * 100)
  const trackTransform = vertical
    ? `translate3d(0, calc(${translateBase}% + ${dragOffset}px), 0)`
    : `translate3d(calc(${translateBase}% + ${dragOffset}px), 0, 0)`

  const trackStyle: CSSProperties = {
    transform: trackTransform,
    transitionProperty: isDragging ? 'none' : 'transform',
    transitionDuration: isDragging ? '0ms' : `${duration}ms`,
    transitionTimingFunction: 'cubic-bezier(0.25, 0.8, 0.5, 1)',
  }

  const contextValue: SwipeContextValue = { vertical }

  return (
    <SwipeContext value={contextValue}>
      <div
        {...rest}
        ref={rootRef}
        role="region"
        aria-roledescription="carousel"
        style={style}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className={cn(styles.root, classNames?.root, className)}
      >
        <div
          className={cn(styles.track, classNames?.track)}
          style={trackStyle}
          data-active-index={clampedIndex}
        >
          {children}
        </div>

        {showNavigation && (
          <>
            <button
              type="button"
              aria-label="Previous slide"
              disabled={!loop && clampedIndex === 0}
              data-navigation={hoverOnly ? 'hover' : 'always'}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => prev()}
              className={cn(styles.navigationPrev, classNames?.navigation)}
            >
              <NavChevronIcon direction={vertical ? 'up' : 'left'} />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              disabled={!loop && clampedIndex === length - 1}
              data-navigation={hoverOnly ? 'hover' : 'always'}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => next()}
              className={cn(styles.navigationNext, classNames?.navigation)}
            >
              <NavChevronIcon direction={vertical ? 'down' : 'right'} />
            </button>
          </>
        )}

        {indicator !== false && length > 1 && (
          <div className={cn(styles.indicators, classNames?.indicators)}>
            {typeof indicator === 'function' ? (
              <div
                className="pointer-events-auto flex items-center"
                onPointerDown={(event) => event.stopPropagation()}
              >
                {indicator({
                  index: clampedIndex,
                  length,
                  to: (target) => goTo(target),
                })}
              </div>
            ) : (
              slides.map((_, idx) => {
                const isActive = idx === clampedIndex
                const dotStyle: CSSProperties | undefined =
                  isActive && indicatorColor ? { backgroundColor: indicatorColor } : undefined
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-current={isActive ? 'true' : undefined}
                    data-active={isActive ? '' : undefined}
                    style={dotStyle}
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={() => goTo(idx)}
                    className={cn(
                      getSwipeIndicatorClass(vertical, isActive),
                      classNames?.indicator,
                    )}
                  />
                )
              })
            )}
          </div>
        )}
      </div>
    </SwipeContext>
  )
}

/**
 * Individual slide rendered inside `<Swipe>`.
 */
export function SwipeItem({ className, children, ref, ...rest }: SwipeItemProps): ReactNode {
  const { vertical } = useContext(SwipeContext)
  const styles = getSwipeStyles(vertical)
  return (
    <div {...rest} ref={ref} role="group" className={cn(styles.item, className)}>
      {children}
    </div>
  )
}
