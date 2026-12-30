import { tv } from 'tailwind-variants'

const bottomNavigationTv = tv({
  slots: {
    root: [
      'relative flex w-full min-h-[80px] items-stretch',
      'bg-surface-container text-on-surface-variant',
      'transition-[background-color,border-color] duration-250',
      'select-none',
    ],
    fab: [
      'absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-10',
      'inline-flex items-center justify-center',
    ],
    item: [
      'relative flex flex-1 flex-col items-center justify-center gap-1 px-1 py-2',
      'bg-transparent border-0 outline-none cursor-pointer',
      'text-on-surface-variant transition-colors duration-200',
      'disabled:text-text-disabled disabled:cursor-not-allowed',
      'focus-visible:bg-on-surface/8',
    ],
    iconContainer: [
      'relative inline-flex items-center justify-center w-16 h-8 rounded-full',
      'text-[22px] transition-[background-color,color] duration-200',
    ],
    label: 'text-sm font-medium leading-4 whitespace-nowrap truncate max-w-full',
  },
  variants: {
    fixed: {
      true: {
        root: 'fixed bottom-0 left-0 right-0 z-40',
      },
      false: {},
    },
    border: {
      true: {
        root: 'border-t border-outline-variant',
      },
      false: {},
    },
    safeArea: {
      true: {
        root: 'pb-[env(safe-area-inset-bottom)]',
      },
      false: {},
    },
    active: {
      true: {
        item: 'text-on-surface',
        iconContainer: 'bg-primary-container text-on-primary-container',
      },
      false: {},
    },
  },
  defaultVariants: {
    fixed: false,
    border: false,
    safeArea: false,
    active: false,
  },
})

export interface BottomNavigationRootStyleOptions {
  fixed?: boolean
  border?: boolean
  safeArea?: boolean
}

export interface BottomNavigationRootSlots {
  root: string
  fab: string
}

export function getBottomNavigationRootStyles(
  options: BottomNavigationRootStyleOptions = {},
): BottomNavigationRootSlots {
  const slots = bottomNavigationTv(options)
  return {
    root: slots.root(),
    fab: slots.fab(),
  }
}

export interface BottomNavigationItemSlots {
  item: string
  iconContainer: string
  label: string
}

export function getBottomNavigationItemStyles(active = false): BottomNavigationItemSlots {
  const slots = bottomNavigationTv({ active })
  return {
    item: slots.item(),
    iconContainer: slots.iconContainer(),
    label: slots.label(),
  }
}
