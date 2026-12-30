import { tv } from 'tailwind-variants'

const skeletonTv = tv({
  slots: {
    root: 'w-full',
    card: 'relative overflow-hidden w-full rounded-[4px] bg-[var(--skeleton-card-background-color)] mb-4 transition-colors duration-[250ms]',
    article: 'flex w-full',
    avatar:
      'relative overflow-hidden shrink-0 rounded-full bg-[var(--skeleton-avatar-background-color)] mr-4 transition-colors duration-[250ms]',
    section: 'flex-1 min-w-0 pt-2',
    title:
      'relative overflow-hidden h-3 rounded-[10px] bg-[var(--skeleton-title-background-color)] transition-colors duration-[250ms]',
    row: 'relative overflow-hidden h-3 w-full rounded-[10px] bg-[var(--skeleton-title-background-color)] transition-colors duration-[250ms]',
    fullscreen:
      'fixed inset-0 z-50 overflow-hidden bg-[var(--skeleton-title-background-color)] transition-colors duration-[250ms]',
  },
  variants: {
    animated: {
      true: {
        card: 'var-skeleton-shimmer',
        avatar: 'var-skeleton-shimmer',
        title: 'var-skeleton-shimmer',
        row: 'var-skeleton-shimmer',
        fullscreen: 'var-skeleton-shimmer',
      },
      false: {},
    },
  },
  defaultVariants: {
    animated: true,
  },
})

export interface SkeletonSlots {
  root: string
  card: string
  article: string
  avatar: string
  section: string
  title: string
  row: string
  fullscreen: string
}

export function getSkeletonStyles(animated = true): SkeletonSlots {
  const slots = skeletonTv({ animated })
  return {
    root: slots.root(),
    card: slots.card(),
    article: slots.article(),
    avatar: slots.avatar(),
    section: slots.section(),
    title: slots.title(),
    row: slots.row(),
    fullscreen: slots.fullscreen(),
  }
}
