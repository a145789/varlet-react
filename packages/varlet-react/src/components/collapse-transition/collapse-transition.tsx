import { Collapsible } from '@base-ui/react/collapsible'
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getCollapseTransitionStyles } from './collapse-transition.styles'

export interface CollapseTransitionProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Controlled open state (Base UI naming). Takes precedence over `expand` when both are provided.
   */
  open?: boolean
  /**
   * Controlled expanded state (Varlet alias for `open`).
   */
  expand?: boolean
  /**
   * Initial open state when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean
  /**
   * Callback fired when the open state changes.
   */
  onOpenChange?: (open: boolean) => void
  /**
   * Disables interaction and state transitions initiated by triggers.
   * @default false
   */
  disabled?: boolean
  /**
   * Keeps the panel mounted in the DOM while collapsed.
   * @default false
   */
  keepMounted?: boolean
  /**
   * Custom class name merged on the root element via `tailwind-merge`.
   */
  className?: string
  /**
   * Custom class name merged on the collapsible panel element.
   */
  panelClassName?: string
  /**
   * Inline styles applied to the root element.
   */
  style?: CSSProperties
  /**
   * Content revealed and hidden by the collapse transition.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered root element.
   */
  ref?: Ref<HTMLDivElement>
}

/**
 * Smooth height and opacity expand/collapse container built on `@base-ui/react/collapsible`.
 */
export function CollapseTransition({
  open,
  expand,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  keepMounted = false,
  className,
  panelClassName,
  style,
  children,
  ref,
  ...rest
}: CollapseTransitionProps): ReactNode {
  const styles = getCollapseTransitionStyles()
  const resolvedOpen = open ?? expand

  return (
    <Collapsible.Root
      {...rest}
      ref={ref}
      open={resolvedOpen}
      defaultOpen={defaultOpen}
      disabled={disabled}
      onOpenChange={onOpenChange ? (nextOpen) => onOpenChange(nextOpen) : undefined}
      className={cn(styles.root, className)}
      style={style}
    >
      <Collapsible.Panel keepMounted={keepMounted} className={cn(styles.panel, panelClassName)}>
        {children}
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}
