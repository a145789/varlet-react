import { useRef, useState } from 'react'
import type { HTMLAttributes, PointerEvent, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { getFloatingPanelStyles } from './floating-panel.styles'

const OVERFLOW_RESISTANCE = 0.2
const DEFAULT_ANCHORS: number[] = [100, 320]

export interface FloatingPanelClassNames {
  /** Custom class name for the drag header container. */
  header?: string
  /** Custom class name for the default pill handle bar. */
  handle?: string
  /** Custom class name for the scrollable content area. */
  content?: string
}

export interface FloatingPanelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  /**
   * Snap heights in pixels (from the bottom edge).
   * @default [100, 320]
   */
  anchors?: number[]
  /**
   * Controlled current anchor height in pixels.
   */
  anchor?: number
  /**
   * Initial anchor height when uncontrolled.
   */
  defaultAnchor?: number
  /**
   * Callback fired when the panel snaps to a different anchor on release.
   */
  onAnchorChange?: (anchor: number) => void
  /**
   * Allows dragging the panel from inside the scrollable content area.
   * @default true
   */
  contentDraggable?: boolean
  /**
   * Snap transition duration in milliseconds.
   * @default 300
   */
  duration?: number
  /**
   * Elevation shadow level (`true` maps to level `3`).
   * @default true
   */
  elevation?: boolean | number
  /**
   * Adds bottom safe-area inset padding to the content area.
   * @default false
   */
  safeArea?: boolean
  /**
   * Uses `fixed` viewport positioning (`false` renders `absolute` for embedded containers).
   * @default true
   */
  fixed?: boolean
  /**
   * Stacking order (`z-index`) for the panel.
   * @default 999
   */
  zIndex?: number
  /**
   * Custom header content replacing the default pill handle.
   */
  header?: ReactNode
  /**
   * Per-slot custom class names.
   */
  classNames?: FloatingPanelClassNames
  /**
   * Panel body content.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root element.
   */
  className?: string
  /**
   * Native React 19 ref to the root `<div>` element.
   */
  ref?: Ref<HTMLDivElement>
}

function findNearestAnchor(target: number, anchors: number[]): number {
  let nearest = anchors[0] ?? 0
  let minDiff = Infinity
  for (const item of anchors) {
    const diff = Math.abs(item - target)
    if (diff < minDiff) {
      minDiff = diff
      nearest = item
    }
  }
  return nearest
}

function clampWithResistance(height: number, minAnchor: number, maxAnchor: number): number {
  if (height > maxAnchor) {
    return maxAnchor + (height - maxAnchor) * OVERFLOW_RESISTANCE
  }
  if (height < minAnchor) {
    return minAnchor - (minAnchor - height) * OVERFLOW_RESISTANCE
  }
  return height
}

/**
 * Draggable bottom sheet panel that snaps smoothly between configured height anchors.
 */
export function FloatingPanel({
  anchors = DEFAULT_ANCHORS,
  anchor: anchorProp,
  defaultAnchor,
  onAnchorChange,
  contentDraggable = true,
  duration = 300,
  elevation = true,
  safeArea = false,
  fixed = true,
  zIndex = 999,
  header,
  classNames,
  children,
  className,
  style,
  ref,
  ...rest
}: FloatingPanelProps): ReactNode {
  const validAnchors = anchors.length > 0 ? anchors : DEFAULT_ANCHORS
  const minAnchor = Math.min(...validAnchors)
  const maxAnchor = Math.max(...validAnchors)

  const [anchor, setAnchor] = useControllableState<number>({
    value: anchorProp,
    defaultValue: defaultAnchor ?? minAnchor,
    onChange: onAnchorChange,
  })

  const [dragging, setDragging] = useState(false)
  const [dragHeight, setDragHeight] = useState<number>(anchor)

  const contentRef = useRef<HTMLDivElement | null>(null)
  const sessionRef = useRef<{
    active: boolean
    pointerId: number
    startY: number
    startHeight: number
    fromContent: boolean
  }>({
    active: false,
    pointerId: -1,
    startY: 0,
    startHeight: minAnchor,
    fromContent: false,
  })

  const visibleHeight = dragging ? dragHeight : findNearestAnchor(anchor, validAnchors)
  const styles = getFloatingPanelStyles({ fixed, safeArea })
  const elevationClass = formatElevation(elevation, 3)

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (event.button !== 0 && event.pointerType === 'mouse') {
      return
    }

    const target = event.target as Node
    const fromContent = Boolean(contentRef.current && contentRef.current.contains(target))
    if (fromContent && !contentDraggable) {
      return
    }

    const currentHeight = findNearestAnchor(anchor, validAnchors)
    sessionRef.current = {
      active: true,
      pointerId: event.pointerId,
      startY: event.clientY,
      startHeight: currentHeight,
      fromContent,
    }
    setDragHeight(currentHeight)
    setDragging(true)
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    const session = sessionRef.current
    if (!session.active || event.pointerId !== session.pointerId) {
      return
    }

    const deltaY = event.clientY - session.startY
    const contentEl = contentRef.current

    if (
      session.fromContent &&
      contentEl &&
      session.startHeight >= maxAnchor &&
      (contentEl.scrollTop > 0 || deltaY < 0)
    ) {
      return
    }

    const nextHeight = clampWithResistance(session.startHeight - deltaY, minAnchor, maxAnchor)
    setDragHeight(nextHeight)
  }

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>): void => {
    const session = sessionRef.current
    if (!session.active || event.pointerId !== session.pointerId) {
      return
    }

    session.active = false
    event.currentTarget.releasePointerCapture?.(event.pointerId)

    const snapped = findNearestAnchor(dragHeight, validAnchors)
    setDragging(false)
    setDragHeight(snapped)

    if (snapped !== anchor) {
      setAnchor(snapped)
    }
  }

  return (
    <div
      {...rest}
      ref={ref}
      data-dragging={dragging ? '' : undefined}
      data-anchor={visibleHeight}
      style={{
        ...style,
        zIndex,
        height: `${maxAnchor}px`,
        transform: `translate3d(0, calc(100% - ${visibleHeight}px), 0)`,
        transition: dragging
          ? 'none'
          : `transform ${duration}ms cubic-bezier(0.18, 0.89, 0.32, 1.28), background-color 250ms`,
      }}
      className={cn(styles.root, elevationClass, className)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
    >
      <div className={cn(styles.header, classNames?.header)}>
        {header ?? <div className={cn(styles.handle, classNames?.handle)} aria-hidden="true" />}
      </div>
      <div ref={contentRef} className={cn(styles.content, classNames?.content)}>
        {children}
      </div>
    </div>
  )
}
