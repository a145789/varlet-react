import { tv } from '../../utils/tv'

export type MenuRadius = 'normal' | 'large'

const menuTv = tv({
  slots: {
    positioner: 'z-[var(--z-popover)] outline-none',
    popup: [
      'min-w-[160px] bg-surface-container py-1 text-on-surface shadow-elevation-3 outline-none', // vue: --menu-background-color
      'origin-[var(--transform-origin)]',
      'will-change-[opacity,scale,transform] transform-gpu',
      'transition-[opacity,scale,transform] duration-200 ease-standard',
      'data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.8]',
      'data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.8]',
      'data-[instant]:transition-none',
    ],
    item: [
      'flex w-full min-h-[38px] cursor-pointer select-none items-center gap-2.5 px-3 py-1.5 text-sm leading-5 text-on-surface outline-none',
      'transition-colors',
      'data-[highlighted]:bg-on-surface/8',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    itemIcon: 'inline-flex shrink-0 items-center justify-center text-on-surface-variant',
    separator: [
      'my-1 h-px bg-outline-variant',
      'data-[orientation=vertical]:mx-1 data-[orientation=vertical]:my-0 data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-px',
    ],
    group: 'flex flex-col',
    groupLabel: 'select-none px-3 py-1.5 text-xs font-medium leading-4 text-on-surface-variant',
  },
  variants: {
    radius: {
      normal: {
        popup: 'rounded-shape-xs', // vue: --menu-border-radius
      },
      large: {
        popup: 'rounded-shape-lg', // vue: --menu-large-border-radius
      },
    },
    danger: {
      true: {
        item: 'text-danger data-[highlighted]:bg-danger/8',
        itemIcon: 'text-danger',
      },
    },
  },
  defaultVariants: {
    radius: 'normal',
  },
})

export interface MenuStyleOptions {
  danger?: boolean
  radius?: MenuRadius
}

export interface MenuSlots {
  positioner: string
  popup: string
  item: string
  itemIcon: string
  separator: string
  group: string
  groupLabel: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Menu.
 */
export function getMenuStyles(options: boolean | MenuStyleOptions = {}): MenuSlots {
  const normalized: MenuStyleOptions = typeof options === 'boolean' ? { danger: options } : options
  const slots = menuTv(normalized)
  return {
    positioner: slots.positioner(),
    popup: slots.popup(),
    item: slots.item(),
    itemIcon: slots.itemIcon(),
    separator: slots.separator(),
    group: slots.group(),
    groupLabel: slots.groupLabel(),
  }
}
