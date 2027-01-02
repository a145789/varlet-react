import { tv } from '../../utils/tv'

const treeMenuTv = tv({
  slots: {
    root: [
      'flex w-full flex-col gap-px bg-surface-container px-2 py-2 text-on-surface-variant select-none',
      '[-webkit-tap-highlight-color:transparent]',
    ],
    groupLabel:
      'flex h-8 min-w-0 items-center truncate px-4 text-xs leading-normal text-on-surface-variant',
    divider: 'my-2 h-px w-full bg-on-surface/12',
    item: [
      'relative flex h-12 w-full min-w-0 cursor-pointer items-center overflow-hidden rounded-shape-2xl border-0 bg-transparent px-4 text-left text-sm text-on-surface-variant outline-none select-none',
      'transition-[background-color,color] duration-250 ease-standard',
      'active:bg-state-pressed',
      'disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-transparent disabled:active:bg-transparent',
    ],
    icon: 'mr-3 inline-flex size-6 shrink-0 items-center justify-center text-2xl',
    label: 'flex h-12 min-w-0 flex-1 items-center truncate text-sm leading-normal',
    arrow: [
      '[transform:rotate(-90deg)]',
      'ml-2 inline-flex size-5 shrink-0 items-center justify-center text-on-surface-variant',
      'text-xl transition-[color,rotate,transform] duration-250 ease-standard',
    ],
    collapseOuter: 'grid transition-[grid-template-rows,opacity] duration-250 ease-standard',
    collapseInner: 'overflow-hidden',
    children: 'flex flex-col gap-px',
  },
  variants: {
    border: {
      true: {
        root: 'border-r border-outline-variant',
      },
      false: {},
    },
    active: {
      true: {
        item: 'bg-info-container/72 text-on-info-container',
        arrow: 'text-on-info-container',
      },
      false: {
        item: 'hover:bg-state-hover',
      },
    },
    activePath: {
      true: {
        item: 'text-on-info-container',
        arrow: 'text-on-info-container',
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
        item: 'text-on-info-container',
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
