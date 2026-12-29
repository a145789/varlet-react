import { Accordion as BaseAccordion } from '@base-ui/react/accordion'
import { createContext, useContext } from 'react'
import type { ReactNode, Ref } from 'react'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/style'
import { getCollapseStyles } from './collapse.styles'

export type CollapseValue = string | number

interface CollapseRootContextValue {
  disabled: boolean
}

interface CollapseItemContextValue {
  disabled: boolean
}

const CollapseRootContext = createContext<CollapseRootContextValue>({
  disabled: false,
})

const CollapseItemContext = createContext<CollapseItemContextValue>({
  disabled: false,
})

export interface CollapseRootProps {
  /**
   * Controlled array of expanded item values.
   */
  value?: readonly CollapseValue[]
  /**
   * Initial array of expanded item values when uncontrolled.
   */
  defaultValue?: readonly CollapseValue[]
  /**
   * Callback fired when expanded items change.
   */
  onValueChange?: (value: CollapseValue[]) => void
  /**
   * Whether multiple items can be expanded simultaneously.
   * @default true
   */
  multiple?: boolean
  /**
   * Disables user interaction across all collapse items.
   * @default false
   */
  disabled?: boolean
  /**
   * Shadow elevation level (`true` maps to level `1`).
   * @default true
   */
  elevation?: boolean | number
  /**
   * Displays subtle dividers between consecutive items.
   * @default true
   */
  divider?: boolean
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * `<Collapse.Item>` children.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered root element.
   */
  ref?: Ref<HTMLDivElement>
}

export interface CollapseItemProps {
  /**
   * Unique value identifying this collapse item.
   */
  value: CollapseValue
  /**
   * Disables user interaction for this item.
   * @default false
   */
  disabled?: boolean
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * `<Collapse.Trigger>` and `<Collapse.Panel>` children.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered item element.
   */
  ref?: Ref<HTMLDivElement>
}

export interface CollapseTriggerProps {
  /**
   * Optional leading icon rendered before the trigger label.
   */
  icon?: ReactNode
  /**
   * Hides the trailing rotating chevron arrow.
   * @default false
   */
  hideArrow?: boolean
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Trigger title content.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered trigger button element.
   */
  ref?: Ref<HTMLButtonElement>
}

export interface CollapsePanelProps {
  /**
   * Keeps the panel mounted in the DOM while collapsed.
   * @default false
   */
  keepMounted?: boolean
  /**
   * Custom class name merged via `tailwind-merge`.
   */
  className?: string
  /**
   * Collapsible panel body content.
   */
  children?: ReactNode
  /**
   * Native React 19 ref to the rendered panel element.
   */
  ref?: Ref<HTMLDivElement>
}

function ChevronDownIcon(): ReactNode {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function CollapseRoot({
  value,
  defaultValue,
  onValueChange,
  multiple = true,
  disabled = false,
  elevation = true,
  divider = true,
  className,
  children,
  ref,
}: CollapseRootProps): ReactNode {
  const styles = getCollapseStyles({ divider })
  const elevationClass = formatElevation(elevation, 1)

  return (
    <CollapseRootContext value={{ disabled }}>
      <BaseAccordion.Root
        ref={ref}
        value={value as CollapseValue[] | undefined}
        defaultValue={defaultValue as CollapseValue[] | undefined}
        onValueChange={onValueChange ? (nextValue) => onValueChange(nextValue) : undefined}
        multiple={multiple}
        disabled={disabled}
        className={cn(styles.root, elevationClass, className)}
      >
        {children}
      </BaseAccordion.Root>
    </CollapseRootContext>
  )
}

function CollapseItem({
  value,
  disabled = false,
  className,
  children,
  ref,
}: CollapseItemProps): ReactNode {
  const rootContext = useContext(CollapseRootContext)
  const isDisabled = rootContext.disabled || disabled
  const styles = getCollapseStyles()

  return (
    <CollapseItemContext value={{ disabled: isDisabled }}>
      <BaseAccordion.Item
        ref={ref}
        value={value}
        disabled={disabled}
        className={cn(styles.item, className)}
      >
        {children}
      </BaseAccordion.Item>
    </CollapseItemContext>
  )
}

function CollapseTrigger({
  icon,
  hideArrow = false,
  className,
  children,
  ref,
}: CollapseTriggerProps): ReactNode {
  const itemContext = useContext(CollapseItemContext)
  const styles = getCollapseStyles()
  const rippleRef = useRipple({ disabled: itemContext.disabled })

  function setTriggerRef(node: HTMLElement | null): () => void {
    const cleanupRipple = rippleRef(node)
    const buttonNode = node as HTMLButtonElement | null
    let cleanupUserRef: (() => void) | void

    if (typeof ref === 'function') {
      cleanupUserRef = ref(buttonNode)
    } else if (ref != null) {
      ref.current = buttonNode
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

  return (
    <BaseAccordion.Header className={styles.header}>
      <BaseAccordion.Trigger
        ref={setTriggerRef}
        className={cn(styles.trigger, 'group/trigger', className)}
      >
        <span className={styles.triggerContent}>
          {icon !== undefined && icon !== null && (
            <span className={styles.triggerIcon} aria-hidden="true">
              {icon}
            </span>
          )}
          <span className="min-w-0 flex-1">{children}</span>
        </span>
        {!hideArrow && (
          <span className={styles.arrow} aria-hidden="true">
            <ChevronDownIcon />
          </span>
        )}
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  )
}

function CollapsePanel({
  keepMounted = false,
  className,
  children,
  ref,
}: CollapsePanelProps): ReactNode {
  const styles = getCollapseStyles()

  return (
    <BaseAccordion.Panel
      ref={ref}
      keepMounted={keepMounted}
      className={cn(styles.panel, className)}
    >
      <div className={styles.panelInner}>{children}</div>
    </BaseAccordion.Panel>
  )
}

export interface CollapseComponent {
  Root: (props: CollapseRootProps) => ReactNode
  Item: (props: CollapseItemProps) => ReactNode
  Trigger: (props: CollapseTriggerProps) => ReactNode
  Panel: (props: CollapsePanelProps) => ReactNode
}

export const Collapse: CollapseComponent = {
  Root: CollapseRoot,
  Item: CollapseItem,
  Trigger: CollapseTrigger,
  Panel: CollapsePanel,
}
