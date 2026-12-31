import { useImperativeHandle, useRef, useState } from 'react'
import type { HTMLAttributes, PointerEvent, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getDragStyles } from './drag.styles'

export type DragDirection = 'x' | 'y' | 'xy' | 'both'

export type DragAttraction = 'x' | 'y' | 'xy' | 'both'

export interface DragBoundary {
  /** Top inset boundary in pixels (or CSS numeric string). */
  top?: number | string
  /** Right inset boundary in pixels (or CSS numeric string). */
  right?: number | string
  /** Bottom inset boundary in pixels (or CSS numeric string). */
  bottom?: number | string
  /** Left inset boundary in pixels (or CSS numeric string). */
  left?: number | string
}

export interface DragPosition {
  /** Horizontal translation offset in pixels. */
  x: number
  /** Vertical translation offset in pixels. */
  y: number
}

export interface DragHandle {
  /** Resets the element back to its initial `(0, 0)` offset. */
  reset: () => void
}

export interface DragProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  /**
   * Movement axis constraint (`'both'` is kept as a backward-compatible alias for `'xy'`).
   * @default 'xy'
   */
  direction?: DragDirection
  /**
   * Automatically snaps to the nearest boundary edge along the specified axis on release (`'both'` is kept as a backward-compatible alias for `'xy'`).
   */
  attraction?: DragAttraction
  /**
   * Constrains dragging inside the containing element (or viewport when `fixed`) with optional insets.
   */
  boundary?: DragBoundary
  /**
   * Disables dragging interaction.
   * @default false
   */
  disabled?: boolean
  /**
   * Uses `fixed` viewport positioning instead of relative offset from flow position.
   * @default false
   */
  fixed?: boolean
  /**
   * Custom `z-index` applied to the draggable container.
   */
  zIndex?: number
  /**
   * Callback fired when dragging begins.
   */
  onStart?: (position: DragPosition, event: PointerEvent<HTMLDivElement>) => void
  /**
   * Callback fired on each pointer movement while dragging.
   */
  onMove?: (position: DragPosition, event: PointerEvent<HTMLDivElement>) => void
  /**
   * Callback fired when dragging ends (after attraction snap calculation).
   */
  onEnd?: (position: DragPosition, event: PointerEvent<HTMLDivElement>) => void
  /**
   * Draggable content.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root element.
   */
  className?: string
  /**
   * Native React 19 ref exposing `{ reset }`.
   */
  ref?: Ref<DragHandle>
}

interface DragRange {
  minX: number
  maxX: number
  minY: number
  maxY: number
}

function toPx(value: number | string | undefined): number {
  if (value === undefined) {
    return 0
  }
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0
  }
  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) ? parsed : 0
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max)
}

/**
 * Lightweight native Pointer Events draggable wrapper with boundary clamping and edge attraction.
 */
