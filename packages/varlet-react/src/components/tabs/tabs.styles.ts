import { tv } from '../../utils/tv'

export type TabsOrientation = 'horizontal' | 'vertical'
export type TabsDirection = 'horizontal' | 'vertical'
export type TabsScrollable = 'auto' | 'always'
export type TabsVariant = 'primary' | 'secondary'
export type TabsColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type TabsIndicatorPosition = 'normal' | 'reverse'
export type TabsIndicatorVariant = 'full' | 'short'

const tabsTv = tv({
  slots: {
    root: 'flex overflow-hidden rounded-[2px]', // vue: --tabs-radius@border-radius
    list: 'relative flex shrink-0 border-outline-variant bg-body transition-[background-color] duration-250', // vue: --tabs-background@background-color
    tab: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden',
      'whitespace-nowrap px-3 text-sm leading-[inherit] font-normal text-on-surface-variant', // vue: --tab-font-size --tab-active-font-size --tab-font-weight --tab-active-font-weight --tab-padding@padding-left --tab-padding@padding-right --tab-inactive-color@color
      'transition-[color,background-color] duration-250 ease-standard select-none outline-none',
      'data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[disabled]:text-text-disabled data-[disabled]:opacity-[var(--opacity-disabled)]', // vue: --tab-disabled-color@color
    ],
    indicator: [
      'pointer-events-none absolute z-[var(--z-base)] flex items-center justify-center',
      'transition-[width,height,translate,transform,background-color] duration-250 ease-standard',
    ],
    indicatorInner: 'h-full w-full rounded-none', // vue: --tabs-indicator-inner-size --tabs-indicator-border-radius
    panel: 'flex-1 p-4 text-on-surface outline-none',
  },
  variants: {
    orientation: {
      horizontal: {
        root: 'flex-col px-3', // vue: --tabs-padding@padding-left --tabs-padding@padding-right
        list: 'flex-row items-center overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        tab: 'h-11', // vue: --tabs-item-horizontal-height
        indicator: 'left-0 w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)]',
      },
      vertical: {
        root: 'flex-row',
        list: 'flex-col items-stretch overflow-x-hidden overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        tab: 'h-[66px]', // vue: --tabs-item-vertical-height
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
        tab: 'flex-row gap-2 h-11', // vue: --tabs-item-horizontal-height
      },
      vertical: {
        tab: 'flex-col gap-1 h-[66px]', // vue: --tabs-item-vertical-height
      },
    },
    fixedBottom: {
      true: {
        root: 'fixed bottom-0 left-0 right-0 z-[var(--z-nav)] w-full',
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
        panel: 'transition-[transform,opacity] duration-250 ease-standard will-change-transform',
      },
      false: {},
    },
    color: {
      primary: {
        indicator: 'bg-primary', // vue: --tabs-indicator-background@background-color
        indicatorInner: 'bg-primary', // vue: --tabs-indicator-background@background-color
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
    { variant: 'primary', color: 'primary', class: { tab: 'data-[active]:text-primary' } }, // vue: --tab-active-color@color
    { variant: 'primary', color: 'info', class: { tab: 'data-[active]:text-info' } },
    { variant: 'primary', color: 'success', class: { tab: 'data-[active]:text-success' } },
    { variant: 'primary', color: 'warning', class: { tab: 'data-[active]:text-warning' } },
    { variant: 'primary', color: 'danger', class: { tab: 'data-[active]:text-danger' } },

    // Full indicator thickness from Vue (primary and secondary share it)
    {
      orientation: 'horizontal',
      short: false,
      class: { indicator: 'h-0.5' }, // vue: --tabs-indicator-size@height
    },
    {
      orientation: 'vertical',
      short: false,
      class: { indicator: 'w-0.5' }, // vue: --tabs-indicator-size@width
    },

    // Short pill indicator matching Vue Varlet MD3 (3px thickness, 32px inner pill, 3px corners)
    {
      orientation: 'horizontal',
      indicatorPosition: 'normal',
      short: true,
      class: {
        indicator: 'h-[3px]', // vue: --tabs-short-indicator-size@height
        indicatorInner: 'h-full w-8 max-w-full rounded-t-[3px]', // vue: --tabs-short-indicator-inner-size@width --tabs-short-indicator-border-radius@border-top-left-radius --tabs-short-indicator-border-radius@border-top-right-radius
      },
    },
    {
      orientation: 'horizontal',
      indicatorPosition: 'reverse',
      short: true,
      class: {
        indicator: 'h-[3px]', // vue: --tabs-short-indicator-size@height
        indicatorInner: 'h-full w-8 max-w-full rounded-b-[3px]', // vue: --tabs-short-indicator-inner-size@width --tabs-short-indicator-border-radius@border-bottom-left-radius --tabs-short-indicator-border-radius@border-bottom-right-radius
      },
    },
    {
      orientation: 'vertical',
      indicatorPosition: 'normal',
      short: true,
      class: {
        indicator: 'w-[3px]', // vue: --tabs-short-indicator-size@width
        indicatorInner: 'h-8 w-full max-h-full rounded-r-[3px]', // vue: --tabs-short-indicator-inner-size@height --tabs-short-indicator-border-radius@border-top-right-radius --tabs-short-indicator-border-radius@border-bottom-right-radius
      },
    },
    {
      orientation: 'vertical',
      indicatorPosition: 'reverse',
      short: true,
      class: {
        indicator: 'w-[3px]', // vue: --tabs-short-indicator-size@width
        indicatorInner: 'h-8 w-full max-h-full rounded-l-[3px]', // vue: --tabs-short-indicator-inner-size@height --tabs-short-indicator-border-radius@border-top-left-radius --tabs-short-indicator-border-radius@border-bottom-left-radius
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
