import { Accordion as BaseAccordion } from '@base-ui/react/accordion'
import { createContext, useContext, useImperativeHandle, useRef } from 'react'
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { getCollapseStyles } from './collapse.styles'

export type CollapseValue = string | number

export interface CollapseToggleAllOptions {
  /**
   * Expands all items when `true`, collapses all items when `false`,
   * or toggles each item's current expanded state when `'inverse'`.
   */
  expand: boolean | 'inverse'
  /**
   * Keeps disabled items in their current expanded state when `true`.
   * @default false
   */
  skipDisabled?: boolean
}

export interface CollapseHandle {
  /**
   * Expands, collapses, or inverts all registered collapse items.
   * No-op when `multiple` is `false` (single-item accordion mode).
   */
  toggleAll: (options: CollapseToggleAllOptions) => void
}

interface CollapseItemEntry {
  disabled: boolean
}

interface CollapseRootContextValue {
  disabled: boolean
  offset: boolean
  registerItem: (value: CollapseValue, entry: CollapseItemEntry) => () => void
}

interface CollapseItemContextValue {
  disabled: boolean
}

const CollapseRootContext = createContext<CollapseRootContextValue>({
  disabled: false,
  offset: true,
  registerItem: () => () => {},
})

const CollapseItemContext = createContext<CollapseItemContextValue>({
  disabled: false,
})

export interface CollapseRootProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange' | 'className'
> {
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
   * Shadow elevation level (`true` maps to level `2`).
   * @default true
   */
  elevation?: boolean | number
  /**
   * Displays subtle dividers between consecutive items.
   * @default true
   */
  divider?: boolean
  /**
   * Adds MD3 vertical separation margin around expanded items matching Vue `collapseItem.less`.
   * @default true
   */
  offset?: boolean
  /**
   * Imperative ref exposing `{ toggleAll }` without replacing the DOM `ref`.
   */
  actionsRef?: Ref<CollapseHandle>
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

export interface CollapseItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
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

export interface CollapseTriggerProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'className'
> {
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

export interface CollapsePanelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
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
  offset = true,
  actionsRef,
  className,
  children,
  ref,
  ...rest
}: CollapseRootProps): ReactNode {
  const styles = getCollapseStyles({ divider, offset })
  const elevationClass = formatElevation(elevation, 2)
  const itemsRef = useRef<Map<CollapseValue, CollapseItemEntry>>(new Map())

  const [currentValue, setCurrentValue] = useControllableState<readonly CollapseValue[]>({
    value,
    defaultValue: defaultValue ?? [],
    onChange: (next) => {
      onValueChange?.([...next])
    },
  })

  function registerItem(itemValue: CollapseValue, entry: CollapseItemEntry): () => void {
    itemsRef.current.set(itemValue, entry)
    return () => {
      itemsRef.current.delete(itemValue)
    }
  }

  function toggleAll(options: CollapseToggleAllOptions): void {
    if (!multiple) {
      return
    }
    const nextValues: CollapseValue[] = []
    for (const [itemValue, entry] of itemsRef.current.entries()) {
      const expanded = currentValue.includes(itemValue)
      const isItemDisabled = disabled || entry.disabled
      if (options.skipDisabled && isItemDisabled) {
        if (expanded) {
          nextValues.push(itemValue)
        }
        continue
      }
      if (options.expand === 'inverse') {
        if (!expanded) {
          nextValues.push(itemValue)
        }
      } else if (options.expand) {
        nextValues.push(itemValue)
      }
    }
    setCurrentValue(nextValues)
  }

  useImperativeHandle(actionsRef, () => ({
    toggleAll,
  }))

  return (
    <CollapseRootContext value={{ disabled, offset, registerItem }}>
      <BaseAccordion.Root
        {...rest}
        ref={ref}
        value={currentValue as CollapseValue[]}
        onValueChange={(nextValue) => setCurrentValue(nextValue)}
        multiple={multiple}
        disabled={disabled}
        data-offset={offset ? '' : undefined}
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
  ...rest
}: CollapseItemProps): ReactNode {
  const rootContext = useContext(CollapseRootContext)
  const isDisabled = rootContext.disabled || disabled
  const styles = getCollapseStyles({ offset: rootContext.offset })

  function setItemRef(node: HTMLDivElement | null): () => void {
    const unregister = node ? rootContext.registerItem(value, { disabled: isDisabled }) : undefined
    let cleanupUserRef: (() => void) | void

    if (typeof ref === 'function') {
      cleanupUserRef = ref(node)
    } else if (ref != null) {
      ref.current = node
    }

    return () => {
      unregister?.()
      if (typeof cleanupUserRef === 'function') {
        cleanupUserRef()
      } else if (ref != null && typeof ref !== 'function') {
        ref.current = null
      }
    }
  }

  return (
    <CollapseItemContext value={{ disabled: isDisabled }}>
      <BaseAccordion.Item
        {...rest}
        ref={setItemRef}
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
  ...rest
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
        {...rest}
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
  ...rest
}: CollapsePanelProps): ReactNode {
  const styles = getCollapseStyles()

  return (
    <BaseAccordion.Panel
      {...rest}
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
