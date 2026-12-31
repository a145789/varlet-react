import { Children, createContext, useContext, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, HTMLAttributes, ReactEventHandler, ReactNode, Ref } from 'react'
import { useInView } from '../../hooks/use-in-view'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getAvatarClasses, getAvatarGroupClasses, getAvatarImageClasses } from './avatar.styles'
import type { AvatarFit, AvatarPresetSize, AvatarSize } from './avatar.styles'

export type { AvatarFit, AvatarPresetSize, AvatarSize }

export interface AvatarGroupContextValue {
  /** Default avatar size cascaded to descendant `<Avatar />` elements. */
  size?: AvatarSize
}

const AvatarGroupContext = createContext<AvatarGroupContextValue | null>(null)

export interface AvatarProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'className' | 'color' | 'onError' | 'onLoad'
> {
  /**
   * Image source URL for the avatar.
   */
  src?: string
  /**
   * Alternative text for the avatar image (also used to derive a fallback initial when no children or fallback node is provided).
   */
  alt?: string
  /**
   * Avatar dimensions. Preset strings map to MD3 sizes (`mini`: 28px, `small`: 36px, `normal`: 48px, `large`: 64px).
   * @default 'normal'
   */
  size?: AvatarSize
  /**
   * Renders a circular avatar when `true`, or a rounded square when `false`.
   * @default true
   */
  round?: boolean
  /**
   * CSS `object-fit` mode applied to the rendered image.
   * @default 'cover'
   */
  fit?: AvatarFit
  /**
   * Defers image `src` loading until the avatar enters the viewport using `IntersectionObserver`.
   * @default false
   */
  lazy?: boolean
  /**
   * Adds a border ring around the avatar.
   * @default false
   */
  bordered?: boolean
  /**
   * Enlarges the avatar and shows a pointer cursor on hover.
   * @default false
   */
  hoverable?: boolean
  /**
   * Custom border color applied when `bordered` is enabled (or explicitly set).
   */
  borderColor?: string
  /**
   * Custom background color for text or fallback avatars.
   */
  color?: string
  /**
   * Fallback content displayed when `src` is omitted or fails to load (and `children` is absent).
   */
  fallback?: ReactNode
  /**
   * Text, icon, or custom content rendered inside the avatar when no image is shown.
   */
  children?: ReactNode
  /**
   * Event handler called when the avatar image fails to load.
   */
  onError?: ReactEventHandler<HTMLImageElement>
  /**
   * Event handler called when the avatar image finishes loading.
   */
  onLoad?: ReactEventHandler<HTMLImageElement>
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Native React 19 ref to the rendered avatar element.
   */
  ref?: Ref<HTMLDivElement>
}

export interface AvatarGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  /**
   * Default size applied to child `<Avatar />` items and the overflow counter.
   */
  size?: AvatarSize
  /**
   * Spacing offset between stacked avatars. Numbers are converted to `px`.
   * @default -10
   */
  offset?: number | string
  /**
   * Stacks avatars vertically instead of horizontally.
   * @default false
   */
  vertical?: boolean
  /**
   * Maximum number of avatars to display before collapsing extras into a `+N` overflow avatar.
   */
  max?: number
  /**
   * `<Avatar />` items rendered inside the group.
   */
  children?: ReactNode
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Native React 19 ref to the rendered group element.
   */
  ref?: Ref<HTMLDivElement>
}

function DefaultAvatarIcon(): ReactNode {
  return (
    <svg className="h-[55%] w-[55%]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5Zm0 2c-3.34 0-10 1.67-10 5v2h20v-2c0-3.33-6.66-5-10-5Z" />
    </svg>
  )
}

function isPresetSize(size: AvatarSize): size is AvatarPresetSize {
  return typeof size === 'string'
}

