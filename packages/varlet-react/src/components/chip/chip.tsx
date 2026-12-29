import type { HTMLAttributes, MouseEvent, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getChipClasses } from './chip.styles'
import type { ChipColor, ChipSize, ChipVariant } from './chip.styles'

export type { ChipColor, ChipSize, ChipVariant }

export interface ChipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'className' | 'color'> {
  /**
   * Visual variant following Material Design 3 chip styles.
   * @default 'filled'
   */
  variant?: ChipVariant
  /**
   * Semantic color token from the unified 6-color palette.
   * @default 'default'
   */
  color?: ChipColor
  /**
   * Chip height, padding, and typography size.
   * @default 'normal'
   */
  size?: ChipSize
  /**
   * Renders pill-shaped rounded corners when `true`, or subtle rounded corners when `false`.
   * @default true
   */
  round?: boolean
  /**
   * Whether the chip expands to fill its container width.
   * @default false
   */
  block?: boolean
  /**
   * Renders an inline SVG remove button inside the chip.
   * @default false
   */
  closable?: boolean
  /**
   * Callback fired when the close button is clicked.
   */
  onClose?: (e: MouseEvent<HTMLButtonElement>) => void
  /**
   * Optional icon or element rendered before the label.
   */
  startIcon?: ReactNode
  /**
   * Optional icon or element rendered after the label (before the close button).
   */
  endIcon?: ReactNode
  /**
   * Disables chip interactions and dims its appearance.
   * @default false
   */
  disabled?: boolean
  /**
   * Chip label content.
   */
  children?: ReactNode
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Native React 19 ref to the rendered span element.
   */
  ref?: Ref<HTMLSpanElement>
}

function ChipCloseIcon(): ReactNode {
  return (
    <svg className="h-[1em] w-[1em]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M18 6L6 18M6 6l12 12"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Chip({
  variant = 'filled',
  color = 'default',
  size = 'normal',
  round = true,
  block = false,
  closable = false,
  onClose,
  startIcon,
  endIcon,
  disabled = false,
  children,
  className,
  ref,
  ...rest
}: ChipProps): ReactNode {
  const styles = getChipClasses({ variant, color, size, round, block, disabled })

  function handleClose(e: MouseEvent<HTMLButtonElement>): void {
    if (disabled) {
      e.preventDefault()
      return
    }
    e.stopPropagation()
    onClose?.(e)
  }

  return (
    <span
      {...rest}
      ref={ref}
      data-disabled={disabled ? '' : undefined}
      aria-disabled={disabled || undefined}
      className={cn(styles.root, className)}
    >
      {startIcon}
      {children}
      {endIcon}
      {closable && (
        <button
          type="button"
          aria-label="Remove"
          disabled={disabled}
          onClick={handleClose}
          className={styles.closeButton}
        >
          <ChipCloseIcon />
        </button>
      )}
    </span>
  )
}
