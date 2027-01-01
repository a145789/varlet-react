import { tv } from '../../utils/tv'

export type TabsOrientation = 'horizontal' | 'vertical'
export type TabsDirection = 'horizontal' | 'vertical'
export type TabsScrollable = 'auto' | 'always'
export type TabsIndicatorPosition = 'normal' | 'reverse'
export type TabsIndicatorVariant = 'full' | 'short'

const tabsTv = tv({
  slots: {
    root: 'flex flex-col',
    list: [
      'relative flex shrink-0 overflow-hidden transition-[background-color] duration-250',
      'rounded-[2px] bg-body', // vue: --tabs-radius@border-radius --tabs-background@background-color
    ],
    tab: [
      'relative inline-flex shrink-0 grow basis-auto cursor-pointer select-none items-center justify-center',
      'whitespace-nowrap px-3 py-0 text-sm leading-[normal] font-normal text-on-surface-variant', // vue: --tab-padding@padding-left --tab-padding@padding-right --tab-font-size --tab-active-font-size --tab-font-weight --tab-active-font-weight --tab-inactive-color@color
      'outline-none [-webkit-tap-highlight-color:transparent]',
      'data-[active]:text-primary', // vue: --tab-active-color@color
      'data-[disabled]:cursor-not-allowed data-[disabled]:text-text-disabled', // vue: --tab-disabled-color@color
      'data-[active]:data-[disabled]:text-text-disabled',
    ],
    indicator: [
      'pointer-events-none absolute z-[var(--z-base)] flex items-center justify-center',
      'bg-primary', // vue: --tabs-indicator-background@background-color
      'transition-[width,translate] duration-300',
      '[[hidden]]:hidden',
    ],
    indicatorInner: 'h-full w-full rounded-none bg-inherit', // vue: --tabs-indicator-inner-size --tabs-indicator-border-radius
    panel: 'text-on-surface outline-none',
  },
  variants: {
    orientation: {
      horizontal: {
        list: 'flex-row items-stretch',
        indicator: 'left-0 w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)]',
      },
      vertical: {
        list: 'flex-col items-stretch',
        indicator: 'top-0 h-[var(--active-tab-height)] translate-y-[var(--active-tab-top)]',
      },
    },
    itemDirection: {
      horizontal: {
        list: 'h-11', // vue: --tabs-item-horizontal-height@height
        tab: 'flex-row',
      },
      vertical: {
        list: 'h-[66px]', // vue: --tabs-item-vertical-height@height
        tab: 'flex-col',
      },
    },
    indicatorPosition: {
      normal: {},
      reverse: {},
    },
    fixedBottom: {
      true: {
        list: 'fixed bottom-0 left-0 right-0 z-[var(--z-nav)] w-full',
      },
      false: {},
    },
    safeArea: {
      true: {
        list: 'box-content pb-[env(safe-area-inset-bottom)]',
      },
      false: {},
    },
    scrollable: {
      auto: {},
      always: {},
    },
    animated: {
      true: {
        panel: 'transition-[transform,opacity] duration-300 ease-standard will-change-transform',
      },
      false: {},
    },
    short: {
      true: {},
      false: {},
    },
  },
  compoundVariants: [
    // Horizontal tabs reserve 12px inline padding on the bar; vertical tabs use their full width.
    {
      orientation: 'horizontal',
      class: {
        list: 'px-3', // vue: --tabs-padding@padding-left --tabs-padding@padding-right
      },
    },

    // Scroll containers mirror Vue's `.var-tabs__tab-wrap` overflow rules.
    {
      orientation: 'horizontal',
      scrollable: 'auto',
      class: {
        list: 'overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
      },
    },
    {
      orientation: 'horizontal',
      scrollable: 'always',
      class: {
        list: 'overflow-x-scroll overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
      },
    },
    {
      orientation: 'vertical',
      scrollable: 'auto',
      class: {
        list: 'overflow-x-hidden overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
      },
    },
    {
      orientation: 'vertical',
      scrollable: 'always',
      class: {
        list: 'overflow-x-hidden overflow-y-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
      },
    },

    // Indicator edge placement.
    {
      orientation: 'horizontal',
      indicatorPosition: 'normal',
      class: {
        indicator: 'bottom-0',
      },
    },
    {
      orientation: 'horizontal',
      indicatorPosition: 'reverse',
      class: {
        indicator: 'top-0',
      },
    },
    {
      orientation: 'vertical',
      indicatorPosition: 'normal',
      class: {
        indicator: 'left-0',
      },
    },
    {
      orientation: 'vertical',
      indicatorPosition: 'reverse',
      class: {
        indicator: 'right-0',
      },
    },

    // Full indicator thickness.
    {
      orientation: 'horizontal',
      short: false,
      class: {
        indicator: 'h-0.5', // vue: --tabs-indicator-size@height
      },
    },
    {
      orientation: 'vertical',
      short: false,
      class: {
        indicator: 'w-0.5', // vue: --tabs-indicator-size@width
      },
    },

    // Short pill indicator matching Vue Varlet MD3 (3px thickness, 32px inner pill, 3px corners).
    {
      orientation: 'horizontal',
      indicatorPosition: 'normal',
      short: true,
      class: {
        indicator: 'h-[3px] bg-transparent', // vue: --tabs-short-indicator-size@height
        indicatorInner: 'h-full w-8 max-w-full rounded-t-[3px] bg-primary', // vue: --tabs-short-indicator-inner-size@width --tabs-short-indicator-border-radius@border-top-left-radius --tabs-short-indicator-border-radius@border-top-right-radius
      },
    },
    {
      orientation: 'horizontal',
      indicatorPosition: 'reverse',
      short: true,
      class: {
        indicator: 'h-[3px] bg-transparent', // vue: --tabs-short-indicator-size@height
        indicatorInner: 'h-full w-8 max-w-full rounded-b-[3px] bg-primary', // vue: --tabs-short-indicator-inner-size@width --tabs-short-indicator-border-radius@border-bottom-left-radius --tabs-short-indicator-border-radius@border-bottom-right-radius
      },
    },
    {
      orientation: 'vertical',
      indicatorPosition: 'normal',
      short: true,
      class: {
        indicator: 'w-[3px] bg-transparent', // vue: --tabs-short-indicator-size@width
        indicatorInner: 'h-8 w-full max-h-full rounded-r-[3px] bg-primary', // vue: --tabs-short-indicator-inner-size@height --tabs-short-indicator-border-radius@border-top-right-radius --tabs-short-indicator-border-radius@border-bottom-right-radius
      },
    },
    {
      orientation: 'vertical',
      indicatorPosition: 'reverse',
      short: true,
      class: {
        indicator: 'w-[3px] bg-transparent', // vue: --tabs-short-indicator-size@width
        indicatorInner: 'h-8 w-full max-h-full rounded-l-[3px] bg-primary', // vue: --tabs-short-indicator-inner-size@height --tabs-short-indicator-border-radius@border-top-left-radius --tabs-short-indicator-border-radius@border-bottom-left-radius
      },
    },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    itemDirection: 'horizontal',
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
