import { tv } from '../../utils/tv'

const treeMenuTv = tv({
  slots: {
    root: [
      'flex w-full flex-col gap-px bg-surface-container px-2 py-2 text-on-surface-variant select-none', // vue: --tree-menu-background@background-color --tree-menu-padding --tree-menu-item-text-color --tree-menu-item-gap
      '[-webkit-tap-highlight-color:transparent]',
    ],
    groupLabel:
      'flex h-8 min-w-0 items-center truncate px-4 text-xs leading-normal text-on-surface-variant', // vue: --tree-menu-group-label-height --tree-menu-group-label-padding --tree-menu-group-label-font-size --tree-menu-group-label-color@color
    divider: 'my-2 h-px w-full bg-on-surface/12', // vue: --tree-menu-divider-margin --tree-menu-divider-color
    item: [
      'relative flex h-12 w-full min-w-0 cursor-pointer items-center overflow-hidden rounded-shape-2xl border-0 bg-transparent px-4 text-left text-sm text-on-surface-variant outline-none select-none', // vue: --tree-menu-item-height --tree-menu-item-padding --tree-menu-item-border-radius --tree-menu-item-indicator-border-radius --tree-menu-item-text-color
      'transition-[background-color,color] duration-250 ease-standard',
      'active:bg-state-pressed', // vue: --tree-menu-item-pressed-background@background-color
      'disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-transparent disabled:active:bg-transparent', // vue: --tree-menu-item-disabled-opacity
    ],
    icon: 'mr-3 inline-flex size-6 shrink-0 items-center justify-center text-2xl', // vue: --tree-menu-item-icon-size --tree-menu-item-icon-margin-right@margin-right
    label: 'flex h-12 min-w-0 flex-1 items-center truncate text-sm leading-normal', // vue: --tree-menu-item-height --tree-menu-item-label-font-size --tree-menu-item-label-line-height
    arrow: [
      '[transform:rotate(-90deg)]',
      'ml-2 inline-flex size-5 shrink-0 items-center justify-center text-on-surface-variant', // vue: --tree-menu-expand-icon-size --tree-menu-expand-icon-color
      'text-xl transition-[color,rotate,transform] duration-250 ease-standard',
    ],
    collapseOuter: 'grid transition-[grid-template-rows,opacity] duration-250 ease-standard',
    collapseInner: 'overflow-hidden',
    children: 'flex flex-col gap-px',
  },
  variants: {
    border: {
      true: {
        root: 'border-r border-outline', // vue: --tree-menu-border-color
      },
      false: {},
    },
    active: {
      true: {
        item: 'bg-info-container/72 text-on-info-container', // vue: --tree-menu-item-active-background@background-color --tree-menu-item-active-text-color
        arrow: 'text-on-info-container', // vue: --tree-menu-item-active-text-color
      },
      false: {
        item: 'hover:bg-state-hover', // vue: --tree-menu-item-hover-background@background-color
      },
    },
    activePath: {
      true: {
        item: 'text-on-info-container', // vue: --tree-menu-item-active-text-color
        arrow: 'text-on-info-container', // vue: --tree-menu-item-active-text-color
      },
      false: {},
    },
    expanded: {
      true: {
        arrow: '[transform:rotate(0deg)]',
        collapseOuter: 'grid-rows-[1fr] opacity-100',
      },
      false: {
        arrow: '[transform:rotate(-90deg)]',
        collapseOuter: 'grid-rows-[0fr] opacity-0',
      },
    },
  },
  compoundVariants: [
    {
      active: true,
      activePath: true,
      class: {
        item: 'text-on-info-container', // vue: --tree-menu-item-active-text-color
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
