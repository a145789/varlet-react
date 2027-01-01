import type {
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  Ref,
} from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { useFormContext } from '../form/form-context'
import { getRateStyles, resolveRateColorClass } from './rate.styles'
import type { RateSemanticColor, RateSlots } from './rate.styles'

export type { RateSemanticColor }

export type RateColor = RateSemanticColor | (string & {})

export interface RateClassNames {
  /**
   * Custom class name for the outer rating container.
   */
  root?: string
  /**
   * Custom class name for each individual star item wrapper.
   */
  item?: string
  /**
   * Custom class name for the icon element.
   */
  icon?: string
}

export interface RateProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange' | 'color' | 'children'
> {
  /**
   * Total number of rating items.
   * @default 5
   */
  count?: number
  /**
   * Controlled rating value.
   */
  value?: number
  /**
   * Initial rating value when uncontrolled.
   * @default 0
   */
  defaultValue?: number
  /**
   * Callback fired when the rating value changes.
   */
  onValueChange?: (value: number) => void
  /**
   * Allows selecting half-star increments (`0.5`).
   * @default false
   */
  half?: boolean
  /**
   * Clicking the currently selected value resets it to `0`.
   * @default false
   */
  clearable?: boolean
  /**
   * Active icon color: MD3 semantic token or any valid CSS color string.
   * @default 'primary'
   */
  color?: RateColor
  /**
   * Inactive (empty) icon CSS color string.
   */
  emptyColor?: string
  /**
   * Icon color applied to all icons while the rate is disabled.
   */
  disabledColor?: string
  /**
   * Icon width and height in pixels or CSS size unit.
   * @default 24
   */
  size?: number | string
  /**
   * Spacing between rating items in pixels or CSS size unit.
   * @default 4
   */
  gap?: number | string
  /**
   * Custom filled icon node. Defaults to an inline MD3 star SVG.
   */
  icon?: ReactNode
  /**
   * Custom empty icon node. Defaults to an inline outline star SVG.
   */
  emptyIcon?: ReactNode
  /**
   * Custom half-filled icon node rendered when an item is in the half state.
   * When omitted, the filled icon is clipped to the left half over the empty icon.
   */
  halfIcon?: ReactNode
  /**
   * Disables interaction. Also inherited from parent `<Form disabled>`.
   * @default false
   */
  disabled?: boolean
  /**
   * Prevents value changes while keeping the rating readable. Also inherited from parent `<Form readOnly>`.
   * @default false
   */
  readOnly?: boolean
  /**
   * Accessible label applied to the rating control.
   * @default 'Rate'
   */
  'aria-label'?: string
  /**
   * Custom class name merged via `tailwind-merge` onto the root element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: RateClassNames
  /**
   * Native React 19 ref to the root `<div>` element.
   */
  ref?: Ref<HTMLDivElement>
}

function StarFilledIcon({ size }: { size: string }): ReactNode {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="block shrink-0"
    >
      <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
    </svg>
  )
}

function StarEmptyIcon({ size }: { size: string }): ReactNode {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      aria-hidden="true"
      className="block shrink-0"
    >
      <path d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z" />
    </svg>
  )
}

interface RateItemProps {
  index: number
  isFull: boolean
  isHalf: boolean
  isDisabled: boolean
  isReadOnly: boolean
  isInteractive: boolean
  sizeCss: string
  colorClass?: string
  activeStyle?: CSSProperties
  inactiveStyle?: CSSProperties
  filledNode: ReactNode
  emptyNode: ReactNode
  halfNode?: ReactNode
  styles: RateSlots
  itemClassName?: string
  iconClassName?: string
  onItemClick: (index: number, event: MouseEvent<HTMLSpanElement>) => void
}

function RateItem({
  index,
  isFull,
  isHalf,
  isDisabled,
  isReadOnly,
  isInteractive,
  sizeCss,
  colorClass,
  activeStyle,
  inactiveStyle,
  filledNode,
  emptyNode,
  halfNode,
  styles,
  itemClassName,
  iconClassName,
  onItemClick,
}: RateItemProps): ReactNode {
  const rippleRef = useRipple({ disabled: !isInteractive })
  const isActive = isFull || isHalf
  const hasCustomHalfIcon = halfNode !== undefined && halfNode !== null && halfNode !== false

  return (
    <span
      data-disabled={isDisabled ? '' : undefined}
      data-readonly={isReadOnly ? '' : undefined}
      data-state={isFull ? 'full' : isHalf ? 'half' : 'empty'}
      onClick={(event) => onItemClick(index, event)}
      style={sizeCss === '24px' ? undefined : { width: sizeCss, height: sizeCss }}
      className={cn(styles.item, itemClassName)}
    >
      <span
        ref={rippleRef}
        aria-hidden="true"
        className={cn(styles.ripple, isActive ? colorClass : undefined)}
        style={isActive ? activeStyle : undefined}
      />

      {isFull ? (
        <span className={cn(styles.icon, colorClass, iconClassName)} style={activeStyle}>
          {filledNode}
        </span>
      ) : isHalf && hasCustomHalfIcon ? (
        <span className={cn(styles.icon, colorClass, iconClassName)} style={activeStyle}>
          {halfNode}
        </span>
      ) : (
        <span
          className={cn(
            styles.icon,
            inactiveStyle ? undefined : 'text-on-surface-variant', // vue: --rate-color@color
            iconClassName,
          )}
          style={inactiveStyle}
        >
          {emptyNode}
        </span>
      )}

      {isHalf && !hasCustomHalfIcon && (
        <span className={styles.halfOverlay} aria-hidden="true">
          <span
            className={cn(styles.halfInner, colorClass, iconClassName)}
            style={{ width: sizeCss, height: sizeCss, ...activeStyle }}
          >
            {filledNode}
          </span>
        </span>
      )}
    </span>
  )
}

