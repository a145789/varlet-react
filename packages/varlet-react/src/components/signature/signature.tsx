import { useEffect, useImperativeHandle, useRef } from 'react'
import type {
  CSSProperties,
  HTMLAttributes,
  PointerEvent as ReactPointerEvent,
  ReactNode,
  Ref,
} from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { useFormContext } from '../form/form-context'
import { getSignatureStyles } from './signature.styles'

export interface SignatureClassNames {
  /**
   * Custom class name for the outer signature pad container.
   */
  root?: string
  /**
   * Custom class name for the underlying `<canvas>` element.
   */
  canvas?: string
}

export interface SignatureRef {
  /**
   * Exports the current signature as a data URL and triggers `onConfirm`.
   */
  confirm: () => string
  /**
   * Clears the canvas, restores `backgroundColor` if set, and triggers `onReset`.
   */
  reset: () => void
  /**
   * Returns the canvas image encoded as a data URL string.
   */
  getDataURL: (type?: string, quality?: number) => string
  /**
   * Returns whether nothing has been drawn since mount or the last reset.
   */
  isEmpty: () => boolean
}

export interface SignatureProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Stroke color used when drawing on the canvas.
   * Defaults to the computed text color (`currentColor`).
   */
  strokeColor?: string
  /**
   * Width of the drawn stroke in CSS pixels.
   * @default 2
   */
  lineWidth?: number
  /**
   * Optional background fill color applied to the canvas and exported image.
   */
  backgroundColor?: string
  /**
   * MIME type used by `confirm()` and default `getDataURL()` calls.
   * @default 'image/png'
   */
  dataUrlType?: string
  /**
   * Optional encoder quality (`0` to `1`) for lossy image MIME types.
   */
  dataUrlQuality?: number
  /**
   * Width of the signature pad container.
   * @default '100%'
   */
  width?: number | string
  /**
   * Height of the signature pad container.
   * @default 180
   */
  height?: number | string
  /**
   * Disables drawing interactions. Also inherited from parent `<Form disabled>`.
   * @default false
   */
  disabled?: boolean
  /**
   * Fired when the user starts a stroke.
   */
  onStart?: () => void
  /**
   * Fired continuously while the user draws a stroke.
   */
  onSigning?: () => void
  /**
   * Fired when the user finishes a stroke.
   */
  onEnd?: () => void
  /**
   * Fired when `confirm()` is called via the imperative ref.
   */
  onConfirm?: (dataUrl: string) => void
  /**
   * Fired when `reset()` is called via the imperative ref.
   */
  onReset?: () => void
  /**
   * Accessible label applied to the canvas element.
   * @default 'Signature pad'
   */
  'aria-label'?: string
  /**
   * Custom class name merged via `tailwind-merge` onto the root element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: SignatureClassNames
  /**
   * Inline styles applied to the root container.
   */
  style?: CSSProperties
  /**
   * Native React 19 imperative ref exposing `{ confirm, reset, getDataURL, isEmpty }`.
   */
  ref?: Ref<SignatureRef>
}

interface Point {
  x: number
  y: number
}

const DEFAULT_CANVAS_WIDTH = 300
const DEFAULT_CANVAS_HEIGHT = 180

function getSafeDataUrl(canvas: HTMLCanvasElement | null, type?: string, quality?: number): string {
  if (!canvas || typeof canvas.toDataURL !== 'function') {
    return ''
  }
  return canvas.toDataURL(type, quality)
}

/**
 * Resolves a CSS color expression (including `var(...)` chains) into a concrete
 * color value that `CanvasRenderingContext2D.strokeStyle` can consume.
 */
function resolveCanvasColor(value: string | undefined | null): string {
  const trimmed = value?.trim() ?? ''
  if (!trimmed) {
    return ''
  }
  if (
    !trimmed.includes('var(') ||
    typeof document === 'undefined' ||
    typeof window === 'undefined' ||
    !document.body
  ) {
    return trimmed
  }

  const probe = document.createElement('span')
  probe.style.position = 'absolute'
  probe.style.visibility = 'hidden'
  probe.style.pointerEvents = 'none'
  probe.style.color = trimmed
  document.body.appendChild(probe)
  try {
    return window.getComputedStyle(probe).color.trim()
  } finally {
    probe.remove()
  }
}

