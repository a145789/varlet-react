import { useEffect } from 'react'
import type { CSSProperties, HTMLAttributes, MouseEvent, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useHover } from '../../hooks/use-hover'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { toSizeUnit } from '../../utils/style'
import { getCardStyles } from './card.styles'
import type { CardFit, CardLayout, CardVariant } from './card.styles'

export type { CardFit, CardLayout, CardVariant }

export interface CardHoverable {
  /**
   * Disables the hover overlay effect.
   * @default false
   */
  disabled?: boolean
  /**
   * Custom CSS background color for the hover overlay layer.
   */
  color?: string
}

export interface CardClassNames {
  /**
   * Custom class name for the root card element.
   */
  root?: string
  /**
   * Custom class name for the card image element.
   */
  image?: string
  /**
   * Custom class name for the content container alongside the image.
   */
  container?: string
  /**
   * Custom class name for the flat title element.
   */
  title?: string
  /**
   * Custom class name for the flat subtitle element.
   */
  subtitle?: string
  /**
   * Custom class name for the flat description element.
   */
  description?: string
  /**
   * Custom class name for the flat extra footer slot.
   */
  extra?: string
  /**
   * Custom class name for the floating overlay container.
   */
  floatingOverlay?: string
  /**
   * Custom class name for the floating content region.
   */
  floatingContent?: string
  /**
   * Custom class name for the floating close button.
   */
  closeButton?: string
}

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'className'> {
  /**
   * Material Design 3 surface variant of the card.
   * @default 'elevated'
   */
  variant?: CardVariant
  /**
   * Card title rendered in flat mode.
   */
  title?: ReactNode
  /**
   * Card subtitle rendered below the title in flat mode.
   */
  subtitle?: ReactNode
  /**
   * Card description text rendered in flat mode.
   */
  description?: ReactNode
  /**
   * Optional cover image source URL.
   */
  src?: string
  /**
   * Alternative text for the cover image.
   */
  alt?: string
  /**
   * Custom height for the cover image (numeric values are suffixed with `px`).
   */
  imageHeight?: number | string
  /**
   * Custom width for the cover image (numeric values are suffixed with `px`).
   */
  imageWidth?: number | string
  /**
   * Object-fit mode for the cover image.
   * @default 'cover'
   */
  fit?: CardFit
  /**
   * Direction laying out the cover image and card content.
   * @default 'column'
   */
  layout?: CardLayout
  /**
   * Trailing footer content (e.g., action buttons) rendered in flat mode.
   */
  extra?: ReactNode
  /**
   * Enables the MD3 pointer/keyboard ripple effect on the card surface.
   * @default false
   */
  ripple?: boolean
  /**
   * Enables a hover overlay layer on the card surface, or configures `{ disabled, color }`.
   * @default false
   */
  hoverable?: boolean | CardHoverable
  /**
   * Controlled floating fullscreen overlay state.
   */
  floating?: boolean
  /**
   * Initial floating state when uncontrolled.
   * @default false
   */
  defaultFloating?: boolean
  /**
   * Callback fired when the floating state changes.
   */
  onFloatingChange?: (floating: boolean) => void
  /**
   * Transition duration in milliseconds for the floating overlay layer.
   * @default 250
   */
  floatingDuration?: number
  /**
   * Additional content rendered inside the floating overlay layer when floating is active.
   */
  floatingContent?: ReactNode
  /**
   * Elevation shadow level (`0`–`24`). Defaults to level `1` when `variant="elevated"`.
   */
  elevation?: boolean | number
  /**
   * Card body content or compound `Card.Header` / `Card.Body` / `Card.Footer` subcomponents.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root element via `tailwind-merge`.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: CardClassNames
  /**
   * Native React 19 ref to the rendered card root element.
   */
  ref?: Ref<HTMLDivElement>
}

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Native React 19 ref to the rendered header element.
   */
  ref?: Ref<HTMLDivElement>
}

