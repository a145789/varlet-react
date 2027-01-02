import { Menu as BaseMenu } from '@base-ui/react/menu'
import type {
  MenuGroupLabelProps as BaseMenuGroupLabelProps,
  MenuGroupProps as BaseMenuGroupProps,
  MenuItemProps as BaseMenuItemProps,
  MenuPopupProps as BaseMenuPopupProps,
  MenuPortalProps as BaseMenuPortalProps,
  MenuPositionerProps as BaseMenuPositionerProps,
} from '@base-ui/react/menu'
import type { SeparatorProps as BaseSeparatorProps } from '@base-ui/react/separator'
import type { ReactNode } from 'react'
import { usePortalContainer } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { getMenuStyles } from './menu.styles'
import type { MenuRadius } from './menu.styles'

export type { MenuRadius }

export interface MenuPortalProps extends BaseMenuPortalProps {}

export interface MenuPositionerProps extends BaseMenuPositionerProps {
  /**
   * Distance in pixels between the trigger and the menu popup.
   * @default 6
   */
  sideOffset?: number
}

export interface MenuPopupProps extends BaseMenuPopupProps {
  /**
   * Corner radius preset for the menu popup (`'normal'` = `4px`, `'large'` = `16px`).
   * @default 'normal'
   */
  radius?: MenuRadius
}

export interface MenuItemProps extends BaseMenuItemProps {
  /**
   * Optional icon rendered before the menu item label.
   */
  icon?: ReactNode
  /**
   * Applies semantic danger styling to the menu item for destructive actions.
   * @default false
   */
  danger?: boolean
}

export interface MenuSeparatorProps extends BaseSeparatorProps {}

export interface MenuGroupProps extends BaseMenuGroupProps {}

export interface MenuGroupLabelProps extends BaseMenuGroupLabelProps {}

function MenuPortal({ container, ...rest }: MenuPortalProps): ReactNode {
  const portalContainer = usePortalContainer()
  return (
    <BaseMenu.Portal
      {...rest}
      container={container !== undefined ? container : (portalContainer ?? undefined)}
    />
  )
}

function MenuPositioner({ sideOffset = 6, className, ...rest }: MenuPositionerProps): ReactNode {
  const styles = getMenuStyles()
  return (
    <BaseMenu.Positioner
      {...rest}
      sideOffset={sideOffset}
      className={(state) =>
        cn(styles.positioner, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

function MenuPopup({ radius = 'normal', className, ...rest }: MenuPopupProps): ReactNode {
  const styles = getMenuStyles({ radius })
  return (
    <BaseMenu.Popup
      {...rest}
      data-radius={radius}
      className={(state) =>
        cn(styles.popup, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

function MenuItem({
  icon,
  danger = false,
  className,
  children,
  ...rest
}: MenuItemProps): ReactNode {
  const styles = getMenuStyles(danger)
  return (
    <BaseMenu.Item
      {...rest}
      className={(state) =>
        cn(styles.item, typeof className === 'function' ? className(state) : className)
      }
    >
      {icon !== undefined && icon !== null && (
        <span className={styles.itemIcon} aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </BaseMenu.Item>
  )
}

function MenuSeparator({ className, ...rest }: MenuSeparatorProps): ReactNode {
  const styles = getMenuStyles()
  return (
    <BaseMenu.Separator
      {...rest}
      className={(state) =>
        cn(styles.separator, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

function MenuGroup({ className, ...rest }: MenuGroupProps): ReactNode {
  const styles = getMenuStyles()
  return (
    <BaseMenu.Group
      {...rest}
      className={(state) =>
        cn(styles.group, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

function MenuGroupLabel({ className, ...rest }: MenuGroupLabelProps): ReactNode {
  const styles = getMenuStyles()
  return (
    <BaseMenu.GroupLabel
      {...rest}
      className={(state) =>
        cn(styles.groupLabel, typeof className === 'function' ? className(state) : className)
      }
    />
  )
}

export interface MenuComponent {
  Root: typeof BaseMenu.Root
  Trigger: typeof BaseMenu.Trigger
  Portal: (props: MenuPortalProps) => ReactNode
  Positioner: (props: MenuPositionerProps) => ReactNode
  Popup: (props: MenuPopupProps) => ReactNode
  Item: (props: MenuItemProps) => ReactNode
  Separator: (props: MenuSeparatorProps) => ReactNode
  Group: (props: MenuGroupProps) => ReactNode
  GroupLabel: (props: MenuGroupLabelProps) => ReactNode
}

export const Menu: MenuComponent = {
  Root: BaseMenu.Root,
  Trigger: BaseMenu.Trigger,
  Portal: MenuPortal,
  Positioner: MenuPositioner,
  Popup: MenuPopup,
  Item: MenuItem,
  Separator: MenuSeparator,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
}