export function Signature({
  strokeColor,
  lineWidth = 2,
  backgroundColor,
  dataUrlType = 'image/png',
  dataUrlQuality,
  width = '100%',
  height = 180,
  disabled = false,
  onStart,
  onSigning,
  onEnd,
  onConfirm,
  onReset,
  'aria-label': ariaLabel = 'Signature pad',
  className,
  classNames,
  style,
  ref,
  ...rest
}: SignatureProps): ReactNode {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const drawingRef = useRef(false)
  const hasSignedRef = useRef(false)
  const activePointerIdRef = useRef<number | null>(null)
  const lastPointRef = useRef<Point | null>(null)
  const strokeColorRef = useRef('')
  const hasInitializedRef = useRef(false)
  const lastBgRef = useRef<string | undefined>(undefined)
  const formContext = useFormContext()

  const isDisabled = disabled || Boolean(formContext?.disabled)
  const styles = getSignatureStyles()

  function getContext(): CanvasRenderingContext2D | null {
    const canvas = canvasRef.current
    if (!canvas || typeof canvas.getContext !== 'function') {
      return null
    }
    return canvas.getContext('2d')
  }

  function fillBackground(
    ctx: CanvasRenderingContext2D,
    cssWidth: number,
    cssHeight: number,
  ): void {
    const resolvedBg = resolveCanvasColor(backgroundColor)
    if (!resolvedBg) {
      return
    }
    ctx.save()
    ctx.fillStyle = resolvedBg
    ctx.fillRect(0, 0, cssWidth, cssHeight)
    ctx.restore()
  }

  function resetCanvas(): void {
    const canvas = canvasRef.current
    const ctx = getContext()
    if (canvas && ctx) {
      const dpr = typeof window !== 'undefined' ? Math.max(1, window.devicePixelRatio || 1) : 1
      const cssWidth = canvas.width / dpr || DEFAULT_CANVAS_WIDTH
      const cssHeight = canvas.height / dpr || DEFAULT_CANVAS_HEIGHT
      ctx.clearRect(0, 0, cssWidth, cssHeight)
      fillBackground(ctx, cssWidth, cssHeight)
    }
    drawingRef.current = false
    activePointerIdRef.current = null
    lastPointRef.current = null
    hasSignedRef.current = false
    onReset?.()
  }

  function resolveStrokeColor(): string {
    if (strokeColor) {
      return resolveCanvasColor(strokeColor) || strokeColor
    }
    const canvas = canvasRef.current
    if (canvas && typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
      const computed = window.getComputedStyle(canvas)
      const computedColor = resolveCanvasColor(computed.color)
      if (computedColor) {
        return computedColor
      }
      const cssVariableColor = resolveCanvasColor(
        computed.getPropertyValue('--signature-stroke-color'),
      )
      if (cssVariableColor) {
        return cssVariableColor
      }
    }
    return 'CanvasText'
  }

  function getPoint(event: ReactPointerEvent<HTMLCanvasElement>): Point {
    const canvas = canvasRef.current
    if (!canvas) {
      return { x: 0, y: 0 }
    }
    const rect = canvas.getBoundingClientRect()
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLCanvasElement>): void {
    if (isDisabled || (event.button !== 0 && event.pointerType === 'mouse')) {
      return
    }

    const ctx = getContext()
    const point = getPoint(event)
    drawingRef.current = true
    activePointerIdRef.current = event.pointerId
    lastPointRef.current = point
    hasSignedRef.current = true

    if (typeof event.currentTarget.setPointerCapture === 'function') {
      try {
        event.currentTarget.setPointerCapture(event.pointerId)
      } catch {
        // Ignore pointer capture failures in synthetic test environments.
      }
    }

    if (ctx) {
      const resolvedColor = resolveStrokeColor()
      strokeColorRef.current = resolvedColor
      ctx.beginPath()
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.strokeStyle = resolvedColor
      ctx.lineWidth = lineWidth
      ctx.moveTo(point.x, point.y)
      ctx.lineTo(point.x + 0.01, point.y + 0.01)
      ctx.stroke()
    }

    onStart?.()
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLCanvasElement>): void {
    if (!drawingRef.current || activePointerIdRef.current !== event.pointerId) {
      return
    }

    const ctx = getContext()
    const point = getPoint(event)
    const prev = lastPointRef.current

    if (ctx && prev) {
      ctx.beginPath()
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.strokeStyle = strokeColorRef.current || resolveStrokeColor()
      ctx.lineWidth = lineWidth
      ctx.moveTo(prev.x, prev.y)
      ctx.lineTo(point.x, point.y)
      ctx.stroke()
    }

    lastPointRef.current = point
    onSigning?.()
  }

  function finishStroke(event: ReactPointerEvent<HTMLCanvasElement>): void {
    if (!drawingRef.current || activePointerIdRef.current !== event.pointerId) {
      return
    }

    if (typeof event.currentTarget.releasePointerCapture === 'function') {
      try {
        if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId)
        }
      } catch {
        // Ignore pointer capture release errors in synthetic environments.
      }
    }

    drawingRef.current = false
    activePointerIdRef.current = null
    lastPointRef.current = null
    onEnd?.()
  }

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) {
      return
    }

    function applyBackground(
      ctx: CanvasRenderingContext2D,
      cssWidth: number,
      cssHeight: number,
    ): void {
      const resolvedBg = resolveCanvasColor(backgroundColor)
      if (!resolvedBg) {
        return
      }
      ctx.save()
      ctx.fillStyle = resolvedBg
      ctx.fillRect(0, 0, cssWidth, cssHeight)
      ctx.restore()
    }

    function syncSize(preserveContent: boolean): void {
      if (!canvas || !root) {
        return
      }

      const rect = root.getBoundingClientRect()
      const cssWidth = Math.max(
        1,
        Math.round(rect.width || root.clientWidth || DEFAULT_CANVAS_WIDTH),
      )
      const cssHeight = Math.max(
        1,
        Math.round(rect.height || root.clientHeight || DEFAULT_CANVAS_HEIGHT),
      )
      const dpr = typeof window !== 'undefined' ? Math.max(1, window.devicePixelRatio || 1) : 1
      const nextWidth = Math.round(cssWidth * dpr)
      const nextHeight = Math.round(cssHeight * dpr)
      const sizeChanged = canvas.width !== nextWidth || canvas.height !== nextHeight
      const bgChanged = lastBgRef.current !== backgroundColor

      if (hasInitializedRef.current && !sizeChanged && !bgChanged) {
        return
      }

      let snapshot: HTMLCanvasElement | null = null
      if (preserveContent && hasSignedRef.current && canvas.width > 0 && canvas.height > 0) {
        snapshot = document.createElement('canvas')
        snapshot.width = canvas.width
        snapshot.height = canvas.height
        const snapshotCtx = snapshot.getContext('2d')
        snapshotCtx?.drawImage(canvas, 0, 0)
      }

      if (sizeChanged) {
        canvas.width = nextWidth
        canvas.height = nextHeight
      }

      if (typeof canvas.getContext !== 'function') {
        hasInitializedRef.current = true
        lastBgRef.current = backgroundColor
        return
      }
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        hasInitializedRef.current = true
        lastBgRef.current = backgroundColor
        return
      }

      if (typeof ctx.setTransform === 'function') {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      }

      if (!sizeChanged && bgChanged && typeof ctx.clearRect === 'function') {
        ctx.clearRect(0, 0, cssWidth, cssHeight)
      }

      applyBackground(ctx, cssWidth, cssHeight)
      if (snapshot && typeof ctx.drawImage === 'function') {
        ctx.drawImage(snapshot, 0, 0, cssWidth, cssHeight)
      }

      hasInitializedRef.current = true
      lastBgRef.current = backgroundColor
    }

    syncSize(hasInitializedRef.current)
    if (typeof ResizeObserver === 'undefined') {
      return
    }
    const observer = new ResizeObserver(() => {
      syncSize(true)
    })
    observer.observe(root)
    return () => {
      observer.disconnect()
    }
  }, [backgroundColor])

  useImperativeHandle(ref, () => ({
    confirm: (): string => {
      const url = getSafeDataUrl(canvasRef.current, dataUrlType, dataUrlQuality)
      onConfirm?.(url)
      return url
    },
    reset: (): void => {
      resetCanvas()
    },
    getDataURL: (type?: string, quality?: number): string => {
      return getSafeDataUrl(canvasRef.current, type ?? dataUrlType, quality ?? dataUrlQuality)
    },
    isEmpty: (): boolean => !hasSignedRef.current,
  }))

  const containerStyle: CSSProperties = {
    width: toSizeUnit(width),
    height: toSizeUnit(height),
    ...style,
  }

  return (
    <div
      {...rest}
      ref={rootRef}
      style={containerStyle}
      data-disabled={isDisabled ? '' : undefined}
      className={cn(styles.root, classNames?.root, className)}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={ariaLabel}
        aria-disabled={isDisabled || undefined}
        data-disabled={isDisabled ? '' : undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
        onPointerLeave={finishStroke}
        className={cn(styles.canvas, classNames?.canvas)}
      />
    </div>
  )
}
