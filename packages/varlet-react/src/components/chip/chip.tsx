import type { CSSProperties, HTMLAttributes, MouseEvent, ReactNode, Ref } from 'react'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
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
   * Enables the MD3 pointer/keyboard ripple effect (also enabled automatically when `onClick` is provided).
   * @default false
   */
  ripple?: boolean
  /**
   * Elevation shadow level (`0–24`) or boolean. `true` maps to level `1`.
   * @default false
   */
  elevation?: boolean | number | string
  /**
   * Custom CSS text color applied to the chip root.
   */
  textColor?: string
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
  ripple = false,
  elevation = false,
  textColor,
  onClose,
  startIcon,
  endIcon,
  disabled = false,
  onClick,
  children,
  className,
  style,
  ref,
  ...rest
}: ChipProps): ReactNode {
  const interactive = (ripple || onClick !== undefined) && !disabled
  const rippleRef = useRipple({ disabled: !interactive })
  const styles = getChipClasses({ variant, color, size, round, block, interactive, disabled })
  const elevationClass = formatElevation(elevation, 1)
  const mergedStyle: CSSProperties | undefined =
    textColor !== undefined || style !== undefined
      ? { ...style, ...(textColor !== undefined ? { color: textColor } : undefined) }
      : undefined

  function setChipRef(node: HTMLSpanElement | null): () => void {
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
      ref={setChipRef}
      onClick={disabled ? undefined : onClick}
      data-disabled={disabled ? '' : undefined}
      aria-disabled={disabled || undefined}
      style={mergedStyle}
      className={cn(styles.root, elevationClass, className)}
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
