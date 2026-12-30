import { tv } from 'tailwind-variants'

const treeMenuTv = tv({
  slots: {
    root: 'flex flex-col w-full bg-surface text-on-surface select-none',
    groupLabel: 'px-4 pt-3 pb-1 text-xs font-medium text-on-surface-variant tracking-wide',
    divider: 'my-2 h-px w-full bg-[var(--tree-menu-divider-color)]',
    item: [
      'relative overflow-hidden flex items-center w-full min-h-[40px] pr-3 py-2 rounded-none',
      'bg-transparent border-0 outline-none cursor-pointer text-left text-sm',
      'text-on-surface transition-[background-color,color] duration-[250ms] ease-[var(--cubic-bezier)]',
      'hover:bg-[var(--tree-menu-item-hover-background)] active:bg-[var(--tree-menu-item-pressed-background)] focus-visible:bg-on-surface/10',
      'disabled:text-text-disabled disabled:hover:bg-transparent disabled:active:bg-transparent disabled:cursor-not-allowed',
    ],
    icon: 'inline-flex items-center justify-center shrink-0 w-5 h-5 mr-2.5 text-[18px]',
    label: 'flex-1 truncate font-medium',
    arrow: [
      'inline-flex items-center justify-center shrink-0 w-5 h-5 ml-2 text-on-surface-variant',
      'transition-[color,rotate,transform] duration-[250ms] ease-[var(--cubic-bezier)]',
    ],
    collapseOuter:
      'grid transition-[grid-template-rows,opacity] duration-[250ms] ease-[var(--cubic-bezier)]',
    collapseInner: 'overflow-hidden',
    children: 'flex flex-col gap-0.5 pt-0.5',
  },
  variants: {
    border: {
      true: {
        root: 'border border-outline-variant p-2',
      },
      false: {},
    },
    active: {
      true: {
        item: 'bg-primary-container text-on-primary-container hover:bg-primary-container/90',
        arrow: 'text-on-primary-container',
      },
      false: {},
    },
    activePath: {
      true: {
        item: 'text-primary',
      },
      false: {},
    },
    expanded: {
      true: {
        arrow: '[transform:rotate(180deg)]',
        collapseOuter: 'grid-rows-[1fr] opacity-100',
      },
      false: {
        arrow: '[transform:rotate(0deg)]',
        collapseOuter: 'grid-rows-[0fr] opacity-0',
      },
    },
  },
  compoundVariants: [
    {
      active: true,
      activePath: true,
      class: {
        item: 'text-on-primary-container',
      },
    },
  ],
  defaultVariants: {
    border: false,
    active: false,
    activePath: false,
    expanded: false,
  },
})

export interface TreeMenuRootSlots {
  root: string
}

export function getTreeMenuRootStyles(border = false): TreeMenuRootSlots {
  return {
    root: treeMenuTv({ border }).root(),
  }
}

export interface TreeMenuItemStyleOptions {
  active?: boolean
  activePath?: boolean
  expanded?: boolean
}

export interface TreeMenuItemSlots {
  groupLabel: string
  divider: string
  item: string
  icon: string
  label: string
  arrow: string
  collapseOuter: string
  collapseInner: string
  children: string
}

export function getTreeMenuItemStyles(options: TreeMenuItemStyleOptions = {}): TreeMenuItemSlots {
  const slots = treeMenuTv(options)
  return {
    groupLabel: slots.groupLabel(),
    divider: slots.divider(),
    item: slots.item(),
    icon: slots.icon(),
    label: slots.label(),
    arrow: slots.arrow(),
    collapseOuter: slots.collapseOuter(),
    collapseInner: slots.collapseInner(),
    children: slots.children(),
  }
}