export function Rate({
  count = 5,
  value,
  defaultValue = 0,
  onValueChange,
  half = false,
  clearable = false,
  color = 'primary',
  emptyColor,
  disabledColor,
  size = 24,
  gap = 4,
  icon,
  emptyIcon,
  halfIcon,
  disabled = false,
  readOnly = false,
  'aria-label': ariaLabel = 'Rate',
  className,
  classNames,
  ref,
  style,
  onKeyDown,
  ...rest
}: RateProps): ReactNode {
  const formContext = useFormContext()
  const [currentValue, setValue] = useControllableState<number>({
    value,
    defaultValue,
    onChange: onValueChange,
  })

  const safeCount = Math.max(1, Math.floor(count))
  const clampedValue = Math.min(safeCount, Math.max(0, currentValue))
  const isDisabled = disabled || Boolean(formContext?.disabled)
  const isReadOnly = readOnly || Boolean(formContext?.readOnly)
  const isInteractive = !isDisabled && !isReadOnly
  const step = half ? 0.5 : 1
  const sizeCss = toSizeUnit(size) ?? '24px'
  const gapCss = toSizeUnit(gap) ?? '4px'
  const colorClass = isDisabled && disabledColor ? undefined : resolveRateColorClass(color)
  const disabledStyle: CSSProperties | undefined =
    isDisabled && disabledColor ? { color: disabledColor } : undefined
  const activeStyle: CSSProperties | undefined =
    disabledStyle ?? (colorClass ? undefined : { color })
  const inactiveStyle: CSSProperties | undefined =
    disabledStyle ?? (emptyColor ? { color: emptyColor } : undefined)
  const styles = getRateStyles()

  const items = Array.from({ length: safeCount }, (_, index) => index)

  function commitValue(next: number): void {
    if (!isInteractive) {
      return
    }
    const clamped = Math.min(safeCount, Math.max(0, next))
    if (clearable && clamped === clampedValue) {
      setValue(0)
      return
    }
    setValue(clamped)
  }

  function handleItemClick(index: number, event: MouseEvent<HTMLSpanElement>): void {
    if (!isInteractive) {
      return
    }
    if (half) {
      const rect = event.currentTarget.getBoundingClientRect()
      if (rect.width > 0 && event.clientX - rect.left <= rect.width / 2) {
        commitValue(index + 0.5)
        return
      }
    }
    commitValue(index + 1)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    onKeyDown?.(event)
    if (event.defaultPrevented || !isInteractive) {
      return
    }
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault()
      setValue(Math.min(safeCount, clampedValue + step))
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault()
      setValue(Math.max(0, clampedValue - step))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setValue(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setValue(safeCount)
    }
  }

  const filledNode = icon ?? <StarFilledIcon size={sizeCss} />
  const emptyNode = emptyIcon ?? <StarEmptyIcon size={sizeCss} />

  return (
    <div
      {...rest}
      ref={ref}
      role="slider"
      tabIndex={isDisabled ? -1 : (rest.tabIndex ?? 0)}
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={safeCount}
      aria-valuenow={clampedValue}
      aria-disabled={isDisabled || undefined}
      aria-readonly={isReadOnly || undefined}
      data-disabled={isDisabled ? '' : undefined}
      data-readonly={isReadOnly ? '' : undefined}
      onKeyDown={handleKeyDown}
      style={{ gap: gapCss, ...style }}
      className={cn(styles.root, classNames?.root, className)}
    >
      {items.map((index) => {
        const isFull = clampedValue >= index + 1
        const isHalf = half && !isFull && clampedValue >= index + 0.5

        return (
          <RateItem
            key={index}
            index={index}
            isFull={isFull}
            isHalf={isHalf}
            isDisabled={isDisabled}
            isReadOnly={isReadOnly}
            isInteractive={isInteractive}
            sizeCss={sizeCss}
            colorClass={colorClass}
            activeStyle={activeStyle}
            inactiveStyle={inactiveStyle}
            filledNode={filledNode}
            emptyNode={emptyNode}
            halfNode={halfIcon}
            styles={styles}
            itemClassName={classNames?.item}
            iconClassName={classNames?.icon}
            onItemClick={handleItemClick}
          />
        )
      })}
    </div>
  )
}
