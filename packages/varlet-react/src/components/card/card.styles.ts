import { tv } from '../../utils/tv'

export type CardVariant = 'elevated' | 'filled' | 'outlined'
export type CardFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'
export type CardLayout = 'column' | 'row'

const cardTv = tv({
  slots: {
    root: [
      'relative flex w-full overflow-hidden rounded-shape-md text-on-surface', // vue: --card-border-radius
      'transition-[background-color,color,border-color,box-shadow] duration-250 ease-standard',
    ],
    image: 'block shrink-0 transition-[width,height] duration-250',
    container: 'flex min-w-0 flex-1 flex-col pb-4', // vue: --card-padding
    header: 'flex flex-col',
    headerBlock: 'gap-1 px-4 pt-4 last:pb-4',
    title: 'break-words px-4 mt-4 text-base font-medium leading-[inherit] text-card-title', // vue: --card-title-color@color --card-title-font-size --card-title-margin --card-title-padding
    subtitle: 'break-words px-4 mt-1 text-sm leading-[inherit] text-on-surface-variant', // vue: --card-subtitle-color@color --card-subtitle-font-size --card-subtitle-margin --card-subtitle-padding
    body: [
      'px-4 mt-4 text-sm leading-[inherit] text-on-surface-variant', // vue: --card-content-color@color --card-content-font-size --card-content-margin --card-content-padding
      'last:pb-4',
    ],
    description: 'break-all px-4 mt-8 text-sm leading-[inherit] text-on-surface-variant', // vue: --card-description-color@color --card-description-font-size --card-description-margin --card-description-padding
    footer: [
      'flex items-center justify-end gap-2',
      'px-4', // vue: --card-footer-padding
      'mt-8', // vue: --card-footer-margin
      'pb-4',
    ],
    extra: [
      'flex items-center justify-end gap-2',
      'px-4', // vue: --card-footer-padding
      'mt-8', // vue: --card-footer-margin
    ],
    hoverOverlay:
      'pointer-events-none absolute inset-0 bg-on-surface opacity-0 transition-opacity duration-200',
    floatingOverlay: [
      'fixed inset-0 z-[var(--z-overlay)] flex flex-col overflow-auto text-on-surface',
      'transition-[opacity,background-color,color] ease-standard',
      'starting:opacity-0',
    ],
    floatingContent: 'px-4 pb-20 pt-2 text-sm leading-[inherit] text-on-surface-variant',
    closeButton: [
      'fixed right-4 bottom-4 z-[var(--z-popover)] inline-flex cursor-pointer items-center justify-center', // vue: --card-floating-buttons-bottom@bottom --card-floating-buttons-right@right
      'size-14 rounded-shape-md', // vue: --card-close-button-border-radius --card-close-button-size
      'bg-primary-container text-card-floating-buttons', // vue: --card-close-button-primary-color --card-floating-buttons-color@color
      'text-on-primary-container', // vue: --card-close-button-text-color
      'shadow-elevation-6 outline-none transition-[opacity,transform,scale] duration-200 active:scale-95',
      '[&>svg]:size-6', // vue: --card-close-button-icon-size
    ],
  },
  variants: {
    variant: {
      elevated: {
        root: 'bg-card-background', // vue: --card-background@background-color
        floatingOverlay: 'bg-card-background', // vue: --card-background@background-color
      },
      filled: {
        root: 'bg-surface-container-highest', // vue: --card-filled-background@background-color
        floatingOverlay: 'bg-surface-container-highest', // vue: --card-filled-background@background-color
      },
      outlined: {
        root: 'border border-outline bg-transparent', // vue: --card-outline-color@border-color --card-outlined-background@background-color
        floatingOverlay: 'bg-transparent', // vue: --card-outlined-background@background-color
      },
    },
    layout: {
      column: {
        root: 'flex-col leading-[22px]', // vue: --card-line-height
        image: 'h-47 w-full', // vue: --card-image-height --card-image-width
      },
      row: {
        root: 'min-h-35 flex-row leading-[1.5]', // vue: --card-row-height@min-height --card-row-line-height
        image: 'h-auto w-35 self-stretch', // vue: --card-row-image-width
        title: 'truncate max-w-full mt-4', // vue: --card-title-row-margin
        subtitle: 'line-clamp-2 mt-1', // vue: --card-subtitle-row-margin
        body: 'mt-4 max-w-full', // vue: --card-content-row-margin
        footer: 'absolute right-3.25 bottom-2.25 p-0', // vue: --card-footer-bottom@bottom --card-footer-right@right
        extra: 'absolute right-3.25 bottom-2.25 p-0', // vue: --card-footer-bottom@bottom --card-footer-right@right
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
