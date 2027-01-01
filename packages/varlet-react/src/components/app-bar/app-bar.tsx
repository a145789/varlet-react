import { useRef } from 'react'
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { getAppBarStyles } from './app-bar.styles'
import type { AppBarPresetColor, AppBarSize, AppBarTitlePosition } from './app-bar.styles'

export type { AppBarPresetColor, AppBarSize, AppBarTitlePosition }

export interface AppBarClassNames {
  /**
   * Custom class name for the root `<header>` element.
   */
  root?: string
  /**
   * Custom class name for the left action container.
   */
  left?: string
  /**
   * Custom class name for the title element.
   */
  title?: string
  /**
   * Custom class name for the right action container.
   */
  right?: string
  /**
   * Custom class name for the extension content wrapper rendered below the toolbar.
   */
  content?: string
  /**
   * Custom class name for the placeholder spacer rendered when `fixed` and `placeholder` are enabled.
   */
  placeholder?: string
}

export interface AppBarProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'title' | 'color' | 'className'
> {
  /**
   * Heading text or node displayed in the toolbar.
   */
  title?: ReactNode
  /**
   * Horizontal alignment of the title within the toolbar.
   * @default 'left'
   */
  titlePosition?: AppBarTitlePosition
  /**
   * Height size preset of the toolbar (`'normal'` = `54px`, `'large'` = `64px`).
   * @default 'normal'
   */
  size?: AppBarSize
  /**
   * Slot rendered on the leading (left) side of the toolbar.
   */
  left?: ReactNode
  /**
   * Slot rendered on the trailing (right) side of the toolbar.
   */
  right?: ReactNode
  /**
   * Background color preset (`'default' | 'primary' | 'surface'`) or any CSS color string.
   * @default 'primary'
   */
  color?: AppBarPresetColor | (string & {})
  /**
   * Custom CSS text color applied to the app bar.
   */
  textColor?: string
  /**
   * Background image URL rendered across the app bar with `cover` sizing.
   */
  image?: string
  /**
   * CSS linear-gradient value layered over `image` (e.g. `'to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.2)'`).
   */
  imageLinearGradient?: string
  /**
   * Renders a bottom hairline border using the MD3 `outline-variant` token.
   * @default false
   */
  border?: boolean
  /**
   * Renders a spacer element matching the app bar height when `fixed` is `true`.
   * @default false
   */
  placeholder?: boolean
  /**
   * Elevation shadow level. `true` maps to level `3`.
   * @default true
   */
  elevation?: boolean | number
  /**
   * Applies rounded corners to the app bar.
   * @default false
   */
  round?: boolean
  /**
   * Fixes the app bar to the top of the viewport.
   * @default false
   */
  fixed?: boolean
  /**
   * Makes the app bar stick to the top of its scrolling container.
   * @default false
   */
  sticky?: boolean
  /**
   * Adds top safe-area inset padding (`env(safe-area-inset-top)`).
   * @default false
   */
  safeAreaTop?: boolean
  /**
   * Custom `z-index` applied when provided.
   */
  zIndex?: number
  /**
   * Optional extension content rendered below the toolbar row.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: AppBarClassNames
  /**
   * Native React 19 ref to the rendered `<header>` element.
   */
  ref?: Ref<HTMLElement>
}

function isPresetColor(color: string): color is AppBarPresetColor {
  return color === 'default' || color === 'primary' || color === 'surface'
}

