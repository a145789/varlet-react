import { tv } from '../../utils/tv'

const indexBarTv = tv({
  slots: {
    root: 'relative w-full',
    list: [
      'fixed right-0 top-1/2 left-auto bottom-auto transform-[translate(0,-50%)]', // vue: --index-bar-list-right@right --index-bar-list-top@top --index-bar-list-left@left --index-bar-list-bottom@bottom --index-bar-list-transform@transform
      'list-none p-0 m-0',
    ],
    listItem: [
      'flex items-center justify-center h-3.5 px-2.5 py-0', // vue: --index-bar-list-item-height --index-bar-list-item-padding
      'cursor-pointer text-2xs leading-[inherit] text-primary', // vue: --index-bar-list-item-font-size --index-bar-list-item-color@color
    ],
    anchor: 'w-full',
    anchorHeader: [
      'px-4 py-2 text-sm font-medium',
      'bg-surface-container-low text-on-surface-variant',
      'transition-colors duration-150',
    ],
  },
  variants: {
    stickyMode: {
      none: {},
      css: {
        anchorHeader: 'sticky',
      },
      fixed: {
        anchorHeader: 'relative',
      },
    },
    active: {
      true: {
        listItem: 'text-danger', // vue: --index-bar-list-item-active-color@color
        anchorHeader: 'text-primary bg-surface-container',
      },
      false: {},
    },
  },
  defaultVariants: {
    stickyMode: 'none',
    active: false,
  },
})

export interface IndexBarRootSlots {
  root: string
  list: string
}

export function getIndexBarRootStyles(): IndexBarRootSlots {
  const slots = indexBarTv()
  return {
    root: slots.root(),
    list: slots.list(),
  }
}

export function getIndexBarListItemStyles(active = false): string {
  return indexBarTv({ active }).listItem()
}

export interface IndexAnchorStyleOptions {
  sticky?: boolean
  stickyCssMode?: boolean
  active?: boolean
}

export interface IndexAnchorSlots {
  anchor: string
  anchorHeader: string
}

export function getIndexAnchorStyles(options: IndexAnchorStyleOptions = {}): IndexAnchorSlots {
  const stickyMode = !options.sticky ? 'none' : options.stickyCssMode ? 'css' : 'fixed'
  const slots = indexBarTv({ stickyMode, active: options.active })
  return {
    anchor: slots.anchor(),
    anchorHeader: slots.anchorHeader(),
  }
}
