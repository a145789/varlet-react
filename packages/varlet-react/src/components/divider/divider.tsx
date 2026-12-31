import { Separator } from '@base-ui/react/separator'
import type { SeparatorProps as BaseSeparatorProps } from '@base-ui/react/separator'
import type { CSSProperties, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getDividerClasses } from './divider.styles'
import type { DividerOrientation } from './divider.styles'

export type { DividerOrientation }

export interface DividerClassNames {
  /** Class name applied to the root separator element. */
  root?: string
  /** Class name applied to the divider line element(s). */
  line?: string
  /** Class name applied to the description text wrapper when present. */
  description?: string
}

export interface DividerProps extends Omit<
  BaseSeparatorProps,
  'className' | 'orientation' | 'children'
> {
  /**
   * Orientation of the divider.
   * @default 'horizontal'
   */
  orientation?: DividerOrientation
  /**
   * Whether to render a dashed divider line.
   * @default false
   */
  dashed?: boolean
  /**
   * Whether to render a 0.5px physical hairline divider via CSS scale transform.
   * @default false
   */
  hairline?: boolean
  /**
   * Indents the divider. `true` applies the MD3 default horizontal inset (`72px`).
   * Numbers are converted to `px`.
   */
  inset?: boolean | number | string
  /**
   * CSS margin applied to the divider root element (e.g. `'8px 16px'`).
   */
  margin?: string
  /**
   * Optional text or node displayed inside a horizontal divider.
   */
  description?: ReactNode
  /**
   * Alias for `description` displayed inside a horizontal divider.
   */
  children?: ReactNode
  /**
   * Custom class name merged via `tailwind-merge` onto the root element.
   */
  className?: string
  /**
   * Custom class names for individual divider slots.
   */
  classNames?: DividerClassNames
  /**
   * Native React 19 ref to the rendered separator element.
   */
  ref?: Ref<HTMLDivElement>
}

const DEFAULT_INSET = '72px'

function hasRenderableContent(node: ReactNode): boolean {
  return node !== undefined && node !== null && node !== false && node !== ''
}

export function Divider({
  orientation = 'horizontal',
  dashed = false,
  hairline = false,
  inset,
  margin,
  description,
  children,
  className,
  classNames,
  style,
  ref,
  ...rest
}: DividerProps): ReactNode {
  const content = hasRenderableContent(description) ? description : children
  const withDescription = orientation === 'horizontal' && hasRenderableContent(content)
  const styles = getDividerClasses({ orientation, withDescription, dashed, hairline })

  const insetUnit = inset === true ? DEFAULT_INSET : inset === false ? undefined : toSizeUnit(inset)

  const isNegativeInset = insetUnit !== undefined && insetUnit.startsWith('-')
  const absInsetUnit = isNegativeInset ? insetUnit.slice(1) : insetUnit

  const insetStyle: CSSProperties | undefined =
    absInsetUnit !== undefined
      ? orientation === 'horizontal'
        ? isNegativeInset
          ? {
              width: `calc(100% - ${absInsetUnit})`,
              marginInlineStart: 0,
              marginInlineEnd: absInsetUnit,
            }
          : { width: `calc(100% - ${absInsetUnit})`, marginInlineStart: absInsetUnit }
        : { marginBlock: absInsetUnit }
      : undefined

  const marginStyle: CSSProperties | undefined = margin !== undefined ? { margin } : undefined

  const mergedStyle: CSSProperties | undefined =
    insetStyle !== undefined || marginStyle !== undefined || style !== undefined
      ? { ...marginStyle, ...insetStyle, ...(style as CSSProperties | undefined) }
      : undefined

  if (withDescription) {
    return (
      <Separator
        {...rest}
        ref={ref}
        orientation={orientation}
        data-dashed={dashed ? '' : undefined}
        data-hairline={hairline ? '' : undefined}
        style={mergedStyle}
        className={cn(styles.root, className, classNames?.root)}
      >
        <span className={cn(styles.line, classNames?.line)} aria-hidden="true" />
        <span className={cn(styles.description, classNames?.description)}>{content}</span>
        <span className={cn(styles.line, classNames?.line)} aria-hidden="true" />
      </Separator>
    )
  }

  return (
    <Separator
      {...rest}
      ref={ref}
      orientation={orientation}
      data-dashed={dashed ? '' : undefined}
      data-hairline={hairline ? '' : undefined}
      style={mergedStyle}
      className={cn(styles.root, className, classNames?.root, classNames?.line)}
    />
  )
}
