import { createContext, useContext } from 'react'
import type { HTMLAttributes, LiHTMLAttributes, MouseEvent, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getBreadcrumbsStyles } from './breadcrumbs.styles'

interface BreadcrumbsContextValue {
  separator: ReactNode
}

const BreadcrumbsContext = createContext<BreadcrumbsContextValue>({
  separator: '/',
})

export interface BreadcrumbsClassNames {
  /** Custom class name for the inner `<ol>` list element. */
  list?: string
}

export interface BreadcrumbsProps extends Omit<HTMLAttributes<HTMLElement>, 'className'> {
  /**
   * Default separator rendered between breadcrumb items.
   * Can be overridden per `<Breadcrumb />`.
   * @default '/'
   */
  separator?: ReactNode
  /**
   * Accessible label for the `<nav>` landmark.
   * @default 'Breadcrumb'
   */
  ariaLabel?: string
  /**
   * Custom class name for the `<nav>` root element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: BreadcrumbsClassNames
  /**
   * `<Breadcrumb />` items.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the `<nav>` element.
   */
  ref?: Ref<HTMLElement>
}

/**
 * Accessible navigation trail rendered as `<nav aria-label="Breadcrumb"><ol>`.
 */
export function Breadcrumbs({
  separator = '/',
  ariaLabel = 'Breadcrumb',
  className,
  classNames,
  children,
  ref,
  ...rest
}: BreadcrumbsProps): ReactNode {
  const styles = getBreadcrumbsStyles()
  const contextValue: BreadcrumbsContextValue = { separator }

  return (
    <BreadcrumbsContext value={contextValue}>
      <nav
        {...rest}
        ref={ref}
        aria-label={rest['aria-label'] ?? ariaLabel}
        className={cn(styles.nav, className)}
      >
        <ol className={cn(styles.list, classNames?.list)}>{children}</ol>
      </nav>
    </BreadcrumbsContext>
  )
}

export interface BreadcrumbClassNames {
  /** Custom class name for the item content element. */
  content?: string
  /** Custom class name for the separator element. */
  separator?: string
}

export interface BreadcrumbProps extends Omit<
  LiHTMLAttributes<HTMLLIElement>,
  'className' | 'onClick'
> {
  /**
   * Custom separator overriding the parent `<Breadcrumbs separator>` value.
   */
  separator?: ReactNode
  /**
   * Optional link destination. Renders an `<a>` when provided and not disabled/current.
   */
  href?: string
  /**
   * Marks this breadcrumb as the current page (`aria-current="page"`).
   * @default false
   */
  current?: boolean
  /**
   * Disables click interaction and applies disabled styling.
   * @default false
   */
  disabled?: boolean
  /**
   * Click handler fired when the breadcrumb is interactive (not disabled and not current).
   */
  onClick?: (event: MouseEvent<HTMLElement>) => void
  /**
   * Custom class name for the `<li>` element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: BreadcrumbClassNames
  /**
   * Breadcrumb label content.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the `<li>` element.
   */
  ref?: Ref<HTMLLIElement>
}

/**
 * Individual item inside `<Breadcrumbs />`.
 * Automatically hides its trailing separator when it is the last child.
 */
export function Breadcrumb({
  separator,
  href,
  current = false,
  disabled = false,
  onClick,
  className,
  classNames,
  children,
  ref,
  ...rest
}: BreadcrumbProps): ReactNode {
  const { separator: parentSeparator } = useContext(BreadcrumbsContext)
  const styles = getBreadcrumbsStyles()
  const resolvedSeparator = separator !== undefined ? separator : parentSeparator
  const isInteractive = !disabled && !current && (Boolean(href) || Boolean(onClick))

  const handleClick = (event: MouseEvent<HTMLElement>): void => {
    if (disabled || current) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  const contentClass = cn(
    styles.content,
    disabled ? styles.disabled : current ? styles.current : isInteractive ? styles.link : undefined,
    classNames?.content,
  )

  let node: ReactNode
  if (href && !disabled && !current) {
    node = (
      <a href={href} className={contentClass} onClick={handleClick}>
        {children}
      </a>
    )
  } else if (onClick && !disabled && !current) {
    node = (
      <button type="button" className={contentClass} onClick={handleClick}>
        {children}
      </button>
    )
  } else {
    node = (
      <span
        className={contentClass}
        aria-current={current ? 'page' : undefined}
        aria-disabled={disabled ? 'true' : undefined}
      >
        {children}
      </span>
    )
  }

  return (
    <li
      {...rest}
      ref={ref}
      data-disabled={disabled ? '' : undefined}
      data-current={current ? '' : undefined}
      className={cn(styles.item, className)}
    >
      {node}
      <span
        data-slot="separator"
        aria-hidden="true"
        className={cn(styles.separator, classNames?.separator)}
      >
        {resolvedSeparator}
      </span>
    </li>
  )
}
