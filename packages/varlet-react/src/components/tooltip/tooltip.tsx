import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import type {
  TooltipArrowProps as BaseTooltipArrowProps,
  TooltipPopupProps as BaseTooltipPopupProps,
  TooltipPortalProps as BaseTooltipPortalProps,
  TooltipPositionerProps as BaseTooltipPositionerProps,
} from '@base-ui/react/tooltip'
import { createContext, useContext } from 'react'
import type { HTMLAttributes, ReactNode } from 'react'
import { usePortalContainer } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { getTooltipStyles } from './tooltip.styles'
import type { TooltipColor } from './tooltip.styles'

export type { TooltipColor }

export type TooltipSide = 'top' | 'bottom' | 'left' | 'right'
export type TooltipAlign = 'start' | 'center' | 'end'

const TooltipColorContext = createContext<TooltipColor>('default')

export interface TooltipClassNames {
  /**
   * Custom class name for the tooltip popup surface.
   */
  popup?: string
  /**
   * Custom class name for the tooltip arrow indicator.
   */
  arrow?: string
}

export interface TooltipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'content' | 'color'> {
  /**
   * Content displayed inside the tooltip popup.
   */
  content?: ReactNode
  /**
   * Preferred side of the trigger element where the tooltip appears.
   * @default 'top'
   */
  side?: TooltipSide
  /**
   * Alignment of the tooltip relative to the trigger along the chosen side.
   * @default 'center'
   */
  align?: TooltipAlign
  /**
   * Distance in pixels between the trigger and the tooltip popup.
   * @default 10
   */
  sideOffset?: number
  /**
   * Semantic MD3 color palette for the tooltip popup and arrow.
   * @default 'default'
   */
  color?: TooltipColor
  /**
   * Controlled open state of the tooltip.
   */
  open?: boolean
  /**
   * Initial open state when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean
  /**
   * Callback fired when the tooltip requests to open or close.
   */
  onOpenChange?: (open: boolean) => void
  /**
   * Delay in milliseconds before opening the tooltip on hover.
   * @default 200
   */
  delay?: number
  /**
   * Whether the tooltip is disabled and prevented from opening.
   * @default false
   */
  disabled?: boolean
  /**
   * Whether to display the arrow pointing at the trigger element.
   * @default false
   */
  arrow?: boolean
  /**
   * Custom class name applied to the tooltip popup surface.
   */
  className?: string
  /**
   * Slot-level class name overrides for the popup and arrow.
   */
  classNames?: TooltipClassNames
  /**
   * Trigger element that activates the tooltip on hover or focus.
   */
  children?: ReactNode
}

export interface TooltipPortalProps extends BaseTooltipPortalProps {}

export interface TooltipPositionerProps extends BaseTooltipPositionerProps {
  /**
   * Distance in pixels between the trigger and the tooltip popup.
   * @default 10
   */
  sideOffset?: number
}

export interface TooltipPopupProps extends BaseTooltipPopupProps {
  /**
   * Semantic MD3 color palette for the tooltip popup.
   * @default 'default'
   */
  color?: TooltipColor
}

export interface TooltipArrowProps extends BaseTooltipArrowProps {
  /**
   * Semantic MD3 color palette for the tooltip arrow.
   * Inherits the nearest `<Tooltip.Popup>` color when omitted.
   */
  color?: TooltipColor
}

function TooltipPortal({ container, ...rest }: TooltipPortalProps): ReactNode {
  const portalContainer = usePortalContainer()
  return (
    <BaseTooltip.Portal
      {...rest}
      container={container !== undefined ? container : (portalContainer ?? undefined)}
    />
  )
}

function TooltipPositioner({
  sideOffset = 10,
  className,
  ...rest
}: TooltipPositionerProps): ReactNode {
  const styles = getTooltipStyles()
  return (
    <BaseTooltip.Positioner
      {...rest}
      sideOffset={sideOffset}
      className={(state) =>
        cn(styles.positioner, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

function TooltipPopup({
  color = 'default',
  className,
  children,
  ...rest
}: TooltipPopupProps): ReactNode {
  const styles = getTooltipStyles(color)
  return (
    <TooltipColorContext value={color}>
      <BaseTooltip.Popup
        {...rest}
        className={(state) =>
          cn(styles.popup, typeof className === 'function' ? className(state) : className)
        }
      >
        {children}
      </BaseTooltip.Popup>
    </TooltipColorContext>
  )
}

function TooltipArrow({ color, className, ...rest }: TooltipArrowProps): ReactNode {
  const inheritedColor = useContext(TooltipColorContext)
  const styles = getTooltipStyles(color ?? inheritedColor)
  return (
    <BaseTooltip.Arrow
      {...rest}
      className={(state) =>
        cn(styles.arrow, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

function TooltipFlat({
  content,
  side = 'top',
  align = 'center',
  sideOffset = 10,
  color = 'default',
  open,
  defaultOpen = false,
  onOpenChange,
  delay = 200,
  disabled = false,
  arrow = false,
  className,
  classNames,
  children,
  ...rest
}: TooltipProps): ReactNode {
  const portalContainer = usePortalContainer()

  if (content === undefined || content === null || content === false) {
    return children
  }

  const styles = getTooltipStyles(color)

  return (
    <BaseTooltip.Provider delay={delay}>
      <BaseTooltip.Root
        open={open}
        defaultOpen={defaultOpen}
        disabled={disabled}
        onOpenChange={onOpenChange ? (nextOpen) => onOpenChange(nextOpen) : undefined}
      >
        <BaseTooltip.Trigger {...rest} render={<span className="inline-flex" />}>
          {children}
        </BaseTooltip.Trigger>
        <BaseTooltip.Portal container={portalContainer ?? undefined}>
          <BaseTooltip.Positioner
            side={side}
            align={align}
            sideOffset={sideOffset}
            className={styles.positioner}
          >
            <BaseTooltip.Popup className={cn(styles.popup, classNames?.popup, className)}>
              {arrow && <BaseTooltip.Arrow className={cn(styles.arrow, classNames?.arrow)} />}
              {content}
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </BaseTooltip.Provider>
  )
}

export interface TooltipComponent {
  (props: TooltipProps): ReactNode
  Provider: typeof BaseTooltip.Provider
  Root: typeof BaseTooltip.Root
  Trigger: typeof BaseTooltip.Trigger
  Portal: (props: TooltipPortalProps) => ReactNode
  Positioner: (props: TooltipPositionerProps) => ReactNode
  Popup: (props: TooltipPopupProps) => ReactNode
  Arrow: (props: TooltipArrowProps) => ReactNode
}

export const Tooltip: TooltipComponent = Object.assign(TooltipFlat, {
  Provider: BaseTooltip.Provider,
  Root: BaseTooltip.Root,
  Trigger: BaseTooltip.Trigger,
  Portal: TooltipPortal,
  Positioner: TooltipPositioner,
  Popup: TooltipPopup,
  Arrow: TooltipArrow,
})
