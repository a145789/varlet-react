import { tv } from 'tailwind-variants'

const bottomNavigationTv = tv({
  slots: {
    root: [
      'relative flex w-full min-h-[50px] items-stretch',
      'bg-surface-container text-on-surface-variant',
      'transition-[background-color,border-color] duration-[250ms] ease-[var(--cubic-bezier)]',
      'select-none',
    ],
    placeholder: 'w-full shrink-0',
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
      'relative inline-flex items-center justify-center rounded-full',
      'text-[22px] transition-[background-color,color,scale,opacity] duration-[250ms] ease-[var(--cubic-bezier)]',
    ],
    label: [
      'mt-[5px] text-xs font-medium leading-none whitespace-nowrap truncate max-w-full',
      'transition-[font-size,scale,transform] duration-200 ease-[var(--cubic-bezier)]',
    ],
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
    variant: {
      true: {
        root: 'min-h-[66px]',
        item: 'pb-1.5',
        iconContainer: 'w-[58px] h-[30px]',
        label: 'mt-[6px]',
      },
      false: {},
    },
    animated: {
      true: {},
      false: {
        item: 'transition-none',
        iconContainer: 'transition-none',
        label: 'transition-none',
      },
    },
    active: {
      true: {
        item: 'text-primary bg-[var(--bottom-navigation-item-active-background-color)]',
      },
      false: {
        iconContainer: 'bg-transparent',
      },
    },
  },
  compoundVariants: [
    {
      variant: true,
      active: true,
      class: {
        item: 'text-on-surface',
        iconContainer: 'bg-info-container text-on-info-container',
      },
    },
    {
      animated: true,
      active: true,
      class: {
        label: 'scale-[1.08]',
      },
    },
  ],
  defaultVariants: {
    fixed: false,
    border: false,
    safeArea: false,
    variant: false,
    animated: true,
    active: false,
  },
})

export interface BottomNavigationRootStyleOptions {
  fixed?: boolean
  border?: boolean
  safeArea?: boolean
  variant?: boolean
}

export interface BottomNavigationRootSlots {
  root: string
  fab: string
  placeholder: string
}

export function getBottomNavigationRootStyles(
  options: BottomNavigationRootStyleOptions = {},
): BottomNavigationRootSlots {
  const slots = bottomNavigationTv(options)
  return {
    root: slots.root(),
    fab: slots.fab(),
    placeholder: slots.placeholder(),
  }
}

export interface BottomNavigationItemStyleOptions {
  active?: boolean
  variant?: boolean
  animated?: boolean
}

export interface BottomNavigationItemSlots {
  item: string
  iconContainer: string
  label: string
}

export function getBottomNavigationItemStyles(
  options: BottomNavigationItemStyleOptions = {},
): BottomNavigationItemSlots {
  const slots = bottomNavigationTv(options)
  return {
    item: slots.item(),
    iconContainer: slots.iconContainer(),
    label: slots.label(),
  }
}
