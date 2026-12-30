import { useEffect, useImperativeHandle, useRef } from 'react'
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { useTheme } from '../../provider/varlet-provider'
import { cn } from '../../utils/cn'
import { getWatermarkStyles } from './watermark.styles'

export interface WatermarkHandle {
  /**
   * Redraws the watermark canvas tile and refreshes the overlay background image.
   */
  resize: () => void
}

export interface WatermarkFont {
  /** Text fill color. Defaults to a theme-aware translucent MD3 ink color. */
  color?: string
  /** Font size in pixels. @default 14 */
  fontSize?: number
  /** CSS font-variant. @default 'normal' */
  fontVariant?: string
  /** CSS font-weight. @default 'normal' */
  fontWeight?: string | number
  /** CSS font-style. @default 'normal' */
  fontStyle?: string
  /** CSS font-family. @default 'sans-serif' */
  fontFamily?: string
}

export interface WatermarkProps extends Omit<HTMLAttributes<HTMLDivElement>, 'content'> {
  /**
   * Watermark text string or array of lines.
   */
  content?: string | readonly string[]
  /**
   * Optional watermark image URL (takes precedence over `content` when provided).
   */
  image?: string
  /**
   * Width of a single watermark tile content box in pixels.
   * @default 120
   */
  width?: number
  /**
   * Height of a single watermark tile content box in pixels.
   * @default 64
   */
  height?: number
  /**
   * Rotation angle in degrees.
   * @default -22
   */
  rotate?: number
  /**
   * Horizontal and vertical spacing `[gapX, gapY]` between repeated watermarks in pixels.
   * @default [0, 0]
   */
  gap?: readonly [number, number]
  /**
   * Starting background offset `[offsetX, offsetY]` in pixels.
   */
  offset?: readonly [number, number]
  /**
   * Opacity of the watermark overlay layer (`0` to `1`).
   * @default 0.5
   */
  opacity?: number
  /**
   * CSS `z-index` of the watermark overlay layer.
   * @default 10
   */
  zIndex?: number
  /**
   * Covers the full viewport using `position: fixed` instead of the wrapper container.
   * @default false
   */
  fullscreen?: boolean
  /**
   * Typography options for text watermarks.
   */
  font?: WatermarkFont
  /**
   * Custom class name merged on the root container via `tailwind-merge`.
   */
  className?: string
  /**
   * Inline styles applied to the root container.
   */
  style?: CSSProperties
  /**
   * Protected content rendered beneath the watermark overlay.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered root element.
   */
  ref?: Ref<HTMLDivElement>
  /**
   * Imperative actions ref exposing `{ resize }`.
   */
  actionsRef?: Ref<WatermarkHandle>
}

/**
 * Canvas-based repeating watermark overlay supporting text, multi-line arrays, images, and dark mode.
 */
export function Watermark({
  content,
  image,
  width = 120,
  height = 64,
  rotate = -22,
  gap = [0, 0],
  offset,
  opacity = 0.5,
  zIndex = 10,
  fullscreen = false,
  font,
  className,
  style,
  children,
  ref,
  actionsRef,
  ...rest
}: WatermarkProps): ReactNode {
  const theme = useTheme()
  const styles = getWatermarkStyles({ fullscreen })
  const layerRef = useRef<HTMLDivElement | null>(null)
  const drawRef = useRef<(() => void) | null>(null)

  const gapX = gap[0]
  const gapY = gap[1]
  const offsetX = offset?.[0] ?? 0
  const offsetY = offset?.[1] ?? 0

  const fontSize = font?.fontSize ?? 14
  const fontVariant = font?.fontVariant ?? 'normal'
  const fontWeight = font?.fontWeight ?? 'normal'
  const fontStyle = font?.fontStyle ?? 'normal'
  const fontFamily = font?.fontFamily ?? 'sans-serif'
  const customFontColor = font?.color
  const contentKey: string =
    typeof content === 'string' ? content : Array.isArray(content) ? content.join('\n') : ''

  useEffect(() => {
    const layerEl = layerRef.current
    if (typeof document === 'undefined' || !layerEl) {
      return
    }

    const canvas = document.createElement('canvas')
    let cancelled = false

    const draw = (): void => {
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        return
      }

      const ratio = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1
      const tileWidth = Math.max(1, width + gapX)
      const tileHeight = Math.max(1, height + gapY)

      canvas.width = tileWidth * ratio
      canvas.height = tileHeight * ratio

      ctx.scale(ratio, ratio)
      ctx.translate(tileWidth / 2, tileHeight / 2)
      ctx.rotate((Math.PI / 180) * rotate)

      if (image) {
        const img = new Image()
        img.crossOrigin = 'anonymous'
        img.referrerPolicy = 'no-referrer'
        img.onload = () => {
          if (cancelled) {
            return
          }
          ctx.drawImage(img, -width / 2, -height / 2, width, height)
          layerEl.style.backgroundImage = `url(${canvas.toDataURL('image/png')})`
        }
        img.src = image
        return
      }

      if (contentKey) {
        const lines = contentKey.split('\n')
        const computedTokenColor =
          typeof window !== 'undefined'
            ? window.getComputedStyle(layerEl).getPropertyValue('--watermark-content-color').trim()
            : ''
        const resolvedColor =
          customFontColor ??
          (computedTokenColor ||
            (theme === 'dark' ? 'rgba(255, 255, 255, 0.25)' : 'rgba(0, 0, 0, 0.22)'))
        ctx.font = `${fontStyle} ${fontVariant} ${fontWeight} ${fontSize}px ${fontFamily}`
        ctx.fillStyle = resolvedColor
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'

        const lineHeight = fontSize * 1.4
        const startY = -((lines.length - 1) * lineHeight) / 2
        lines.forEach((line, index) => {
          ctx.fillText(line, 0, startY + index * lineHeight)
        })
        layerEl.style.backgroundImage = `url(${canvas.toDataURL('image/png')})`
      } else {
        layerEl.style.backgroundImage = ''
      }
    }

    draw()
    drawRef.current = draw

    return () => {
      cancelled = true
      drawRef.current = null
    }
  }, [
    contentKey,
    image,
    width,
    height,
    rotate,
    gapX,
    gapY,
    fontSize,
    fontVariant,
    fontWeight,
    fontStyle,
    fontFamily,
    customFontColor,
    theme,
  ])

  useImperativeHandle(actionsRef, () => ({
    resize: (): void => {
      drawRef.current?.()
    },
  }))

  const tileWidth = Math.max(1, width + gapX)
  const tileHeight = Math.max(1, height + gapY)

  const layerStyle: CSSProperties = {
    zIndex,
    opacity,
    backgroundSize: `${tileWidth}px ${tileHeight}px`,
    backgroundPosition: `${offsetX}px ${offsetY}px`,
  }

  return (
    <div {...rest} ref={ref} className={cn(styles.root, className)} style={style}>
      {children}
      <div
        ref={layerRef}
        aria-hidden="true"
        data-watermark-layer=""
        data-watermark-theme={theme}
        className={styles.layer}
        style={layerStyle}
      />
    </div>
  )
}