export interface CardBodyProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Native React 19 ref to the rendered body element.
   */
  ref?: Ref<HTMLDivElement>
}

export interface CardFooterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Native React 19 ref to the rendered footer element.
   */
  ref?: Ref<HTMLDivElement>
}

function CloseIcon(): ReactNode {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

function CardHeader({ className, ref, children, ...rest }: CardHeaderProps): ReactNode {
  const styles = getCardStyles()
  return (
    <div {...rest} ref={ref} className={cn(styles.header, styles.headerBlock, className)}>
      {children}
    </div>
  )
}

function CardBody({ className, ref, children, ...rest }: CardBodyProps): ReactNode {
  const styles = getCardStyles()
  return (
    <div {...rest} ref={ref} className={cn(styles.body, className)}>
      {children}
    </div>
  )
}

function CardFooter({ className, ref, children, ...rest }: CardFooterProps): ReactNode {
  const styles = getCardStyles()
  return (
    <div {...rest} ref={ref} className={cn(styles.footer, className)}>
      {children}
    </div>
  )
}

function normalizeHoverable(hoverable: boolean | CardHoverable): {
  enabled: boolean
  color?: string
} {
  if (typeof hoverable === 'object' && hoverable !== null) {
    return {
      enabled: !hoverable.disabled,
      color: hoverable.color,
    }
  }
  return {
    enabled: hoverable,
    color: undefined,
  }
}

function CardFlat({
  variant = 'elevated',
  title,
  subtitle,
  description,
  src,
  alt = '',
  imageHeight,
  imageWidth,
  fit = 'cover',
  layout = 'column',
  extra,
  ripple = false,
  hoverable = false,
  floating,
  defaultFloating = false,
  onFloatingChange,
  floatingDuration = 250,
  floatingContent,
  elevation,
  children,
  className,
  classNames,
  onClick,
  ref,
  ...rest
}: CardProps): ReactNode {
  const [isFloating, setIsFloating] = useControllableState<boolean>({
    value: floating,
    defaultValue: defaultFloating,
    onChange: onFloatingChange,
  })
  const normalizedHoverable = normalizeHoverable(hoverable)
  const { ref: hoverRef, isHovered } = useHover({
    disabled: !normalizedHoverable.enabled,
  })
  const rippleRef = useRipple({ disabled: !ripple || isFloating })

  useEffect(() => {
    if (!isFloating || typeof document === 'undefined') {
      return
    }
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsFloating(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isFloating, setIsFloating])

  const styles = getCardStyles({
    variant,
    layout,
    fit,
    interactive: ripple || onClick !== undefined,
    hoverable: normalizedHoverable.enabled,
  })

  const elevationClass =
    elevation !== undefined
      ? formatElevation(elevation)
      : variant === 'elevated'
        ? formatElevation(true, 1)
        : undefined

  function setCardRef(node: HTMLDivElement | null): () => void {
    const cleanupRipple = rippleRef(node)
    const cleanupHover = normalizedHoverable.enabled ? hoverRef(node) : undefined
    let cleanupUserRef: (() => void) | void

    if (typeof ref === 'function') {
      cleanupUserRef = ref(node)
    } else if (ref != null) {
      ref.current = node
    }

    return () => {
      cleanupRipple()
      cleanupHover?.()
      if (typeof cleanupUserRef === 'function') {
        cleanupUserRef()
      } else if (ref != null && typeof ref !== 'function') {
        ref.current = null
      }
    }
  }

  function handleCloseFloating(event: MouseEvent<HTMLButtonElement>): void {
    event.stopPropagation()
    setIsFloating(false)
  }

  const resolvedImageWidth = toSizeUnit(imageWidth)
  const resolvedImageHeight = toSizeUnit(imageHeight)
  const imageStyle: CSSProperties | undefined =
    resolvedImageWidth !== undefined || resolvedImageHeight !== undefined
      ? {
          width: resolvedImageWidth,
          height: resolvedImageHeight,
        }
      : undefined

  const hasTitle = title !== undefined && title !== null && title !== false
  const hasSubtitle = subtitle !== undefined && subtitle !== null && subtitle !== false
  const hasDescription = description !== undefined && description !== null && description !== false
  const hasExtra = extra !== undefined && extra !== null && extra !== false
  const hasFlatMeta = hasTitle || hasSubtitle || hasDescription || hasExtra
  const hasFloatingContent =
    floatingContent !== undefined && floatingContent !== null && floatingContent !== false

  const flatContent = (
    <>
      {(hasTitle || hasSubtitle) && (
        <div className={styles.header}>
          {hasTitle && <div className={cn(styles.title, classNames?.title)}>{title}</div>}
          {hasSubtitle && (
            <div className={cn(styles.subtitle, classNames?.subtitle)}>{subtitle}</div>
          )}
        </div>
      )}
      {hasDescription && (
        <div className={cn(styles.description, classNames?.description)}>{description}</div>
      )}
      {children}
      {hasExtra && <div className={cn(styles.extra, classNames?.extra)}>{extra}</div>}
    </>
  )

  const cardInner = (
    <>
      {src !== undefined && (
        <img
          src={src}
          alt={alt}
          style={imageStyle}
          className={cn(styles.image, classNames?.image)}
        />
      )}
      {hasFlatMeta || src !== undefined ? (
        <div className={cn(styles.container, classNames?.container)}>{flatContent}</div>
      ) : (
        children
      )}
    </>
  )

  const showHoverOverlay = normalizedHoverable.enabled && !isFloating && isHovered
  const hoverOverlayStyle: CSSProperties | undefined =
    showHoverOverlay || normalizedHoverable.color !== undefined
      ? {
          ...(normalizedHoverable.color !== undefined
            ? { backgroundColor: normalizedHoverable.color }
            : undefined),
          opacity: showHoverOverlay ? 0.08 : 0,
        }
      : undefined

  const floatingOverlayStyle: CSSProperties = {
    transitionDuration: `${floatingDuration}ms`,
  }

  return (
    <div
      {...rest}
      ref={setCardRef}
      onClick={onClick}
      data-variant={variant}
      data-layout={layout}
      data-hoverable={normalizedHoverable.enabled ? '' : undefined}
      data-hovered={showHoverOverlay ? '' : undefined}
      data-floating={isFloating ? '' : undefined}
      className={cn(styles.root, elevationClass, classNames?.root, className)}
    >
      {cardInner}
      {normalizedHoverable.enabled && (
        <div
          aria-hidden="true"
          data-card-hover-overlay=""
          style={hoverOverlayStyle}
          className={styles.hoverOverlay}
        />
      )}
      {isFloating && (
        <div
          role="dialog"
          aria-modal="true"
          data-floating=""
          style={floatingOverlayStyle}
          className={cn(styles.floatingOverlay, classNames?.floatingOverlay)}
        >
          {src !== undefined && (
            <img
              src={src}
              alt={alt}
              style={imageStyle}
              className={cn(styles.image, classNames?.image)}
            />
          )}
          <div className={cn(styles.container, classNames?.container)}>
            {hasFlatMeta || src !== undefined ? flatContent : children}
            {hasFloatingContent && (
              <div
                data-floating-content=""
                style={{ transitionDuration: `${floatingDuration * 2}ms` }}
                className={cn(styles.floatingContent, classNames?.floatingContent)}
              >
                {floatingContent}
              </div>
            )}
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={handleCloseFloating}
            style={{ transitionDuration: `${floatingDuration * 2}ms` }}
            className={cn(styles.closeButton, classNames?.closeButton)}
          >
            <CloseIcon />
          </button>
        </div>
      )}
    </div>
  )
}

export interface CardComponent {
  (props: CardProps): ReactNode
  Header: (props: CardHeaderProps) => ReactNode
  Body: (props: CardBodyProps) => ReactNode
  Footer: (props: CardFooterProps) => ReactNode
}

export const Card: CardComponent = Object.assign(CardFlat, {
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
})
