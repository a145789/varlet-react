import { createElement } from 'react'
import type { CSSProperties, ElementType, HTMLAttributes, ReactNode, Ref } from 'react'
import type { VarletTokenName } from '../../tokens'
import { cn } from '../../utils/cn'
import { getStyleProviderClasses } from './style-provider.styles'

export type StyleVars = Partial<Record<VarletTokenName, string | number | null>> &
  Record<string, string | number | null | undefined>

export interface StyleProviderProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'className' | 'style'
> {
  /**
   * Map of CSS custom properties to inject onto the wrapper element.
   * Keys without a leading `--` are automatically prefixed with `--`.
   */
  styleVars?: StyleVars | null
  /**
   * HTML tag or component used for the wrapper element.
   * @default 'div'
   */
  tag?: ElementType
  /**
   * Applies `display: contents` so the wrapper does not disrupt flex or grid layouts.
   * @default true
   */
  displayContents?: boolean
  /**
   * Custom inline styles merged with `styleVars`.
   */
  style?: CSSProperties
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Descendant content that inherits the injected CSS custom properties.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered wrapper element.
   */
  ref?: Ref<HTMLElement>
}

function normalizeStyleVars(styleVars?: StyleVars | null): CSSProperties {
  if (!styleVars) {
    return {}
  }

  const normalized: Record<string, string | number> = {}
  for (const [key, value] of Object.entries(styleVars)) {
    if (value === undefined || value === null) {
      continue
    }
    const propName = key.startsWith('--') ? key : `--${key}`
    normalized[propName] = value
  }

  return normalized as CSSProperties
}

/**
 * Injects scoped CSS custom properties (theme tokens) into its subtree via an inline style object.
 * Uses `display: contents` by default so layout containers remain unaffected.
 */
export function StyleProvider({
  styleVars,
  tag = 'div',
  displayContents = true,
  style,
  className,
  children,
  ref,
  ...rest
}: StyleProviderProps): ReactNode {
  const mergedStyle: CSSProperties = {
    ...(displayContents ? { display: 'contents' } : undefined),
    ...normalizeStyleVars(styleVars),
    ...style,
  }

  return createElement(
    tag,
    {
      ...rest,
      ref,
      className: cn(getStyleProviderClasses(), className),
      style: mergedStyle,
    },
    children,
  )
}
