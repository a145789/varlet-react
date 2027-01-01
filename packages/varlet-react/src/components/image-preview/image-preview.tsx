import { useEffect, useRef, useState } from 'react'
import type {
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  PointerEvent,
  ReactNode,
  WheelEvent,
} from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { cn } from '../../utils/cn'
import { Overlay } from '../overlay'
import { getImagePreviewStyles } from './image-preview.styles'

export interface ImagePreviewClassNames {
  /**
   * Custom class name for the preview root container.
   */
  root?: string
  /**
   * Custom class name for the backdrop overlay.
   */
  overlay?: string
  /**
   * Custom class name for the sliding track.
   */
  track?: string
  /**
   * Custom class name for each rendered `<img>` element.
   */
  image?: string
  /**
   * Custom class name for the bottom indicator badge.
   */
  indicator?: string
  /**
   * Custom class name for the close button.
   */
  close?: string
}

export interface ImagePreviewIndicatorInfo {
  /**
   * Zero-based index of the currently displayed image.
   */
  index: number
  /**
   * Total number of images.
   */
  total: number
}

export interface ImagePreviewProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'className' | 'style' | 'children' | 'onChange'
> {
  /**
   * Controlled visibility state of the preview modal.
   */
  open?: boolean
  /**
   * Initial visibility state when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean
  /**
   * Callback fired when visibility changes.
   */
  onOpenChange?: (open: boolean) => void
  /**
   * List of image URLs to preview.
   * @default []
   */
  images?: readonly string[]
  /**
   * Zero-based initial image index when opening.
   * @default 0
   */
  initialIndex?: number
  /**
   * Double-tap / double-click zoom scale factor.
   * @default 2
   */
  zoom?: number
  /**
   * Enables looping from the last image back to the first (and vice versa).
   * @default true
   */
  loop?: boolean
  /**
   * Shows the `index / total` indicator or renders a custom indicator.
   * @default true
   */
  indicator?: boolean | ((info: ImagePreviewIndicatorInfo) => ReactNode)
  /**
   * Displays a top-right close button.
   * @default false
   */
  closeable?: boolean
  /**
   * Closes the preview when clicking the backdrop outside the image.
   * @default true
   */
  closeOnClickOverlay?: boolean
  /**
   * Closes the preview when pressing `Escape`.
   * @default true
   */
  closeOnKeyEscape?: boolean
  /**
   * Prevents default browser behavior (context menu, drag, touch callout) on preview images.
   * @default false
   */
  imagePreventDefault?: boolean
  /**
   * Locks body scrolling while open.
   * @default true
   */
  lockScroll?: boolean
  /**
   * CSS `z-index` applied to the overlay.
   * @default 1100
   */
  zIndex?: number
  /**
   * Callback fired when the active image index changes.
   */
  onChange?: (index: number) => void
  /**
   * Callback fired after a long press (~500ms) on the active image.
   */
  onLongPress?: (index: number) => void
  /**
   * Callback fired after the preview finishes opening.
   */
  onOpened?: () => void
  /**
   * Callback fired after the preview finishes closing.
   */
  onClosed?: () => void
  /**
   * Callback fired when the Escape key is pressed while the preview is open.
   */
  onKeyEscape?: () => void
  /**
   * Callback fired when the preview closes.
   */
  onClose?: () => void
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: ImagePreviewClassNames
}

interface Offset {
  x: number
  y: number
}

const LONG_PRESS_DELAY = 500
const ENTER_DURATION_MS = 250
const EXIT_DURATION_MS = 300

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function normalizeIndex(target: number, length: number, loop: boolean): number {
  if (length <= 0) {
    return 0
  }
  if (loop) {
    return ((target % length) + length) % length
  }
  return clamp(target, 0, length - 1)
}

