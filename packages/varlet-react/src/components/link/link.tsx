import type { AnchorHTMLAttributes, CSSProperties, MouseEvent, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getLinkClasses } from './link.styles'
import type { LinkColor, LinkUnderline } from './link.styles'

export type { LinkColor, LinkUnderline }

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'color'> {
  /**
   * Semantic MD3 text color of the link.
   * @default 'primary'
   */
  color?: LinkColor
  /**
   * Controls when the link underline is displayed.
   * @default 'hover'
   */
  underline?: LinkUnderline
  /**
   * Disables link navigation and user interaction.
   * @default false
   */
  disabled?: boolean
  /**
   * Opens the link safely in a new tab (`target="_blank" rel="noopener noreferrer"`).
   * @default false
   */
  external?: boolean
  /**
   * Optional icon rendered before the link text.
   */
  startIcon?: ReactNode
  /**
   * Optional icon rendered after the link text.
   */
  endIcon?: ReactNode
  /**
   * Font size of the link text. Numbers are converted to `px`.
   */
  textSize?: number | string
  /**
   * Custom CSS text color (ignored while `disabled` is true).
   */
  textColor?: string
  /**
   * Destination URL.
   */
  href?: string
  /**
   * Link label content.
   */
  children?: ReactNode
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Native React 19 ref to the rendered anchor element.
   */
  ref?: Ref<HTMLAnchorElement>
}

/**
 * Semantic MD3 hyperlink with underline modes, external safety defaults, and icon slots.
 */
export function Link({
  color = 'primary',
  underline = 'hover',
  disabled = false,
  external = false,
  startIcon,
  endIcon,
  textSize,
  textColor,
  href,
  target,
  rel,
  tabIndex,
  onClick,
  children,
  className,
  style,
  ref,
  ...rest
}: LinkProps): ReactNode {
  const resolvedTarget = target ?? (external ? '_blank' : undefined)
  const resolvedRel = rel ?? (external ? 'noopener noreferrer' : undefined)
  const fontSize = toSizeUnit(textSize)
  const mergedStyle: CSSProperties | undefined =
    fontSize !== undefined || (!disabled && textColor !== undefined) || style !== undefined
      ? {
          ...style,
          ...(fontSize !== undefined ? { fontSize } : undefined),
          ...(!disabled && textColor !== undefined ? { color: textColor } : undefined),
        }
      : undefined

  function handleClick(event: MouseEvent<HTMLAnchorElement>): void {
    if (disabled) {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    onClick?.(event)
  }

  return (
    <a
      {...rest}
      ref={ref}
      href={disabled ? undefined : href}
      target={resolvedTarget}
      rel={resolvedRel}
      tabIndex={disabled ? -1 : tabIndex}
      aria-disabled={disabled ? 'true' : undefined}
      data-disabled={disabled ? '' : undefined}
      onClick={handleClick}
      style={mergedStyle}
      className={cn(getLinkClasses({ color, underline, disabled }), className)}
    >
      {startIcon !== undefined && startIcon !== null && (
        <span className="inline-flex shrink-0 items-center justify-center" aria-hidden="true">
          {startIcon}
        </span>
      )}
      {children}
      {endIcon !== undefined && endIcon !== null && (
        <span className="inline-flex shrink-0 items-center justify-center" aria-hidden="true">
          {endIcon}
        </span>
      )}
    </a>
  )
}
