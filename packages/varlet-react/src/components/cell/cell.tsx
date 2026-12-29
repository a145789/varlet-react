import type {
  CSSProperties,
  HTMLAttributes,
  MouseEvent,
  MouseEventHandler,
  ReactNode,
  Ref,
} from 'react'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getCellStyles } from './cell.styles'

export interface CellClassNames {
  /**
   * Custom class name for the root cell container.
   */
  root?: string
  /**
   * Custom class name for the leading icon slot.
   */
  icon?: string
  /**
   * Custom class name for the main content wrapper containing title, children, and description.
   */
  content?: string
  /**
   * Custom class name for the title element.
   */
  title?: string
  /**
   * Custom class name for the description element.
   */
  description?: string
  /**
   * Custom class name for the trailing extra slot.
   */
  extra?: string
}

export interface CellProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title' | 'className' | 'onClick'
> {
  /**
   * Primary title text or node displayed in the cell.
   */
  title?: ReactNode
  /**
   * Secondary description text or node displayed below the title.
   */
  description?: ReactNode
  /**
   * Optional leading icon or element rendered before the content.
   */
  icon?: ReactNode
  /**
   * Optional trailing content or action rendered at the end of the cell.
   */
  extra?: ReactNode
  /**
   * Displays a hairline bottom divider.
   * @default false
   */
  border?: boolean
  /**
   * Horizontal inset offset for the bottom divider line (in pixels when numeric).
   */
  borderOffset?: number | string
  /**
   * Enables the MD3 pointer/keyboard ripple effect when not disabled.
   * @default false
   */
  ripple?: boolean
  /**
   * Applies interactive cursor and hover styling.
   * @default false
   */
  clickable?: boolean
  /**
   * Disables interaction, ripple, and applies muted disabled styling.
   * @default false
   */
  disabled?: boolean
  /**
   * Click event handler for the cell root element. Ignored when `disabled` is true.
   */
  onClick?: MouseEventHandler<HTMLDivElement>
  /**
   * Custom content rendered inside the main content area.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root element via `tailwind-merge`.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: CellClassNames
  /**
   * Native React 19 ref to the rendered cell root element.
   */
  ref?: Ref<HTMLDivElement>
}

export function Cell({
  title,
  description,
  icon,
  extra,
  border = false,
  borderOffset,
  ripple = false,
  clickable = false,
  disabled = false,
  onClick,
  children,
  className,
  classNames,
  style,
  ref,
  ...rest
}: CellProps): ReactNode {
  const rippleRef = useRipple({ disabled: !ripple || disabled })
  const styles = getCellStyles({ border, clickable: clickable && !disabled, disabled })

  const resolvedOffset = toSizeUnit(borderOffset)
  const mergedStyle: CSSProperties | undefined =
    resolvedOffset !== undefined
      ? ({
          '--var-cell-border-offset': resolvedOffset,
          ...style,
        } as CSSProperties)
      : style

  function setCellRef(node: HTMLDivElement | null): () => void {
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

  function handleClick(event: MouseEvent<HTMLDivElement>): void {
    if (disabled) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  const hasIcon = icon !== undefined && icon !== null && icon !== false
  const hasTitle = title !== undefined && title !== null && title !== false
  const hasDescription = description !== undefined && description !== null && description !== false
  const hasExtra = extra !== undefined && extra !== null && extra !== false

  return (
    <div
      {...rest}
      ref={setCellRef}
      style={mergedStyle}
      data-border={border ? '' : undefined}
      data-clickable={clickable && !disabled ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      aria-disabled={disabled || undefined}
      onClick={onClick || disabled ? handleClick : undefined}
      className={cn(styles.root, classNames?.root, className)}
    >
      {hasIcon && <div className={cn(styles.icon, classNames?.icon)}>{icon}</div>}
      <div className={cn(styles.content, classNames?.content)}>
        {hasTitle && <div className={cn(styles.title, classNames?.title)}>{title}</div>}
        {children}
        {hasDescription && (
          <div className={cn(styles.description, classNames?.description)}>{description}</div>
        )}
      </div>
      {hasExtra && <div className={cn(styles.extra, classNames?.extra)}>{extra}</div>}
    </div>
  )
}
