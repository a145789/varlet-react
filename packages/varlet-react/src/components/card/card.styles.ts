import { tv } from 'tailwind-variants'

export type CardVariant = 'elevated' | 'filled' | 'outlined'
export type CardFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'
export type CardLayout = 'column' | 'row'

const cardTv = tv({
  slots: {
    root: [
      'relative flex w-full overflow-hidden rounded-[12px] text-on-surface',
      'transition-[background-color,color,border-color,box-shadow] duration-[250ms] ease-[cubic-bezier(0.45,0.19,0.06,0.89)]',
    ],
    image: 'block shrink-0 transition-[width,height] duration-[250ms]',
    container: 'flex min-w-0 flex-1 flex-col',
    header: 'flex flex-col gap-1 px-4 pt-4 last:pb-4',
    title: 'break-words text-base font-medium leading-[22px] text-[var(--card-title-color)]',
    subtitle: 'break-words text-sm leading-[22px] text-on-surface-variant',
    body: 'px-4 pt-4 last:pb-4 text-sm leading-[22px] text-on-surface-variant',
    description:
      'break-words px-4 pt-8 first:pt-4 last:pb-4 text-sm leading-[22px] text-on-surface-variant',
    footer: 'flex items-center justify-end gap-2 px-4 pt-4 pb-4',
    extra: 'flex items-center justify-end gap-2 px-4 pt-8 pb-4',
    hoverOverlay:
      'pointer-events-none absolute inset-0 bg-on-surface opacity-0 transition-opacity duration-200',
    floatingOverlay: [
      'fixed inset-0 z-50 flex flex-col overflow-auto text-on-surface',
      'transition-[opacity,background-color,color] ease-[cubic-bezier(0.45,0.19,0.06,0.89)]',
      'starting:opacity-0',
    ],
    floatingContent: 'px-4 pb-20 pt-2 text-sm leading-[22px] text-on-surface-variant',
    closeButton: [
      'fixed right-4 bottom-4 z-[51] inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full',
      'bg-primary-container text-on-primary-container var-elevation-6 outline-none',
      'transition-[opacity,transform,scale] duration-200 hover:brightness-110 active:scale-95',
      'focus-visible:ring-2 focus-visible:ring-primary/40',
    ],
  },
  variants: {
    variant: {
      elevated: {
        root: 'bg-[var(--card-surface-low-background)]',
        floatingOverlay: 'bg-[var(--card-surface-low-background)]',
      },
      filled: {
        root: 'bg-surface-container-highest',
        floatingOverlay: 'bg-surface-container-highest',
      },
      outlined: {
        root: 'border border-outline bg-transparent',
        floatingOverlay: 'bg-[var(--card-surface-low-background)]',
      },
    },
    layout: {
      column: {
        root: 'flex-col',
        image: 'h-[188px] w-full',
      },
      row: {
        root: 'min-h-[140px] flex-row',
        image: 'h-auto w-[140px] self-stretch',
        title: 'truncate leading-normal',
        subtitle: 'line-clamp-2 leading-normal',
        body: 'leading-normal',
        description: 'pt-4 leading-normal',
        extra: 'pt-4',
      },
    },
    fit: {
      fill: { image: 'object-fill' },
      contain: { image: 'object-contain' },
      cover: { image: 'object-cover' },
      none: { image: 'object-none' },
      'scale-down': { image: 'object-scale-down' },
    },
    interactive: {
      true: {
        root: [
          'cursor-pointer outline-none',
          'before:pointer-events-none before:absolute before:inset-0 before:bg-on-surface before:opacity-0',
          'before:transition-opacity before:duration-200 hover:before:opacity-[0.06] active:before:opacity-[0.1]',
          'focus-visible:ring-2 focus-visible:ring-primary/40',
        ],
      },
      false: {},
    },
    hoverable: {
      true: {
        root: 'cursor-pointer',
      },
      false: {},
    },
  },
  defaultVariants: {
    variant: 'elevated',
    layout: 'column',
    fit: 'cover',
    interactive: false,
    hoverable: false,
  },
})

export interface CardSlots {
  root: string
  image: string
  container: string
  header: string
  title: string
  subtitle: string
  body: string
  description: string
  footer: string
  extra: string
  hoverOverlay: string
  floatingOverlay: string
  floatingContent: string
  closeButton: string
}

export interface CardStyleOptions {
  variant?: CardVariant
  layout?: CardLayout
  fit?: CardFit
  interactive?: boolean
  hoverable?: boolean
}

export function getCardStyles(options: CardStyleOptions = {}): CardSlots {
  const slots = cardTv(options)
  return {
    root: slots.root(),
    image: slots.image(),
    container: slots.container(),
    header: slots.header(),
    title: slots.title(),
    subtitle: slots.subtitle(),
    body: slots.body(),
    description: slots.description(),
    footer: slots.footer(),
    extra: slots.extra(),
    hoverOverlay: slots.hoverOverlay(),
    floatingOverlay: slots.floatingOverlay(),
    floatingContent: slots.floatingContent(),
    closeButton: slots.closeButton(),
  }
}