function CloseIcon(): ReactNode {
  return (
    <svg
      className="size-5.5" // vue: --image-preview-close-icon-size
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function ChevronLeftIcon(): ReactNode {
  return (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M12.5 4.5 7 10l5.5 5.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronRightIcon(): ReactNode {
  return (
    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M7.5 4.5 13 10l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * Full-screen image lightbox supporting swipe navigation, wheel/pinch/double-tap zoom,
 * keyboard shortcuts (`Escape`, `ArrowLeft`, `ArrowRight`), and optional close button.
 */
export function ImagePreview({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  images = [],
  initialIndex = 0,
  zoom = 2,
  loop = true,
  indicator = true,
  closeable = false,
  closeOnClickOverlay = true,
  closeOnKeyEscape = true,
  imagePreventDefault = false,
  lockScroll = true,
  zIndex = 1100,
  onChange,
  onLongPress,
  onOpened,
  onClosed,
  onKeyEscape,
  onClose,
  className,
  classNames,
  ...rest
}: ImagePreviewProps): ReactNode {
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })

  const total = images.length
  const maxZoom = Math.max(zoom, 3)

  const [activeIndex, setActiveIndex] = useState<number>(() =>
    normalizeIndex(initialIndex, total, loop),
  )
  const [scale, setScale] = useState<number>(1)
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 })
  const [swipeDelta, setSwipeDelta] = useState<number>(0)
  const [isInteracting, setIsInteracting] = useState<boolean>(false)

  const [rendered, setRendered] = useState(open)
  const [prevOpen, setPrevOpen] = useState(open)
  if (open !== prevOpen) {
    setPrevOpen(open)
    if (open) {
      setRendered(true)
    }
  }

  const prevOpenRef = useRef<boolean>(open)
  const pointersRef = useRef<Map<number, Offset>>(new Map())
  const pinchStartDistanceRef = useRef<number | null>(null)
  const pinchStartScaleRef = useRef<number>(1)
  const dragStartRef = useRef<Offset | null>(null)
  const panStartOffsetRef = useRef<Offset>({ x: 0, y: 0 })
  const lastTapRef = useRef<number>(0)
  const didMoveRef = useRef<boolean>(false)
  const longPressTimerRef = useRef<number | null>(null)
  const longPressFiredRef = useRef<boolean>(false)
  const openedFiredRef = useRef<boolean>(false)
  const closedFiredRef = useRef<boolean>(false)
  const onLongPressRef = useRef(onLongPress)
  const onOpenedRef = useRef(onOpened)
  const onClosedRef = useRef(onClosed)
  const onKeyEscapeRef = useRef(onKeyEscape)
  const viewportRef = useRef<HTMLDivElement | null>(null)

  const currentIndex = total > 0 ? clamp(activeIndex, 0, total - 1) : 0
  const currentIndexRef = useRef<number>(currentIndex)

  useEffect(() => {
    onLongPressRef.current = onLongPress
    onOpenedRef.current = onOpened
    onClosedRef.current = onClosed
    onKeyEscapeRef.current = onKeyEscape
    currentIndexRef.current = currentIndex
  })

  function clearLongPressTimer(): void {
    if (longPressTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(longPressTimerRef.current)
      longPressTimerRef.current = null
    }
  }

  function resetTransform(): void {
    setScale(1)
    setOffset({ x: 0, y: 0 })
    setSwipeDelta(0)
  }

  function closePreview(): void {
    resetTransform()
    setOpen(false)
    onClose?.()
  }

  function goTo(targetIndex: number): void {
    if (total === 0) {
      return
    }
    const nextIndex = normalizeIndex(targetIndex, total, loop)
    if (nextIndex !== currentIndex) {
      resetTransform()
      setActiveIndex(nextIndex)
      onChange?.(nextIndex)
    }
  }

  // Reset active slide and zoom state whenever the preview transitions from closed to open.
  useEffect(() => {
    if (open && !prevOpenRef.current) {
      setActiveIndex(normalizeIndex(initialIndex, total, loop))
      resetTransform()
    }
    prevOpenRef.current = open
  }, [open, initialIndex, total, loop])

  // Keyboard shortcuts: Escape to close, Left/Right arrows to navigate.
  useEffect(() => {
    if (!open || typeof window === 'undefined') {
      return
    }

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        onKeyEscapeRef.current?.()
        if (closeOnKeyEscape) {
          event.preventDefault()
          closePreview()
        }
      } else if (event.key === 'ArrowLeft' && total > 1) {
        event.preventDefault()
        goTo(currentIndex - 1)
      } else if (event.key === 'ArrowRight' && total > 1) {
        event.preventDefault()
        goTo(currentIndex + 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  })

  useEffect(() => {
    if (!open) {
      clearLongPressTimer()
    }
    return () => {
      clearLongPressTimer()
    }
  }, [open])

  useEffect(() => {
    if (!open || typeof window === 'undefined') {
      openedFiredRef.current = false
      return
    }

    closedFiredRef.current = false
    const timer = window.setTimeout(() => {
      if (!openedFiredRef.current) {
        openedFiredRef.current = true
        onOpenedRef.current?.()
      }
    }, ENTER_DURATION_MS)

    return () => {
      window.clearTimeout(timer)
    }
  }, [open])

  function handleOverlayOpenChange(nextOpen: boolean): void {
    if (!nextOpen) {
      closePreview()
    }
  }

  function toggleDoubleTapZoom(): void {
    if (scale > 1) {
      setScale(1)
      setOffset({ x: 0, y: 0 })
    } else {
      setScale(zoom)
      setOffset({ x: 0, y: 0 })
    }
  }

  function handleWheel(event: WheelEvent<HTMLDivElement>): void {
    event.preventDefault()
    const delta = event.deltaY < 0 ? 0.25 : -0.25
    const nextScale = clamp(Number((scale + delta).toFixed(2)), 1, maxZoom)
    setScale(nextScale)
    if (nextScale === 1) {
      setOffset({ x: 0, y: 0 })
    }
  }

  function getPinchDistance(): number | null {
    const entries = Array.from(pointersRef.current.values())
    if (entries.length < 2) {
      return null
    }
    const dx = entries[0].x - entries[1].x
    const dy = entries[0].y - entries[1].y
    return Math.hypot(dx, dy)
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>): void {
    if (event.button > 0) {
      return
    }
    didMoveRef.current = false
    longPressFiredRef.current = false
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    setIsInteracting(true)

    if (pointersRef.current.size === 2) {
      clearLongPressTimer()
      pinchStartDistanceRef.current = getPinchDistance()
      pinchStartScaleRef.current = scale
      dragStartRef.current = null
      return
    }

    if (pointersRef.current.size === 1) {
      dragStartRef.current = { x: event.clientX, y: event.clientY }
      panStartOffsetRef.current = offset
      clearLongPressTimer()
      if (onLongPressRef.current && typeof window !== 'undefined') {
        longPressTimerRef.current = window.setTimeout(() => {
          longPressTimerRef.current = null
          longPressFiredRef.current = true
          onLongPressRef.current?.(currentIndexRef.current)
        }, LONG_PRESS_DELAY)
      }
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>): void {
    if (!pointersRef.current.has(event.pointerId)) {
      return
    }
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY })

    if (pointersRef.current.size >= 2 && pinchStartDistanceRef.current) {
      clearLongPressTimer()
      const dist = getPinchDistance()
      if (dist !== null && pinchStartDistanceRef.current > 0) {
        didMoveRef.current = true
        const nextScale = clamp(
          (dist / pinchStartDistanceRef.current) * pinchStartScaleRef.current,
          1,
          maxZoom,
        )
        setScale(nextScale)
        if (nextScale === 1) {
          setOffset({ x: 0, y: 0 })
        }
      }
      return
    }

    const start = dragStartRef.current
    if (!start) {
      return
    }
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      didMoveRef.current = true
      clearLongPressTimer()
    }

    if (scale > 1) {
      setOffset({
        x: panStartOffsetRef.current.x + dx,
        y: panStartOffsetRef.current.y + dy,
      })
    } else if (total > 1) {
      setSwipeDelta(dx)
    }
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>): void {
    clearLongPressTimer()
    pointersRef.current.delete(event.pointerId)

    if (pointersRef.current.size < 2) {
      pinchStartDistanceRef.current = null
    }

    if (pointersRef.current.size === 0) {
      const wasDrag = didMoveRef.current
      const finalSwipe = swipeDelta
      dragStartRef.current = null
      setIsInteracting(false)
      setSwipeDelta(0)

      if (scale === 1 && total > 1) {
        const width = Math.max(1, viewportRef.current?.clientWidth ?? 360)
        const threshold = Math.min(80, width * 0.2)
        if (Math.abs(finalSwipe) >= threshold) {
          if (finalSwipe < 0) {
            goTo(currentIndex + 1)
          } else {
            goTo(currentIndex - 1)
          }
          return
        }
      }

      if (!wasDrag && event.pointerType === 'touch') {
        const now = Date.now()
        if (now - lastTapRef.current < 280) {
          toggleDoubleTapZoom()
          lastTapRef.current = 0
        } else {
          lastTapRef.current = now
        }
      }
    }
  }

  function handleSlideClick(event: MouseEvent<HTMLDivElement>): void {
    if (didMoveRef.current || longPressFiredRef.current) {
      longPressFiredRef.current = false
      return
    }
    if (event.target === event.currentTarget && closeOnClickOverlay) {
      closePreview()
    }
  }

  useEffect(() => {
    if (open || !rendered || typeof window === 'undefined') {
      return
    }

    const timer = window.setTimeout(() => {
      setRendered(false)
      if (!closedFiredRef.current) {
        closedFiredRef.current = true
        onClosedRef.current?.()
      }
    }, EXIT_DURATION_MS)

    return () => {
      window.clearTimeout(timer)
    }
  }, [open, rendered])

  if (!rendered || total === 0) {
    return null
  }

  const styles = getImagePreviewStyles()
  const trackStyle: CSSProperties = {
    transform: `translate3d(calc(${-(currentIndex * 100)}% + ${swipeDelta}px), 0, 0)`,
    transitionProperty: isInteracting ? 'none' : 'transform',
    transitionDuration: isInteracting ? '0ms' : '260ms',
    transitionTimingFunction: 'cubic-bezier(0.25, 0.8, 0.5, 1)',
  }

  const activeImageStyle: CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
    transitionProperty: isInteracting ? 'none' : 'transform',
    transitionDuration: isInteracting ? '0ms' : '200ms',
    transitionTimingFunction: 'cubic-bezier(0.25, 0.8, 0.5, 1)',
  }

  const canPrev = loop || currentIndex > 0
  const canNext = loop || currentIndex < total - 1

  return (
    <Overlay
      open={open}
      onOpenChange={handleOverlayOpenChange}
      zIndex={zIndex}
      lockScroll={lockScroll}
      closeOnClick={closeOnClickOverlay}
      closeOnKeyEscape={false}
      className={cn(styles.overlay, classNames?.overlay)}
    >
      <div
        {...rest}
        role={open ? 'dialog' : undefined}
        aria-modal={open ? 'true' : undefined}
        aria-label={open ? 'Image preview' : undefined}
        aria-hidden={!open ? true : undefined}
        inert={!open ? true : undefined}
        className={cn(styles.root, classNames?.root, className)}
      >
        <div
          ref={viewportRef}
          className={styles.viewport}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div className={cn(styles.track, classNames?.track)} style={trackStyle}>
            {images.map((src, idx) => {
              const isActive = idx === currentIndex
              return (
                <div key={`${src}-${idx}`} className={styles.slide} onClick={handleSlideClick}>
                  <img
                    src={src}
                    alt={`Preview ${idx + 1} of ${total}`}
                    draggable={false}
                    style={isActive ? activeImageStyle : undefined}
                    onDoubleClick={isActive ? toggleDoubleTapZoom : undefined}
                    onContextMenu={
                      imagePreventDefault ? (event) => event.preventDefault() : undefined
                    }
                    onDragStart={
                      imagePreventDefault ? (event) => event.preventDefault() : undefined
                    }
                    data-prevent-default={imagePreventDefault ? '' : undefined}
                    data-scale={isActive ? scale : 1}
                    className={cn(
                      styles.image,
                      imagePreventDefault && '[-webkit-touch-callout:none]',
                      classNames?.image,
                    )}
                  />
                </div>
              )
            })}
          </div>
        </div>

        {closeable && (
          <button
            type="button"
            aria-label="Close preview"
            onClick={closePreview}
            className={cn(styles.close, classNames?.close)}
          >
            <CloseIcon />
          </button>
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              disabled={!canPrev}
              onClick={() => goTo(currentIndex - 1)}
              className={cn(styles.navButton, styles.prevButton)}
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              aria-label="Next image"
              disabled={!canNext}
              onClick={() => goTo(currentIndex + 1)}
              className={cn(styles.navButton, styles.nextButton)}
            >
              <ChevronRightIcon />
            </button>
          </>
        )}

        {indicator !== false && (
          <div className={cn(styles.indicator, classNames?.indicator)}>
            {typeof indicator === 'function'
              ? indicator({ index: currentIndex, total })
              : `${currentIndex + 1} / ${total}`}
          </div>
        )}
      </div>
    </Overlay>
  )
}
