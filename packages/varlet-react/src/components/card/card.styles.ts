import { tv } from '../../utils/tv'

export type CardVariant = 'elevated' | 'filled' | 'outlined'
export type CardFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'
export type CardLayout = 'column' | 'row'

const cardTv = tv({
  slots: {
    root: [
      'relative flex w-full overflow-hidden rounded-shape-md text-on-surface',
      'transition-[background-color,color,border-color,box-shadow] duration-250 ease-standard',
    ],
    image: 'block shrink-0 transition-[width,height] duration-250',
    container: 'flex min-w-0 flex-1 flex-col pb-4',
    header: 'flex flex-col',
    headerBlock: 'gap-1 px-4 pt-4 last:pb-4',
    title: 'break-words px-4 mt-4 text-base font-medium leading-[inherit] text-card-title',
    subtitle: 'break-words px-4 mt-1 text-sm leading-[inherit] text-on-surface-variant',
    body: ['px-4 mt-4 text-sm leading-[inherit] text-on-surface-variant', 'last:pb-4'],
    description: 'break-all px-4 mt-8 text-sm leading-[inherit] text-on-surface-variant',
    footer: ['flex items-center justify-end gap-2', 'px-4', 'mt-8', 'pb-4'],
    extra: ['flex items-center justify-end gap-2', 'px-4', 'mt-8'],
    hoverOverlay:
      'pointer-events-none absolute inset-0 bg-on-surface opacity-0 transition-opacity duration-200',
    floatingOverlay: [
      'fixed inset-0 z-[var(--z-overlay)] flex flex-col overflow-auto text-on-surface',
      'transition-[opacity,background-color,color] ease-standard',
      'starting:opacity-0',
    ],
    floatingContent: 'px-4 pb-20 pt-2 text-sm leading-[inherit] text-on-surface-variant',
    closeButton: [
      'fixed right-4 bottom-4 z-[var(--z-popover)] inline-flex cursor-pointer items-center justify-center',
      'size-14 rounded-shape-md',
      'bg-primary-container text-card-floating-buttons',
      'text-on-primary-container',
      'shadow-elevation-6 outline-none transition-[opacity,transform,scale] duration-200 active:scale-95',
      '[&>svg]:size-6',
    ],
  },
  variants: {
    variant: {
      elevated: {
        root: 'bg-card-background',
        floatingOverlay: 'bg-card-background',
      },
      filled: {
        root: 'bg-surface-container-highest',
        floatingOverlay: 'bg-surface-container-highest',
      },
      outlined: {
        root: 'border border-outline bg-transparent',
        floatingOverlay: 'bg-transparent',
      },
    },
    layout: {
      column: {
        root: 'flex-col leading-[22px]',
        image: 'h-47 w-full',
      },
      row: {
        root: 'min-h-35 flex-row leading-[1.5]',
        image: 'h-auto w-35 self-stretch',
        title: 'truncate max-w-full mt-4',
        subtitle: 'line-clamp-2 mt-1',
        body: 'mt-4 max-w-full',
        footer: 'absolute right-3.25 bottom-2.25 p-0',
        extra: 'absolute right-3.25 bottom-2.25 p-0',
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
  headerBlock: string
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
    headerBlock: slots.headerBlock(),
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