export function Drag({
  direction = 'xy',
  attraction,
  boundary,
  disabled = false,
  fixed = false,
  zIndex,
  onStart,
  onMove,
  onEnd,
  onClick,
  children,
  className,
  style,
  ref,
  ...rest
}: DragProps): ReactNode {
  const elRef = useRef<HTMLDivElement | null>(null)
  const [position, setPosition] = useState<DragPosition>({ x: 0, y: 0 })
  const [animating, setAnimating] = useState(false)

  const sessionRef = useRef<{
    active: boolean
    pointerId: number
    startClientX: number
    startClientY: number
    startX: number
    startY: number
    moved: boolean
    captured: boolean
    range: DragRange
  }>({
    active: false,
    pointerId: -1,
    startClientX: 0,
    startClientY: 0,
    startX: 0,
    startY: 0,
    moved: false,
    captured: false,
    range: { minX: -Infinity, maxX: Infinity, minY: -Infinity, maxY: Infinity },
  })

  const computeRange = (currentPos: DragPosition): DragRange => {
    const el = elRef.current
    if (!el) {
      return { minX: -Infinity, maxX: Infinity, minY: -Infinity, maxY: Infinity }
    }

    const rect = el.getBoundingClientRect()
    const baseLeft = rect.left - currentPos.x
    const baseTop = rect.top - currentPos.y
    const topInset = toPx(boundary?.top)
    const rightInset = toPx(boundary?.right)
    const bottomInset = toPx(boundary?.bottom)
    const leftInset = toPx(boundary?.left)

    const containerRect = fixed
      ? {
          left: 0,
          top: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        }
      : (el.parentElement?.getBoundingClientRect() ?? {
          left: 0,
          top: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        })

    const minX = containerRect.left + leftInset - baseLeft
    const rawMaxX = containerRect.left + containerRect.width - rightInset - rect.width - baseLeft
    const minY = containerRect.top + topInset - baseTop
    const rawMaxY = containerRect.top + containerRect.height - bottomInset - rect.height - baseTop

    return {
      minX,
      maxX: rawMaxX >= minX ? rawMaxX : minX,
      minY,
      maxY: rawMaxY >= minY ? rawMaxY : minY,
    }
  }

  const reset = (): void => {
    sessionRef.current.active = false
    sessionRef.current.moved = false
    sessionRef.current.captured = false
    setAnimating(false)
    setPosition({ x: 0, y: 0 })
  }

  useImperativeHandle(ref, () => ({ reset }))

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (disabled || (event.button !== 0 && event.pointerType === 'mouse')) {
      return
    }

    setAnimating(false)

    const range = computeRange(position)
    sessionRef.current = {
      active: true,
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startX: position.x,
      startY: position.y,
      moved: false,
      captured: false,
      range,
    }

    onStart?.(position, event)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    const session = sessionRef.current
    if (!session.active || event.pointerId !== session.pointerId || disabled) {
      return
    }

    const dx = event.clientX - session.startClientX
    const dy = event.clientY - session.startClientY
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      session.moved = true
      if (!session.captured) {
        session.captured = true
        event.currentTarget.setPointerCapture?.(event.pointerId)
      }
    }

    const canX = direction === 'x' || direction === 'xy' || direction === 'both'
    const canY = direction === 'y' || direction === 'xy' || direction === 'both'

    const nextX = canX
      ? clamp(session.startX + dx, session.range.minX, session.range.maxX)
      : session.startX
    const nextY = canY
      ? clamp(session.startY + dy, session.range.minY, session.range.maxY)
      : session.startY

    const nextPos = { x: nextX, y: nextY }
    setPosition(nextPos)
    onMove?.(nextPos, event)
  }

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>): void => {
    const session = sessionRef.current
    if (!session.active || event.pointerId !== session.pointerId) {
      return
    }

    const wasCaptured = session.captured
    session.active = false
    session.captured = false
    if (wasCaptured) {
      event.currentTarget.releasePointerCapture?.(event.pointerId)
    }

    let finalPos = { ...position }

    if (attraction && !disabled) {
      const { minX, maxX, minY, maxY } = session.range
      const attractX = attraction === 'x' || attraction === 'xy' || attraction === 'both'
      const attractY = attraction === 'y' || attraction === 'xy' || attraction === 'both'

      if (attractX && Number.isFinite(minX) && Number.isFinite(maxX)) {
        finalPos = {
          ...finalPos,
          x: Math.abs(finalPos.x - minX) <= Math.abs(maxX - finalPos.x) ? minX : maxX,
        }
      }

      if (attractY && Number.isFinite(minY) && Number.isFinite(maxY)) {
        finalPos = {
          ...finalPos,
          y: Math.abs(finalPos.y - minY) <= Math.abs(maxY - finalPos.y) ? minY : maxY,
        }
      }

      if (finalPos.x !== position.x || finalPos.y !== position.y) {
        setAnimating(true)
        setPosition(finalPos)
      }
    }

    onEnd?.(finalPos, event)
  }

  return (
    <div
      {...rest}
      ref={elRef}
      data-disabled={disabled ? '' : undefined}
      data-direction={direction}
      data-attraction={attraction}
      style={{
        ...style,
        zIndex,
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
      className={cn(getDragStyles({ fixed, disabled, animating }), className)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onClick={(event) => {
        if (sessionRef.current.moved) {
          sessionRef.current.moved = false
          event.preventDefault()
          return
        }
        onClick?.(event)
      }}
    >
      {children}
    </div>
  )
}
