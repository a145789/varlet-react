import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation, toSizeUnit } from '../../utils/style'
import { getCardStyles } from './card.styles'
import type { CardFit, CardLayout, CardVariant } from './card.styles'

export type { CardFit, CardLayout, CardVariant }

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

function CardHeader({ className, ref, children, ...rest }: CardHeaderProps): ReactNode {
  const styles = getCardStyles()
  return (
    <div {...rest} ref={ref} className={cn(styles.header, className)}>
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
  elevation,
  children,
  className,
  classNames,
  onClick,
  ref,
  ...rest
}: CardProps): ReactNode {
  const rippleRef = useRipple({ disabled: !ripple })
  const styles = getCardStyles({
    variant,
    layout,
    fit,
    interactive: ripple || onClick !== undefined,
  })

  const elevationClass =
    elevation !== undefined
      ? formatElevation(elevation)
      : variant === 'elevated'
        ? formatElevation(true, 1)
        : undefined

  function setCardRef(node: HTMLDivElement | null): () => void {
    const cleanupRipple = rippleRef(node)
    let cleanupUserRef: (() => void) | void

    if (typeof ref === 'function') {
      cleanupUserRef = ref(node)
    } else if (ref != null) {
      ref.current = node
    }

    return () => {
      cleanupRipple()
      if (typeof cleanupUserRef === 'function') {
        cleanupUserRef()
      } else if (ref != null && typeof ref !== 'function') {
        ref.current = null
      }
    }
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

  return (
    <div
      {...rest}
      ref={setCardRef}
      onClick={onClick}
      data-variant={variant}
      data-layout={layout}
      className={cn(styles.root, elevationClass, classNames?.root, className)}
    >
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