export function AppBar({
  title,
  titlePosition = 'left',
  size = 'normal',
  left,
  right,
  color = 'primary',
  textColor,
  image,
  imageLinearGradient,
  border = false,
  placeholder = false,
  elevation = true,
  round = false,
  fixed = false,
  sticky = false,
  safeAreaTop = false,
  zIndex,
  children,
  className,
  classNames,
  style,
  ref,
  ...rest
}: AppBarProps): ReactNode {
  const headerRef = useRef<HTMLElement | null>(null)
  const placeholderRef = useRef<HTMLDivElement | null>(null)

  const colorVariant = isPresetColor(color) ? color : 'custom'
  const styles = getAppBarStyles({
    size,
    color: colorVariant,
    titlePosition,
    round,
    fixed,
    sticky,
    safeAreaTop,
    border,
  })
  const elevationClass = formatElevation(elevation, 3)

  const hasImage = image !== undefined && image !== ''
  const backgroundImage = hasImage
    ? `${imageLinearGradient ? `linear-gradient(${imageLinearGradient}), ` : ''}url(${image})`
    : undefined

  const mergedStyle: CSSProperties = {
    ...style,
    ...(hasImage
      ? {
          backgroundImage,
          backgroundPosition: 'center center',
          backgroundSize: 'cover',
        }
      : colorVariant === 'custom'
        ? { background: color }
        : undefined),
    ...(textColor !== undefined ? { color: textColor } : undefined),
    ...(zIndex !== undefined ? { zIndex } : undefined),
  }

  const hasLeft = left !== undefined && left !== null && left !== false
  const hasTitle = title !== undefined && title !== null && title !== false && title !== ''
  const hasRight = right !== undefined && right !== null && right !== false
  const hasChildren = children !== undefined && children !== null && children !== false
  const showPlaceholder = fixed && placeholder

  function syncPlaceholderHeight(): void {
    const headerEl = headerRef.current
    const placeholderEl = placeholderRef.current
    if (!headerEl || !placeholderEl) {
      return
    }
    const measuredHeight = headerEl.getBoundingClientRect().height || headerEl.offsetHeight
    if (measuredHeight > 0) {
      placeholderEl.style.height = `${measuredHeight}px`
    }
  }

  function setHeaderRef(node: HTMLElement | null): () => void {
    headerRef.current = node
    let cleanupUserRef: (() => void) | void

    if (typeof ref === 'function') {
      cleanupUserRef = ref(node)
    } else if (ref != null) {
      ref.current = node
    }

    let resizeObserver: ResizeObserver | null = null
    if (node && showPlaceholder) {
      syncPlaceholderHeight()
      window.addEventListener('resize', syncPlaceholderHeight)
      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(syncPlaceholderHeight)
        resizeObserver.observe(node)
      }
    }

    return () => {
      if (showPlaceholder) {
        window.removeEventListener('resize', syncPlaceholderHeight)
      }
      resizeObserver?.disconnect()
      headerRef.current = null
      if (typeof cleanupUserRef === 'function') {
        cleanupUserRef()
      } else if (ref != null && typeof ref !== 'function') {
        ref.current = null
      }
    }
  }

  const headerNode = (
    <header
      {...rest}
      ref={setHeaderRef}
      style={Object.keys(mergedStyle).length > 0 ? mergedStyle : undefined}
      data-title-position={titlePosition}
      data-size={size}
      data-fixed={fixed ? '' : undefined}
      data-sticky={sticky ? '' : undefined}
      data-round={round ? '' : undefined}
      data-border={border ? '' : undefined}
      className={cn(styles.root, elevationClass, classNames?.root, className)}
    >
      <div className={styles.toolbar}>
        {hasLeft && <div className={cn(styles.left, classNames?.left)}>{left}</div>}
        {hasTitle && <div className={cn(styles.title, classNames?.title)}>{title}</div>}
        {hasRight && <div className={cn(styles.right, classNames?.right)}>{right}</div>}
      </div>
      {hasChildren && <div className={cn(styles.content, classNames?.content)}>{children}</div>}
    </header>
  )

  if (!showPlaceholder) {
    return headerNode
  }

  return (
    <>
      {headerNode}
      <div
        ref={placeholderRef}
        aria-hidden="true"
        data-placeholder=""
        style={{ height: size === 'large' ? '64px' : '54px' }}
        className={cn(styles.placeholder, classNames?.placeholder)}
      />
    </>
  )
}
