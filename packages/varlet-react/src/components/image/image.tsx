import { useState } from 'react'
import type { CSSProperties, ImgHTMLAttributes, ReactEventHandler, ReactNode, Ref } from 'react'
import { useInView } from '../../hooks/use-in-view'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getImageStyles } from './image.styles'
import type { ImageFit } from './image.styles'

export type { ImageFit }

export interface ImageClassNames {
  /**
   * Custom class name for the root wrapper container.
   */
  root?: string
  /**
   * Custom class name for the inner `<img>` element.
   */
  img?: string
}

export interface ImageProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'alt' | 'width' | 'height' | 'className' | 'onLoad' | 'onError' | 'loading'
> {
  /**
   * Source URL of the image.
   */
  src?: string
  /**
   * Alternative text describing the image.
   */
  alt?: string
  /**
   * Width of the image container. Numbers are converted to `px`.
   */
  width?: number | string
  /**
   * Height of the image container. Numbers are converted to `px`.
   */
  height?: number | string
  /**
   * Border radius of the image container. Numbers are converted to `px`.
   */
  radius?: number | string
  /**
   * CSS `object-fit` mode applied to the image.
   * @default 'fill'
   */
  fit?: ImageFit
  /**
   * CSS `object-position` applied to the image.
   * @default '50% 50%'
   */
  position?: string
  /**
   * Defers image loading using native `loading="lazy"` and `useInView`.
   * @default false
   */
  lazy?: boolean
  /**
   * Enables the MD3 ripple effect on the image container.
   * @default false
   */
  ripple?: boolean
  /**
   * Renders the container as a block element when `true`, or inline-block when `false`.
   * @default true
   */
  block?: boolean
  /**
   * Placeholder content rendered while the image is loading.
   */
  loadingSlot?: ReactNode
  /**
   * Fallback content rendered when the image fails to load or `src` is empty.
   */
  errorSlot?: ReactNode
  /**
   * Callback fired when the image finishes loading.
   */
  onLoad?: ReactEventHandler<HTMLImageElement>
  /**
   * Callback fired when the image fails to load.
   */
  onError?: ReactEventHandler<HTMLImageElement>
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: ImageClassNames
  /**
   * Native React 19 ref to the inner `<img>` element.
   */
  ref?: Ref<HTMLImageElement>
}

export function Image({
  src,
  alt = '',
  width,
  height,
  radius,
  fit = 'fill',
  position = '50% 50%',
  lazy = false,
  ripple = false,
  block = true,
  loadingSlot,
  errorSlot,
  onLoad,
  onError,
  className,
  classNames,
  style,
  ref,
  ...rest
}: ImageProps): ReactNode {
  const { ref: inViewRef, isInView } = useInView()
  const rippleRef = useRipple({ disabled: !ripple })
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
  const [errorSrc, setErrorSrc] = useState<string | null>(null)

  const shouldLoad = Boolean(src) && (!lazy || isInView)
  const hasError = Boolean(src) && errorSrc === src
  const isLoaded = Boolean(src) && loadedSrc === src

  const showError = Boolean(errorSlot) && (hasError || !src)
  const showLoading = Boolean(loadingSlot) && !showError && (!shouldLoad || !isLoaded)
  const showImg = shouldLoad && !showError

  const styles = getImageStyles({
    block,
    fit,
    loadingHidden: showLoading,
  })

  const widthUnit = toSizeUnit(width)
  const heightUnit = toSizeUnit(height)
  const radiusUnit = toSizeUnit(radius)

  const rootStyle: CSSProperties | undefined =
    widthUnit !== undefined ||
    heightUnit !== undefined ||
    radiusUnit !== undefined ||
    style !== undefined
      ? {
          ...(widthUnit !== undefined ? { width: widthUnit } : undefined),
          ...(heightUnit !== undefined ? { height: heightUnit } : undefined),
          ...(radiusUnit !== undefined ? { borderRadius: radiusUnit } : undefined),
          ...style,
        }
      : undefined

  function rootRef(el: HTMLDivElement | null): () => void {
    const cleanupInView = lazy ? inViewRef(el) : undefined
    const cleanupRipple = rippleRef(el)
    return () => {
      cleanupInView?.()
      cleanupRipple()
    }
  }

  function handleLoad(event: Parameters<ReactEventHandler<HTMLImageElement>>[0]): void {
    setLoadedSrc(src ?? null)
    if (errorSrc === src) {
      setErrorSrc(null)
    }
    onLoad?.(event)
  }

  function handleError(event: Parameters<ReactEventHandler<HTMLImageElement>>[0]): void {
    setErrorSrc(src ?? null)
    onError?.(event)
  }

  return (
    <div
      ref={rootRef}
      style={rootStyle}
      data-loading={showLoading ? '' : undefined}
      data-error={hasError ? '' : undefined}
      className={cn(styles.root, classNames?.root, className)}
    >
      {showImg && (
        <img
          {...rest}
          ref={ref}
          src={src}
          alt={alt}
          loading={lazy ? 'lazy' : undefined}
          style={{ objectPosition: position }}
          onLoad={handleLoad}
          onError={handleError}
          className={cn(
            styles.img,
            loadingSlot !== undefined && 'transition-opacity duration-200',
            classNames?.img,
          )}
        />
      )}
      {showLoading && <div className={styles.slotOverlay}>{loadingSlot}</div>}
      {showError && <div className={styles.slotOverlay}>{errorSlot}</div>}
    </div>
  )
}
