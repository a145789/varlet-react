import { tv } from '../../utils/tv'

const breadcrumbsTv = tv({
  slots: {
    nav: 'var-breadcrumbs text-sm leading-[inherit]',
    list: [
      'flex flex-wrap items-center m-0 p-0 list-none',
      '[&>li:last-child_[data-slot=separator]]:hidden',
    ],
    item: 'var-breadcrumb inline-flex items-center text-on-surface-variant', // vue: --breadcrumb-inactive-color@color
    content: 'inline-flex items-center gap-1 transition-opacity duration-250',
    link: 'text-primary hover:opacity-70 cursor-pointer no-underline bg-transparent border-0 p-0 font-inherit', // vue: --breadcrumb-active-color@color
    current: 'text-on-surface font-medium',
    disabled: 'text-text-disabled opacity-60 cursor-not-allowed pointer-events-none',
    separator:
      'inline-flex items-center mx-2.5 text-sm leading-[inherit] text-on-surface-variant select-none', // vue: --breadcrumb-inactive-color@color --breadcrumb-separator-margin --breadcrumb-separator-font-size
  },
})

export interface BreadcrumbsStyles {
  nav: string
  list: string
  item: string
  content: string
  link: string
  current: string
  disabled: string
  separator: string
}

export function getBreadcrumbsStyles(): BreadcrumbsStyles {
  const slots = breadcrumbsTv()
  return {
    nav: slots.nav(),
    list: slots.list(),
    item: slots.item(),
    content: slots.content(),
    link: slots.link(),
    current: slots.current(),
    disabled: slots.disabled(),
    separator: slots.separator(),
  }
}
