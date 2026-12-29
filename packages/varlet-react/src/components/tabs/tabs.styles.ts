import { tv } from 'tailwind-variants'

export type TabsOrientation = 'horizontal' | 'vertical'
export type TabsVariant = 'primary' | 'secondary'
export type TabsColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'

const tabsTv = tv({
  slots: {
    root: 'flex',
    list: 'relative flex shrink-0 border-outline/40 bg-surface',
    tab: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden',
      'whitespace-nowrap px-4 min-h-12 text-md font-medium text-on-surface-variant',
      'transition-colors duration-200 select-none outline-none',
      'hover:bg-on-surface/5',
      'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40',
      'data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    indicator: 'pointer-events-none absolute transition-all duration-200 ease-out',
    panel:
      'flex-1 p-4 text-on-surface outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
  },
  variants: {
    orientation: {
      horizontal: {
        root: 'flex-col',
        list: 'flex-row items-center border-b',
        indicator:
          'bottom-0 left-0 w-[var(--active-tab-width)] translate-x-[var(--active-tab-left)]',
      },
      vertical: {
        root: 'flex-row',
        list: 'flex-col items-stretch border-r',
        indicator: 'top-0 right-0 h-[var(--active-tab-height)] translate-y-[var(--active-tab-top)]',
      },
    },
    variant: {
      primary: {
        tab: 'flex-col gap-1 py-2.5',
      },
      secondary: {
        tab: 'flex-row gap-2 py-2.5 data-[active]:text-on-surface',
      },
    },
    color: {
      primary: {
        indicator: 'bg-primary',
      },
      info: {
        indicator: 'bg-info',
      },
      success: {
        indicator: 'bg-success',
      },
      warning: {
        indicator: 'bg-warning',
      },
      danger: {
        indicator: 'bg-danger',
      },
    },
  },
  compoundVariants: [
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
      class: { indicator: 'h-[3px] rounded-t-full' },
    },
    { orientation: 'horizontal', variant: 'secondary', class: { indicator: 'h-[2px]' } },
    {
      orientation: 'vertical',
      variant: 'primary',
      class: { indicator: 'w-[3px] rounded-l-full' },
    },
    { orientation: 'vertical', variant: 'secondary', class: { indicator: 'w-[2px]' } },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    variant: 'primary',
    color: 'primary',
  },
})

export interface TabsStyleOptions {
  orientation?: TabsOrientation
  variant?: TabsVariant
  color?: TabsColor
}

export interface TabsSlots {
  root: string
  list: string
  tab: string
  indicator: string
  panel: string
}

export function getTabsStyles(options: TabsStyleOptions = {}): TabsSlots {
  const slots = tabsTv(options)
  return {
    root: slots.root(),
    list: slots.list(),
    tab: slots.tab(),
    indicator: slots.indicator(),
    panel: slots.panel(),
  }
}
