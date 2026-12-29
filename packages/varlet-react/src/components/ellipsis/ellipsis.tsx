import { useState } from 'react'
import type {
  CSSProperties,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  Ref,
} from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { cn } from '../../utils/cn'
import { Tooltip } from '../tooltip'
import type { TooltipAlign, TooltipColor, TooltipSide } from '../tooltip'
import { getEllipsisClasses } from './ellipsis.styles'

export type EllipsisExpandTrigger = 'click'

export interface EllipsisTooltipOptions {
  /** Preferred side for the tooltip popup. */
  side?: TooltipSide
  /** Alignment for the tooltip popup. */
  align?: TooltipAlign
  /** Distance in pixels between the text and the popup. */
  sideOffset?: number
  /** Semantic MD3 color palette for the tooltip popup. */
  color?: TooltipColor
  /** Hover delay in milliseconds before opening the tooltip. */
  delay?: number
  /** Whether to show the tooltip arrow. */
  arrow?: boolean
  /** Override tooltip content (defaults to the truncated children). */
  content?: ReactNode
}

export interface EllipsisProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {
  /**
   * Maximum number of visible lines before truncating with an ellipsis.
   * When omitted, truncates to a single line.
   */
  lineClamp?: number | string
  /**
   * Controlled expanded state.
   */
  expand?: boolean
  /**
   * Initial expanded state when uncontrolled.
   * @default false
   */
  defaultExpand?: boolean
  /**
   * Callback fired when the expanded state changes.
   */
  onExpandChange?: (expand: boolean) => void
  /**
   * Interaction trigger that toggles expansion.
   */
  expandTrigger?: EllipsisExpandTrigger
  /**
   * Only allows click-to-expand when the text actually overflows (or is currently expanded).
   * @default false
   */
  expandableOnOverflow?: boolean
  /**
   * Enables or configures the `<Tooltip />` shown on hover/focus.
   * @default true
   */
  tooltip?: boolean | EllipsisTooltipOptions
  /**
   * Only shows the tooltip when the text actually overflows.
   * @default false
   */
  tooltipOnOverflow?: boolean
  /**
   * Custom content displayed inside the tooltip popup.
   * Defaults to `tooltip.content` or `children`.
   */
  tooltipContent?: ReactNode
  /**
   * Inline styles applied to the ellipsis element.
   */
  style?: CSSProperties
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Text or content to truncate.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the ellipsis element.
   */
  ref?: Ref<HTMLDivElement>
}

/**
 * Truncates single-line or multi-line text with an ellipsis, optional click-to-expand,
 * and automatic `<Tooltip />` preview on hover.
 */
export function Ellipsis({
  lineClamp,
  expand,
  defaultExpand = false,
  onExpandChange,
  expandTrigger,
  expandableOnOverflow = false,
  tooltip = true,
  tooltipOnOverflow = false,
  tooltipContent,
  style,
  className,
  onClick,
  onKeyDown,
  children,
  ref,
  ...rest
}: EllipsisProps): ReactNode {
  const [isExpanded, setExpanded] = useControllableState<boolean>({
    value: expand,
    defaultValue: defaultExpand,
    onChange: onExpandChange,
  })
  const [isTruncated, setIsTruncated] = useState(false)

  const hasClamp = lineClamp !== undefined && lineClamp !== '' && Number(lineClamp) > 0
  const isClickable =
    expandTrigger === 'click' && (!expandableOnOverflow || isTruncated || isExpanded)

  function measureOverflow(el: HTMLElement): void {
    if (isExpanded) {
      return
    }
    const next = hasClamp ? el.scrollHeight > el.clientHeight : el.scrollWidth > el.clientWidth
    setIsTruncated((prev) => (prev === next ? prev : next))
  }

  function setMergedRef(node: HTMLDivElement | null): () => void {
    let cleanupUserRef: (() => void) | void
    if (typeof ref === 'function') {
      cleanupUserRef = ref(node)
    } else if (ref != null) {
      ref.current = node
    }

    if (!node) {
      return () => {
        if (typeof cleanupUserRef === 'function') {
          cleanupUserRef()
        } else if (ref != null && typeof ref !== 'function') {
          ref.current = null
        }
      }
    }

    measureOverflow(node)

    let observer: ResizeObserver | undefined
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        measureOverflow(node)
      })
      observer.observe(node)
    }

    return () => {
      observer?.disconnect()
      if (typeof cleanupUserRef === 'function') {
        cleanupUserRef()
      } else if (ref != null && typeof ref !== 'function') {
        ref.current = null
      }
    }
  }

  const handleClick = (event: MouseEvent<HTMLDivElement>): void => {
    onClick?.(event)
    if (isClickable && !event.defaultPrevented) {
      setExpanded(!isExpanded)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    onKeyDown?.(event)
    if (isClickable && !event.defaultPrevented && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault()
      setExpanded(!isExpanded)
    }
  }

  const clampStyle: CSSProperties | undefined =
    hasClamp && !isExpanded
      ? {
          display: '-webkit-box',
          WebkitBoxOrient: 'vertical',
          WebkitLineClamp: Number(lineClamp),
        }
      : undefined

  const contentNode = (
    <div
      {...rest}
      ref={setMergedRef}
      role={isClickable ? (rest.role ?? 'button') : rest.role}
      tabIndex={isClickable ? (rest.tabIndex ?? 0) : rest.tabIndex}
      aria-expanded={isClickable ? isExpanded : undefined}
      data-clamp={hasClamp && !isExpanded ? String(lineClamp) : undefined}
      data-expanded={isExpanded ? '' : undefined}
      data-truncated={isTruncated ? '' : undefined}
      style={{ ...clampStyle, ...style }}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        getEllipsisClasses({
          clamp: hasClamp && !isExpanded,
          expanded: isExpanded,
          clickable: isClickable,
        }),
        className,
      )}
    >
      {children}
    </div>
  )

  if (tooltip === false) {
    return contentNode
  }

  const tooltipDisabled = isExpanded || (tooltipOnOverflow && !isTruncated)
  const tooltipOptions: EllipsisTooltipOptions = typeof tooltip === 'object' ? tooltip : {}
  const resolvedTooltipContent = tooltipContent ?? tooltipOptions.content ?? children

  return (
    <Tooltip
      content={resolvedTooltipContent}
      disabled={tooltipDisabled}
      side={tooltipOptions.side}
      align={tooltipOptions.align}
      sideOffset={tooltipOptions.sideOffset}
      color={tooltipOptions.color}
      delay={tooltipOptions.delay}
      arrow={tooltipOptions.arrow}
    >
      {contentNode}
    </Tooltip>
  )
}
