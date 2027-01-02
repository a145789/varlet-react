import { tv } from '../../utils/tv'

const bottomNavigationTv = tv({
  slots: {
    root: [
      'relative z-[var(--z-base)] flex w-full min-h-[50px] items-stretch',
      'bg-surface-container text-on-surface-variant',
      'transition-[background-color,border-color] duration-250 ease-standard',
      'select-none',
    ],
    placeholder: 'w-full shrink-0',
    fab: [
      'absolute top-0 -translate-y-1/2 z-10',
      'inline-flex size-[50px] items-center justify-center overflow-hidden rounded-shape-md',
      'transition-[right] duration-250 ease-standard',
    ],
    item: [
      'relative flex flex-1 flex-col items-center justify-center overflow-hidden px-1 py-1.5',
      'bg-transparent border-0 outline-none cursor-pointer leading-none',
      'text-on-surface-variant transition-[color,background-color] duration-250 ease-standard',
      'disabled:text-text-disabled disabled:opacity-[var(--opacity-disabled)] disabled:cursor-not-allowed',
    ],
    iconContainer: [
      'relative inline-flex items-center justify-center rounded-full',
      'text-[22px] transition-[background-color,color,scale,opacity] duration-250 ease-standard',
    ],
    label: [
      'mt-[5px] text-xs leading-none whitespace-nowrap truncate max-w-full',
      'transition-[font-size,scale,transform] duration-200 ease-standard',
    ],
  },
  variants: {
    fixed: {
      true: {
        root: 'fixed bottom-0 left-0 right-0 z-[var(--z-nav)]',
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
        iconContainer: 'w-[58px] h-[30px] max-w-[58px]',
        label: 'mt-1.5',
      },
      false: {},
    },
    fabPlacement: {
      center: {
        fab: 'right-[calc(50%-25px)]',
      },
      right: {
        fab: 'right-1',
      },
    },
    fabSpacing: {
      none: {},
      'right-half': {
        item: 'mr-[25px]',
      },
      'left-half': {
        item: 'ml-[25px]',
      },
      'right-edge': {
        item: 'mr-[54px]',
      },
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
        item: 'text-primary bg-primary-container',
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
    fabPlacement: 'center',
    fabSpacing: 'none',
    animated: true,
    active: false,
  },
})

export type BottomNavigationFabPlacement = 'center' | 'right'
export type BottomNavigationItemFabSpacing = 'none' | 'right-half' | 'left-half' | 'right-edge'

export interface BottomNavigationRootStyleOptions {
  fixed?: boolean
  border?: boolean
  safeArea?: boolean
  variant?: boolean
  fabPlacement?: BottomNavigationFabPlacement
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
  fabSpacing?: BottomNavigationItemFabSpacing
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
