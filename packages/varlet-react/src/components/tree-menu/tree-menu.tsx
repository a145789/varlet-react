import type { HTMLAttributes, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { cn } from '../../utils/cn'
import { getTreeMenuItemStyles, getTreeMenuRootStyles } from './tree-menu.styles'

export type TreeMenuKey = string | number

export interface TreeMenuItem {
  /** Unique identifier for this menu item. */
  key: TreeMenuKey
  /** Display label for this item or group. */
  label?: ReactNode
  /** Optional leading icon element. */
  icon?: ReactNode
  /** Item visual type (`'group'` or `'divider'`). */
  type?: 'group' | 'divider'
  /** Disables interaction on this item (and its toggle). */
  disabled?: boolean
  /** Nested child menu items. */
  children?: TreeMenuItem[]
}

export interface TreeMenuProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'className' | 'defaultValue' | 'onChange'
> {
  /**
   * Hierarchical menu item definitions.
   */
  items: TreeMenuItem[]
  /**
   * Controlled active leaf item key.
   */
  value?: TreeMenuKey
  /**
   * Initial active item key when uncontrolled.
   */
  defaultValue?: TreeMenuKey
  /**
   * Callback fired when a leaf item is selected.
   */
  onValueChange?: (key: TreeMenuKey, item: TreeMenuItem) => void
  /**
   * Controlled list of expanded parent item keys.
   */
  expandedKeys?: TreeMenuKey[]
  /**
   * Initial expanded parent keys when uncontrolled.
   * @default []
   */
  defaultExpandedKeys?: TreeMenuKey[]
  /**
   * Callback fired when expanded keys change.
   */
  onExpandedKeysChange?: (keys: TreeMenuKey[]) => void
  /**
   * Allows only one sibling branch to remain expanded at a time.
   * @default false
   */
  accordion?: boolean
  /**
   * Horizontal indentation step per nesting level in pixels.
   * @default 20
   */
  indent?: number
  /**
   * Renders an outer MD3 hairline border around the menu.
   * @default false
   */
  border?: boolean
  /**
   * Disables all items in the tree menu.
   * @default false
   */
  disabled?: boolean
  /**
   * Enables the MD3 ripple effect on menu items.
   * @default false
   */
  ripple?: boolean
  /**
   * Custom class name merged onto the root `<nav>` element.
   */
  className?: string
  /**
   * Native React 19 ref to the rendered `<nav>` element.
   */
  ref?: Ref<HTMLElement>
}

function ChevronDownIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

function collectDescendantKeys(item: TreeMenuItem): TreeMenuKey[] {
  const keys: TreeMenuKey[] = []
  if (!item.children) {
    return keys
  }
  for (const child of item.children) {
    keys.push(child.key)
    keys.push(...collectDescendantKeys(child))
  }
  return keys
}

function hasActiveDescendant(item: TreeMenuItem, activeKey: TreeMenuKey | undefined): boolean {
  if (activeKey === undefined || !item.children) {
    return false
  }
  for (const child of item.children) {
    if (child.key === activeKey || hasActiveDescendant(child, activeKey)) {
      return true
    }
  }
  return false
}

interface TreeBranchProps {
  item: TreeMenuItem
  siblings: TreeMenuItem[]
  level: number
  indent: number
  menuDisabled: boolean
  ripple: boolean
  activeKey: TreeMenuKey | undefined
  expandedSet: Set<TreeMenuKey>
  onSelect: (item: TreeMenuItem) => void
  onToggle: (item: TreeMenuItem, siblings: TreeMenuItem[]) => void
}

function TreeBranch({
  item,
  siblings,
  level,
  indent,
  menuDisabled,
  ripple,
  activeKey,
  expandedSet,
  onSelect,
  onToggle,
}: TreeBranchProps): ReactNode {
  const styles = getTreeMenuItemStyles()
  const isDisabled = menuDisabled || Boolean(item.disabled)
  const rippleRef = useRipple({ disabled: !ripple || isDisabled })

  if (item.type === 'divider') {
    return <div role="separator" className={styles.divider} />
  }

  if (item.type === 'group') {
    return (
      <div role="group" className="flex flex-col">
        {item.label !== undefined && item.label !== null && (
          <div className={styles.groupLabel}>{item.label}</div>
        )}
        <div className="flex flex-col gap-px">
          {item.children?.map((child) => (
            <TreeBranch
              key={String(child.key)}
              item={child}
              siblings={item.children ?? []}
              level={level}
              indent={indent}
              menuDisabled={menuDisabled}
              ripple={ripple}
              activeKey={activeKey}
              expandedSet={expandedSet}
              onSelect={onSelect}
              onToggle={onToggle}
            />
          ))}
        </div>
      </div>
    )
  }

  const hasChildren = Array.isArray(item.children) && item.children.length > 0
  const isExpanded = hasChildren && expandedSet.has(item.key)
  const isActive = activeKey === item.key
  const isActivePath = hasChildren && hasActiveDescendant(item, activeKey)

  const itemStyles = getTreeMenuItemStyles({
    active: isActive,
    activePath: isActivePath,
    expanded: isExpanded,
  })

  return (
    <div className="flex flex-col">
      <button
        ref={rippleRef}
        type="button"
        disabled={isDisabled}
        data-tree-key={String(item.key)}
        data-active={isActive ? '' : undefined}
        data-ripple={ripple ? '' : undefined}
        data-expanded={hasChildren ? (isExpanded ? 'true' : 'false') : undefined}
        aria-expanded={hasChildren ? isExpanded : undefined}
        aria-current={isActive ? 'page' : undefined}
        style={{ paddingLeft: `${12 + level * indent}px` }}
        className={itemStyles.item}
        onClick={() => {
          if (isDisabled) {
            return
          }
          if (hasChildren) {
            onToggle(item, siblings)
          } else {
            onSelect(item)
          }
        }}
      >
        {item.icon !== undefined && item.icon !== null && (
          <span className={itemStyles.icon}>{item.icon}</span>
        )}
        <span className={itemStyles.label}>{item.label}</span>
        {hasChildren && (
          <span className={itemStyles.arrow}>
            <ChevronDownIcon />
          </span>
        )}
      </button>

      {hasChildren && (
        <div
          aria-hidden={!isExpanded}
          data-panel-expanded={isExpanded ? 'true' : 'false'}
          className={itemStyles.collapseOuter}
        >
          <div className={itemStyles.collapseInner}>
            <div className={itemStyles.children}>
              {item.children?.map((child) => (
                <TreeBranch
                  key={String(child.key)}
                  item={child}
                  siblings={item.children ?? []}
                  level={level + 1}
                  indent={indent}
                  menuDisabled={menuDisabled}
                  ripple={ripple}
                  activeKey={activeKey}
                  expandedSet={expandedSet}
                  onSelect={onSelect}
                  onToggle={onToggle}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * Recursive collapsible tree navigation menu with smooth expand transitions.
 */
export function TreeMenu({
  items,
  value: valueProp,
  defaultValue,
  onValueChange,
  expandedKeys: expandedKeysProp,
  defaultExpandedKeys = [],
  onExpandedKeysChange,
  accordion = false,
  indent = 20,
  border = false,
  disabled = false,
  ripple = false,
  className,
  ref,
  ...rest
}: TreeMenuProps): ReactNode {
  const [activeKey, setActiveKey] = useControllableState<TreeMenuKey | undefined>({
    value: valueProp,
    defaultValue,
  })

  const [expandedKeys, setExpandedKeys] = useControllableState<TreeMenuKey[]>({
    value: expandedKeysProp,
    defaultValue: defaultExpandedKeys,
    onChange: onExpandedKeysChange,
  })

  const expandedSet = new Set(expandedKeys)
  const rootStyles = getTreeMenuRootStyles(border)

  const handleSelect = (item: TreeMenuItem): void => {
    setActiveKey(item.key)
    onValueChange?.(item.key, item)
  }

  const handleToggle = (item: TreeMenuItem, siblings: TreeMenuItem[]): void => {
    const next = new Set(expandedKeys)
    if (next.has(item.key)) {
      next.delete(item.key)
      for (const desc of collectDescendantKeys(item)) {
        next.delete(desc)
      }
      setExpandedKeys([...next])
      return
    }

    if (accordion) {
      for (const sibling of siblings) {
        if (sibling.key === item.key) {
          continue
        }
        next.delete(sibling.key)
        for (const desc of collectDescendantKeys(sibling)) {
          next.delete(desc)
        }
      }
    }

    next.add(item.key)
    setExpandedKeys([...next])
  }

  return (
    <nav {...rest} ref={ref} className={cn(rootStyles.root, className)}>
      {items.map((item) => (
        <TreeBranch
          key={String(item.key)}
          item={item}
          siblings={items}
          level={0}
          indent={indent}
          menuDisabled={disabled}
          ripple={ripple}
          activeKey={activeKey}
          expandedSet={expandedSet}
          onSelect={handleSelect}
          onToggle={handleToggle}
        />
      ))}
    </nav>
  )
}