export function Avatar({
  src,
  alt,
  size,
  round = true,
  fit = 'cover',
  lazy = false,
  bordered = false,
  hoverable = false,
  borderColor,
  color,
  fallback,
  children,
  onError,
  onLoad,
  className,
  style,
  ref,
  ...rest
}: AvatarProps): ReactNode {
  const groupContext = useContext(AvatarGroupContext)
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const { ref: inViewRef, isInView } = useInView({ once: true })
  const avatarRef = useRef<HTMLDivElement | null>(null)
  const textRef = useRef<HTMLSpanElement | null>(null)

  const resolvedSize: AvatarSize = size ?? groupContext?.size ?? 'normal'
  const shouldLoadImage = !lazy || isInView
  const showImage = Boolean(src) && failedSrc !== src && shouldLoadImage
  const hasBorder = bordered || borderColor !== undefined

  useLayoutEffect(() => {
    const avatarEl = avatarRef.current
    const textEl = textRef.current
    if (!avatarEl || !textEl) {
      return
    }

    const updateScale = (): void => {
      const avatarWidth = avatarEl.clientWidth || avatarEl.offsetWidth
      const textWidth = textEl.offsetWidth
      const nextScale =
        avatarWidth > 0 && textWidth > 0 && textWidth > avatarWidth ? avatarWidth / textWidth : 1
      textEl.style.transform = nextScale === 1 ? '' : `scale(${nextScale})`
    }

    updateScale()

    if (typeof ResizeObserver === 'undefined') {
      return
    }

    const observer = new ResizeObserver(updateScale)
    observer.observe(avatarEl)
    observer.observe(textEl)
    return () => {
      observer.disconnect()
    }
  }, [showImage, children, fallback, alt, resolvedSize, hasBorder])

  function setAvatarRef(node: HTMLDivElement | null): () => void {
    avatarRef.current = node
    const cleanupInView = lazy ? inViewRef(node) : undefined
    let cleanupUserRef: (() => void) | void

    if (typeof ref === 'function') {
      cleanupUserRef = ref(node)
    } else if (ref != null) {
      ref.current = node
    }

    return () => {
      avatarRef.current = null
      cleanupInView?.()
      if (typeof cleanupUserRef === 'function') {
        cleanupUserRef()
      } else if (ref != null && typeof ref !== 'function') {
        ref.current = null
      }
    }
  }

  const sizeUnit = isPresetSize(resolvedSize) ? undefined : toSizeUnit(resolvedSize)

  const mergedStyle: CSSProperties | undefined =
    sizeUnit !== undefined ||
    color !== undefined ||
    borderColor !== undefined ||
    style !== undefined
      ? {
          ...(sizeUnit !== undefined
            ? { width: sizeUnit, height: sizeUnit, fontSize: `calc(${sizeUnit} * 0.4)` }
            : undefined),
          ...(color !== undefined ? { backgroundColor: color } : undefined),
          ...(borderColor !== undefined ? { borderColor } : undefined),
          ...style,
        }
      : undefined

  function handleError(event: Parameters<ReactEventHandler<HTMLImageElement>>[0]): void {
    setFailedSrc(src ?? null)
    onError?.(event)
  }

  function handleLoad(event: Parameters<ReactEventHandler<HTMLImageElement>>[0]): void {
    if (failedSrc !== null) {
      setFailedSrc(null)
    }
    onLoad?.(event)
  }

  const fallbackContent =
    children !== undefined && children !== null ? (
      <span
        ref={textRef}
        className="inline-flex items-center justify-center px-1 whitespace-nowrap"
      >
        {children}
      </span>
    ) : fallback !== undefined && fallback !== null ? (
      <span
        ref={textRef}
        className="inline-flex items-center justify-center px-1 whitespace-nowrap"
      >
        {fallback}
      </span>
    ) : alt ? (
      <span
        ref={textRef}
        className="inline-flex items-center justify-center px-1 whitespace-nowrap"
      >
        {alt.slice(0, 1).toUpperCase()}
      </span>
    ) : (
      <DefaultAvatarIcon />
    )

  return (
    <div
      {...rest}
      ref={setAvatarRef}
      style={mergedStyle}
      data-lazy={lazy ? '' : undefined}
      className={cn(
        getAvatarClasses({
          size: isPresetSize(resolvedSize) ? resolvedSize : undefined,
          round,
          bordered: hasBorder,
          hoverable,
        }),
        className,
      )}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt ?? ''}
          onError={handleError}
          onLoad={handleLoad}
          className={getAvatarImageClasses(fit)}
        />
      ) : (
        fallbackContent
      )}
    </div>
  )
}

export function AvatarGroup({
  size,
  offset = -10,
  vertical = false,
  max,
  children,
  className,
  ref,
  ...rest
}: AvatarGroupProps): ReactNode {
  const items = Children.toArray(children)
  const hasOverflow = max !== undefined && max >= 0 && items.length > max
  const visibleItems = hasOverflow ? items.slice(0, max) : items
  const overflowCount = hasOverflow ? items.length - max : 0
  const offsetUnit = toSizeUnit(offset) ?? '-10px'

  function getItemStyle(index: number): CSSProperties | undefined {
    if (index === 0) {
      return undefined
    }
    return vertical ? { marginTop: offsetUnit } : { marginLeft: offsetUnit }
  }

  return (
    <AvatarGroupContext value={{ size }}>
      <div
        {...rest}
        ref={ref}
        data-vertical={vertical ? '' : undefined}
        className={cn(getAvatarGroupClasses(vertical), className)}
      >
        {visibleItems.map((child, index) => (
          <div key={index} className="inline-flex shrink-0" style={getItemStyle(index)}>
            {child}
          </div>
        ))}
        {hasOverflow && (
          <div className="inline-flex shrink-0" style={getItemStyle(visibleItems.length)}>
            <Avatar size={size} className="bg-surface-container-high text-on-surface-variant">
              {`+${overflowCount}`}
            </Avatar>
          </div>
        )}
      </div>
    </AvatarGroupContext>
  )
}
