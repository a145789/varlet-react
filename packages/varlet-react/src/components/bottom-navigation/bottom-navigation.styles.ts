import { tv } from 'tailwind-variants'

const bottomNavigationTv = tv({
  slots: {
    root: [
      'relative flex w-full min-h-[50px] items-stretch',
      'bg-surface-container text-on-surface-variant',
      'transition-[background-color,border-color] duration-[250ms] ease-[var(--cubic-bezier)]',
      'select-none',
    ],
    fab: [
      'absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-10',
      'inline-flex items-center justify-center rounded-[12px]',
    ],
    item: [
      'relative flex flex-1 flex-col items-center justify-center overflow-hidden px-1 py-1.5',
      'bg-transparent border-0 outline-none cursor-pointer',
      'text-on-surface-variant transition-[color,background-color] duration-[250ms] ease-[var(--cubic-bezier)]',
      'hover:text-on-surface',
      'disabled:text-text-disabled disabled:opacity-[var(--opacity-disabled)] disabled:cursor-not-allowed',
      'focus-visible:bg-on-surface/[0.08]',
    ],
    iconContainer: [
      'relative inline-flex items-center justify-center w-[58px] h-[30px] rounded-full',
      'text-[22px] transition-[background-color,color,scale,opacity] duration-[250ms] ease-[var(--cubic-bezier)]',
    ],
    label: 'mt-[6px] text-xs font-medium leading-none whitespace-nowrap truncate max-w-full',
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
      false: {
        iconContainer: 'bg-transparent',
      },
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
