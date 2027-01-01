import { tv } from '../../utils/tv'

const bottomNavigationTv = tv({
  slots: {
    root: [
      'relative z-[var(--z-base)] flex w-full min-h-[50px] items-stretch', // vue: --bottom-navigation-height@min-height --bottom-navigation-z-index@z-index
      'bg-surface-container text-on-surface-variant', // vue: --bottom-navigation-background-color
      'transition-[background-color,border-color] duration-250 ease-standard',
      'select-none',
    ],
    placeholder: 'w-full shrink-0',
    fab: [
      'absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-10',
      'inline-flex size-[50px] items-center justify-center overflow-hidden rounded-shape-md', // vue: --bottom-navigation-height --bottom-navigation-height@width --bottom-navigation-fab-border-radius
    ],
    item: [
      'relative flex flex-1 flex-col items-center justify-center overflow-hidden px-1 py-1.5',
      'bg-transparent border-0 outline-none cursor-pointer leading-none', // vue: --bottom-navigation-item-line-height
      'text-on-surface-variant transition-[color,background-color] duration-250 ease-standard', // vue: --bottom-navigation-item-inactive-color@color
      'disabled:text-text-disabled disabled:opacity-[var(--opacity-disabled)] disabled:cursor-not-allowed',
    ],
    iconContainer: [
      'relative inline-flex items-center justify-center rounded-full', // vue: --bottom-navigation-item-variant-icon-container-border-radius
      'text-[22px] transition-[background-color,color,scale,opacity] duration-250 ease-standard', // vue: --bottom-navigation-item-icon-size@font-size
    ],
    label: [
      'mt-[5px] text-xs leading-none whitespace-nowrap truncate max-w-full', // vue: --bottom-navigation-item-font-size --bottom-navigation-item-icon-margin-bottom@margin-top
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
        root: 'border-t border-outline', // vue: --bottom-navigation-border-color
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
        root: 'min-h-[66px]', // vue: --bottom-navigation-variant-height@min-height
        item: 'pb-1.5',
        iconContainer: 'w-[58px] h-[30px] max-w-[58px]', // vue: --bottom-navigation-item-variant-icon-container-height --bottom-navigation-item-variant-icon-container-max-width
        label: 'mt-1.5', // vue: --bottom-navigation-item-variant-icon-margin-bottom@margin-top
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
        item: 'text-primary bg-bottom-navigation-item-active-background', // vue: --bottom-navigation-item-active-color@color --bottom-navigation-item-active-background-color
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
        iconContainer: 'bg-info-container text-on-info-container', // vue: --bottom-navigation-item-variant-active-background-color --bottom-navigation-item-variant-active-color@color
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
