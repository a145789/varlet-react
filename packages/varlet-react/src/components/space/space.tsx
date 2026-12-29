import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getSpaceClasses, isSpacePresetSize } from './space.styles'
import type {
  SpaceAlign,
  SpaceDirection,
  SpaceJustify,
  SpacePresetSize,
  SpaceSize,
} from './space.styles'

export type { SpaceAlign, SpaceDirection, SpaceJustify, SpacePresetSize, SpaceSize }

export interface SpaceProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {
  /**
   * Main axis direction of the flex container.
   * @default 'row'
   */
  direction?: SpaceDirection
  /**
   * Spacing between items. Accepts a preset name, a single CSS/pixel value,
   * or a `[rowGap, columnGap]` tuple.
   * @default 'normal'
   */
  size?: SpaceSize
  /**
   * Cross-axis alignment (`align-items`).
   */
  align?: SpaceAlign
  /**
   * Main-axis distribution (`justify-content`).
   */
  justify?: SpaceJustify
  /**
   * Whether items wrap onto multiple lines.
   * @default true
   */
  wrap?: boolean
  /**
   * Whether to render as `inline-flex` instead of `flex`.
   * @default false
   */
  inline?: boolean
  /**
   * Content laid out inside the space container.
   */
  children?: ReactNode
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Inline styles merged on top of computed gap styles.
   */
  style?: CSSProperties
  /**
   * Native React 19 ref to the rendered container element.
   */
  ref?: Ref<HTMLDivElement>
}

export function Space({
  direction = 'row',
  size = 'normal',
  align,
  justify,
  wrap = true,
  inline = false,
  children,
  className,
  style,
  ref,
  ...rest
}: SpaceProps): ReactNode {
  const presetSize = isSpacePresetSize(size) ? size : undefined

  let gapStyle: CSSProperties | undefined
  if (typeof size === 'number' || typeof size === 'string') {
    if (!presetSize) {
      gapStyle = {
        gap: toSizeUnit(size),
      }
    }
  } else {
    const [rowGap, columnGap] = size
    gapStyle = {
      rowGap: toSizeUnit(rowGap),
      columnGap: toSizeUnit(columnGap),
    }
  }

  return (
    <div
      {...rest}
      ref={ref}
      data-direction={direction}
      data-inline={inline ? '' : undefined}
      style={gapStyle || style ? { ...gapStyle, ...style } : undefined}
      className={cn(
        getSpaceClasses({
          direction,
          align,
          justify,
          wrap,
          inline,
          presetSize,
        }),
        className,
      )}
    >
      {children}
    </div>
  )
}
