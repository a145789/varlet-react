import { tv } from 'tailwind-variants'

const railNavigationTv = tv({
  slots: {
    root: [
      'flex flex-col items-center gap-2 py-3 px-1.5 min-h-full',
      'bg-surface-container-low text-on-surface-variant',
      'transition-[width,background-color,border-color] duration-250 ease-out',
      'select-none',
    ],
    start: 'flex flex-col items-center gap-2 w-full mb-2',
    nav: 'flex flex-col gap-1 w-full flex-1',
    end: 'flex flex-col items-center gap-2 w-full mt-auto pt-2',
    item: [
      'relative flex items-center bg-transparent border-0 outline-none cursor-pointer',
      'text-on-surface-variant transition-[background-color,color,width,padding] duration-200',
      'disabled:text-text-disabled disabled:cursor-not-allowed',
      'focus-visible:bg-on-surface/8',
    ],
    iconContainer: [
      'relative inline-flex items-center justify-center shrink-0 rounded-full',
      'transition-[background-color,color] duration-200',
    ],
    label: 'text-xs font-medium leading-4 whitespace-nowrap truncate',
  },
  variants: {
    expanded: {
      true: {
        root: 'w-[220px] items-stretch px-3',
        start: 'items-stretch',
        end: 'items-stretch',
        item: 'w-full flex-row justify-start gap-3 px-4 py-2.5 rounded-full text-left',
        iconContainer: 'w-6 h-6 text-[20px]',
        label: 'text-sm flex-1',
      },
      false: {
        root: 'w-[80px]',
        item: 'w-full flex-col justify-center gap-1 py-1.5 rounded-2xl',
        iconContainer: 'w-14 h-8 text-[22px]',
        label: 'max-w-full px-1 text-center',
      },
    },
    border: {
      true: {
        root: 'border-r border-outline-variant',
      },
      false: {},
    },
    safeArea: {
      true: {
        root: 'pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.375rem,env(safe-area-inset-left))]',
      },
      false: {},
    },
    active: {
      true: {},
      false: {},
    },
  },
  compoundVariants: [
    {
      expanded: false,
      active: true,
      class: {
        item: 'text-on-surface',
        iconContainer: 'bg-primary-container text-on-primary-container',
      },
    },
    {
      expanded: true,
      active: true,
      class: {
        item: 'bg-primary-container text-on-primary-container',
        iconContainer: 'text-on-primary-container',
      },
    },
    {
      expanded: false,
      active: false,
      class: {
        item: 'hover:text-on-surface',
        iconContainer: 'hover:bg-on-surface/8',
      },
    },
    {
      expanded: true,
      active: false,
      class: {
        item: 'hover:bg-on-surface/8 hover:text-on-surface',
      },
    },
  ],
  defaultVariants: {
    expanded: false,
    border: false,
    safeArea: false,
    active: false,
  },
})

export interface RailNavigationStyleOptions {
  expanded?: boolean
  border?: boolean
  safeArea?: boolean
}

export interface RailNavigationRootSlots {
  root: string
  start: string
  nav: string
  end: string
}

export function getRailNavigationRootStyles(
  options: RailNavigationStyleOptions = {},
): RailNavigationRootSlots {
  const slots = railNavigationTv(options)
  return {
    root: slots.root(),
    start: slots.start(),
    nav: slots.nav(),
    end: slots.end(),
  }
}

export interface RailNavigationItemStyleOptions {
  expanded?: boolean
  active?: boolean
}

export interface RailNavigationItemSlots {
  item: string
  iconContainer: string
  label: string
}

export function getRailNavigationItemStyles(
  options: RailNavigationItemStyleOptions = {},
): RailNavigationItemSlots {
  const slots = railNavigationTv(options)
  return {
    item: slots.item(),
    iconContainer: slots.iconContainer(),
    label: slots.label(),
  }
}
