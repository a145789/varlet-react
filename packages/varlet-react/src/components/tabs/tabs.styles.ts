import { tv } from 'tailwind-variants'

export type TabsOrientation = 'horizontal' | 'vertical'
export type TabsDirection = 'horizontal' | 'vertical'
export type TabsScrollable = 'auto' | 'always'
export type TabsVariant = 'primary' | 'secondary'
export type TabsColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type TabsIndicatorPosition = 'normal' | 'reverse'
export type TabsIndicatorVariant = 'full' | 'short'

const tabsTv = tv({
  slots: {
    root: 'flex overflow-hidden rounded-[2px]',
    list: 'relative flex shrink-0 border-outline-variant bg-surface transition-[background-color] duration-[250ms]',
    tab: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden',
      'whitespace-nowrap px-3 text-sm font-normal text-on-surface-variant',
      'transition-[color,background-color] duration-[250ms] ease-[var(--cubic-bezier)] select-none outline-none',
      'hover:bg-on-surface/[0.06]',
      'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40',
      'data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[disabled]:text-text-disabled data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    indicator: [
      'pointer-events-none absolute z-[1] flex items-center justify-center',
      'transition-[width,height,translate,transform,background-color] duration-[250ms] ease-[var(--cubic-bezier)]',
    ],
    indicatorInner: 'rounded-[inherit]',
    panel:
      'flex-1 p-4 text-on-surface outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
  },
  variants: {
    orientation: {
      horizontal: {
        root: 'flex-col',
        list: 'flex-row items-center overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        tab: 'h-[44px]',
        indicator: 'left-0 w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)]',
      },
      vertical: {
        root: 'flex-row',
        list: 'flex-col items-stretch overflow-x-hidden overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        tab: 'h-[66px]',
        indicator: 'top-0 h-[var(--active-tab-height)] translate-y-[var(--active-tab-top)]',
      },
    },
    indicatorPosition: {
      normal: {},
      reverse: {},
    },
    variant: {
      primary: {
        tab: 'flex-col gap-1',
      },
      secondary: {
        tab: 'flex-row gap-2 data-[active]:text-on-surface',
      },
    },
    itemDirection: {
      horizontal: {
        tab: 'flex-row gap-2 h-[44px]',
      },
      vertical: {
        tab: 'flex-col gap-1 h-[66px]',
      },
    },
    fixedBottom: {
      true: {
        root: 'fixed bottom-0 left-0 right-0 z-[99] w-full',
      },
      false: {},
    },
    safeArea: {
      true: {
        root: 'pb-[env(safe-area-inset-bottom)]',
      },
      false: {},
    },
    scrollable: {
      auto: {},
      always: {
        tab: 'flex-none',
      },
    },
    animated: {
      true: {
        panel:
          'transition-[transform,opacity] duration-[250ms] ease-[var(--cubic-bezier)] will-change-transform',
      },
      false: {},
    },
    color: {
      primary: {
        indicator: 'bg-primary',
        indicatorInner: 'bg-primary',
      },
      info: {
        indicator: 'bg-info',
        indicatorInner: 'bg-info',
      },
      success: {
        indicator: 'bg-success',
        indicatorInner: 'bg-success',
      },
      warning: {
        indicator: 'bg-warning',
        indicatorInner: 'bg-warning',
      },
      danger: {
        indicator: 'bg-danger',
        indicatorInner: 'bg-danger',
      },
    },
    short: {
      true: {
        indicator: 'bg-transparent',
      },
      false: {},
    },
  },
  compoundVariants: [
    // Scrollable 'always' enforces scroll axis overflow explicitly
    {
      orientation: 'horizontal',
      scrollable: 'always',
      class: {
        list: 'overflow-x-scroll overflow-y-hidden',
      },
    },
    {
      orientation: 'vertical',
      scrollable: 'always',
      class: {
        list: 'overflow-x-hidden overflow-y-scroll',
      },
    },

    // Border & indicator edge placement per orientation + indicatorPosition
    {
      orientation: 'horizontal',
      indicatorPosition: 'normal',
      class: {
        list: 'border-b',
        indicator: 'bottom-0',
      },
    },
    {
      orientation: 'horizontal',
      indicatorPosition: 'reverse',
      class: {
        list: 'border-t',
        indicator: 'top-0',
      },
    },
    {
      orientation: 'vertical',
      indicatorPosition: 'normal',
      class: {
        list: 'border-r',
        indicator: 'right-0',
      },
    },
    {
      orientation: 'vertical',
      indicatorPosition: 'reverse',
      class: {
        list: 'border-l',
        indicator: 'left-0',
      },
    },

    // Primary tabs tint the active label with the semantic color
    { variant: 'primary', color: 'primary', class: { tab: 'data-[active]:text-primary' } },
    { variant: 'primary', color: 'info', class: { tab: 'data-[active]:text-info' } },
    { variant: 'primary', color: 'success', class: { tab: 'data-[active]:text-success' } },
    { variant: 'primary', color: 'warning', class: { tab: 'data-[active]:text-warning' } },
    { variant: 'primary', color: 'danger', class: { tab: 'data-[active]:text-danger' } },

    // Indicator thickness & rounding per MD3 primary vs secondary
    {
      orientation: 'horizontal',
      variant: 'primary',
      indicatorPosition: 'normal',
      short: false,
      class: { indicator: 'h-[3px] rounded-t-[3px]' },
    },
    {
      orientation: 'horizontal',
      variant: 'primary',
      indicatorPosition: 'reverse',
      short: false,
      class: { indicator: 'h-[3px] rounded-b-[3px]' },
    },
    {
      orientation: 'horizontal',
      variant: 'secondary',
      short: false,
      class: { indicator: 'h-[2px]' },
    },
    {
      orientation: 'vertical',
      variant: 'primary',
      indicatorPosition: 'normal',
      short: false,
      class: { indicator: 'w-[3px] rounded-l-[3px]' },
    },
    {
      orientation: 'vertical',
      variant: 'primary',
      indicatorPosition: 'reverse',
      short: false,
      class: { indicator: 'w-[3px] rounded-r-[3px]' },
    },
    {
      orientation: 'vertical',
      variant: 'secondary',
      short: false,
      class: { indicator: 'w-[2px]' },
    },

    // Short pill indicator matching Vue Varlet MD3 (3px thickness, 32px inner pill)
    {
      orientation: 'horizontal',
      indicatorPosition: 'normal',
      short: true,
      class: {
        indicator: 'h-[3px]',
        indicatorInner: 'h-full w-8 max-w-full rounded-t-[3px]',
      },
    },
    {
      orientation: 'horizontal',
      indicatorPosition: 'reverse',
      short: true,
      class: {
        indicator: 'h-[3px]',
        indicatorInner: 'h-full w-8 max-w-full rounded-b-[3px]',
      },
    },
    {
      orientation: 'vertical',
      indicatorPosition: 'normal',
      short: true,
      class: {
        indicator: 'w-[3px]',
        indicatorInner: 'h-8 w-full max-h-full rounded-l-[3px]',
      },
    },
    {
      orientation: 'vertical',
      indicatorPosition: 'reverse',
      short: true,
      class: {
        indicator: 'w-[3px]',
        indicatorInner: 'h-8 w-full max-h-full rounded-r-[3px]',
      },
    },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    variant: 'primary',
    color: 'primary',
    indicatorPosition: 'normal',
    fixedBottom: false,
    safeArea: false,
    scrollable: 'auto',
    animated: false,
    short: false,
  },
})

export interface TabsStyleOptions {
  orientation?: TabsOrientation
  itemDirection?: TabsDirection
  variant?: TabsVariant
  color?: TabsColor
  indicatorPosition?: TabsIndicatorPosition
  fixedBottom?: boolean
  safeArea?: boolean
  scrollable?: TabsScrollable
  animated?: boolean
  short?: boolean
}

export interface TabsSlots {
  root: string
  list: string
  tab: string
  indicator: string
  indicatorInner: string
  panel: string
}

export function getTabsStyles(options: TabsStyleOptions = {}): TabsSlots {
  const slots = tabsTv(options)
  return {
    root: slots.root(),
    list: slots.list(),
    tab: slots.tab(),
    indicator: slots.indicator(),
    indicatorInner: slots.indicatorInner(),
    panel: slots.panel(),
  }
}
