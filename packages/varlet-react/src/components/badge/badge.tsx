import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getBadgeClasses } from './badge.styles'
import type { BadgeColor, BadgePosition } from './badge.styles'

export type { BadgeColor, BadgePosition }

export interface BadgeClassNames {
  /** Class name applied to the root badge wrapper. */
  root?: string
  /** Class name applied to the badge pill or dot element. */
  content?: string
}

export interface BadgeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'color'> {
  /**
   * Numeric or text content displayed inside the badge.
   * When numeric and greater than `maxValue`, renders `${maxValue}+`.
   */
  value?: number | string
  /**
   * Maximum numeric value before truncating with a `+` suffix.
   * @default 99
   */
  maxValue?: number
  /**
   * Displays a compact status dot instead of text content.
   * @default false
   */
  dot?: boolean
  /**
   * Icon element rendered inside the badge when `dot` is false and `value` is empty.
   */
  icon?: ReactNode
  /**
   * Hides the badge indicator while keeping wrapped `children` visible.
   * @default false
   */
  hidden?: boolean
  /**
   * Semantic color token from the unified 6-color palette.
   * @default 'danger'
   */
  color?: BadgeColor
  /**
   * Corner position of the badge when wrapping `children`.
   * @default 'right-top'
   */
  position?: BadgePosition
  /**
   * Horizontal offset applied to the badge indicator. Numbers are converted to `px`.
   */
  offsetX?: number | string
  /**
   * Vertical offset applied to the badge indicator. Numbers are converted to `px`.
   */
  offsetY?: number | string
  /**
   * Target element the badge attaches to. When omitted, renders inline as a standalone pill or dot.
   */
  children?: ReactNode
  /**
   * Custom class name merged via `tailwind-merge` onto the root element.
   */
  className?: string
  /**
   * Custom class names for individual badge slots.
   */
  classNames?: BadgeClassNames
  /**
   * Native React 19 ref to the rendered root element.
   */
  ref?: Ref<HTMLDivElement>
}

export function Badge({
  value,
  maxValue = 99,
  dot = false,
  icon,
  hidden = false,
  color = 'danger',
  position = 'right-top',
  offsetX,
  offsetY,
  children,
  className,
  classNames,
  ref,
  ...rest
}: BadgeProps): ReactNode {
  const positioned = children !== undefined && children !== null
  const hasIcon =
    !dot &&
    icon !== undefined &&
    icon !== null &&
    icon !== false &&
    (value === undefined || value === null || value === '')
  const styles = getBadgeClasses({ color, dot, icon: hasIcon, positioned, position })

  const displayValue =
    dot || hasIcon ? null : typeof value === 'number' && value > maxValue ? `${maxValue}+` : value

  const offsetXUnit = toSizeUnit(offsetX)
  const offsetYUnit = toSizeUnit(offsetY)

  const contentStyle: CSSProperties | undefined =
    offsetXUnit !== undefined || offsetYUnit !== undefined
      ? positioned
        ? ({
            ...(offsetXUnit !== undefined ? { '--badge-offset-x': offsetXUnit } : undefined),
            ...(offsetYUnit !== undefined ? { '--badge-offset-y': offsetYUnit } : undefined),
          } as CSSProperties)
        : {
            transform: `translate(${offsetXUnit ?? '0px'}, ${offsetYUnit ?? '0px'})`,
          }
      : undefined

  return (
    <div
      {...rest}
      ref={ref}
      data-hidden={hidden ? '' : undefined}
      className={cn(styles.root, className, classNames?.root)}
    >
      {children}
      {!hidden && (
        <span
          data-dot={dot ? '' : undefined}
          data-icon={hasIcon ? '' : undefined}
          data-position={positioned ? position : undefined}
          style={contentStyle}
          className={cn(styles.content, classNames?.content)}
        >
          {hasIcon ? <span className={styles.icon}>{icon}</span> : displayValue}
        </span>
      )}
    </div>
  )
}
