import { tv } from 'tailwind-variants'

export type CardVariant = 'elevated' | 'filled' | 'outlined'
export type CardFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'
export type CardLayout = 'column' | 'row'

const cardTv = tv({
  slots: {
    root: [
      'relative flex w-full overflow-hidden rounded-[12px] text-on-surface',
      'transition-[background-color,color,border-color,box-shadow] duration-200',
    ],
    image: 'block shrink-0',
    container: 'flex min-w-0 flex-1 flex-col',
    header: 'flex flex-col gap-1 px-4 pt-4 last:pb-4',
    title: 'break-words text-[20px] font-medium leading-7 text-on-surface',
    subtitle: 'break-words text-md leading-5 text-on-surface-variant',
    body: 'px-4 py-3 text-md leading-relaxed text-on-surface-variant',
    description:
      'break-words px-4 pt-2 first:pt-4 last:pb-4 text-md leading-relaxed text-on-surface-variant',
    footer: 'flex items-center justify-end gap-2 px-4 pt-2 pb-4',
    extra: 'flex items-center justify-end gap-2 px-4 pt-2 pb-4',
  },
  variants: {
    variant: {
      elevated: {
        root: 'bg-surface-container-low',
      },
      filled: {
        root: 'bg-surface-container-highest',
      },
      outlined: {
        root: 'border border-outline-variant bg-surface',
      },
    },
    layout: {
      column: {
        root: 'flex-col',
        image: 'h-[200px] w-full',
      },
      row: {
        root: 'min-h-[140px] flex-row',
        image: 'h-auto w-[140px] self-stretch',
        title: 'truncate',
        subtitle: 'line-clamp-2',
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
}

export interface CardStyleOptions {
  variant?: CardVariant
  layout?: CardLayout
  fit?: CardFit
  interactive?: boolean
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
  }
}
