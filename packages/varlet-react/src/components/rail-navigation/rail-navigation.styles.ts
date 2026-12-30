import { tv } from 'tailwind-variants'

const railNavigationTv = tv({
  slots: {
    root: [
      'flex flex-col items-center gap-1 py-3 min-h-full',
      'bg-surface-container text-on-surface-variant',
      'transition-[width,background-color,border-color] duration-[250ms] ease-[var(--cubic-bezier)]',
      'select-none',
    ],
    start: 'flex flex-col items-center gap-2 w-full py-1 mb-1',
    nav: 'flex flex-col gap-1 w-full flex-1 overflow-x-hidden overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
    end: 'flex flex-col items-center gap-2 w-full mt-auto py-1',
    item: [
      'group relative flex items-center overflow-hidden bg-transparent border-0 outline-none cursor-pointer',
      'text-on-surface-variant transition-[background-color,color,width,padding,opacity] duration-[250ms] ease-[var(--cubic-bezier)]',
      'disabled:text-text-disabled disabled:opacity-[var(--opacity-disabled)] disabled:cursor-not-allowed',
      'focus-visible:bg-on-surface/[0.08]',
    ],
    iconContainer: [
      'relative inline-flex items-center justify-center shrink-0 rounded-full',
      'transition-[background-color,color] duration-[250ms] ease-[var(--cubic-bezier)]',
    ],
    indicator: [
      'pointer-events-none absolute inset-0 rounded-full bg-info-container',
      'origin-center transition-[scale,opacity,background-color] duration-[250ms] ease-[var(--cubic-bezier)]',
    ],
    label: 'text-xs font-medium leading-[1.5] whitespace-nowrap truncate',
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
        root: 'w-[80px] px-0',
        item: 'w-full min-h-[64px] flex-col justify-center py-1.5 px-1 rounded-none',
        iconContainer: [
          'w-14 h-8 text-[24px]',
          'before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-[var(--rail-navigation-item-indicator-hover-background)] before:opacity-0 before:transition-[background-color,opacity] before:duration-150',
        ],
        label: 'mt-1 max-w-full px-1 text-center',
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
        root: 'pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0px,env(safe-area-inset-left))]',
      },
      false: {},
    },
    active: {
      true: {
        indicator: 'scale-x-100 opacity-100',
      },
      false: {
        indicator: 'scale-x-0 opacity-0',
      },
    },
    ripple: {
      true: {
        indicator: 'transition-none',
      },
      false: {},
    },
  },
  compoundVariants: [
    {
      expanded: false,
      active: true,
      class: {
        item: 'text-on-surface',
        iconContainer: 'text-on-info-container',
      },
    },
    {
      expanded: true,
      active: true,
      class: {
        item: 'bg-info-container text-on-info-container',
        iconContainer: 'text-on-info-container',
      },
    },
    {
      expanded: false,
      active: false,
      class: {
        item: 'hover:text-on-surface',
        iconContainer: 'group-hover:before:opacity-100',
      },
    },
    {
      expanded: false,
      active: false,
      ripple: false,
      class: {
        iconContainer:
          'group-active:before:bg-[var(--rail-navigation-item-indicator-pressed-background)] group-active:before:opacity-100',
      },
    },
    {
      expanded: true,
      active: false,
      class: {
        item: 'hover:bg-[var(--rail-navigation-item-indicator-hover-background)] active:bg-[var(--rail-navigation-item-indicator-pressed-background)] hover:text-on-surface',
      },
    },
  ],
  defaultVariants: {
    expanded: false,
    border: false,
    safeArea: false,
    active: false,
    ripple: false,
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
  ripple?: boolean
}

export interface RailNavigationItemSlots {
  item: string
  iconContainer: string
  indicator: string
  label: string
}

export function getRailNavigationItemStyles(
  options: RailNavigationItemStyleOptions = {},
): RailNavigationItemSlots {
  const slots = railNavigationTv(options)
  return {
    item: slots.item(),
    iconContainer: slots.iconContainer(),
    indicator: slots.indicator(),
    label: slots.label(),
  }
}
