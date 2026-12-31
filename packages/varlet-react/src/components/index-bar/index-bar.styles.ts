import { tv } from 'tailwind-variants'

const indexBarTv = tv({
  slots: {
    root: 'relative w-full',
    list: [
      'fixed right-2 top-1/2 -translate-y-1/2',
      'flex flex-col items-center justify-center gap-0.5',
      'py-1.5 px-1 rounded-full',
      'select-none touch-none list-none m-0',
      'text-xs font-medium text-on-surface-variant',
    ],
    listItem: [
      'flex items-center justify-center min-w-[20px] h-[18px] px-1 rounded-full',
      'cursor-pointer transition-[background-color,color,scale,transform] duration-150',
      'hover:bg-on-surface/8',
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
        listItem: 'bg-primary text-on-primary scale-105',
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
