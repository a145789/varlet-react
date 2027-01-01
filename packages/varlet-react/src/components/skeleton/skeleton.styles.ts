import { tv } from '../../utils/tv'

const skeletonTv = tv({
  slots: {
    root: 'w-full',
    card: 'relative overflow-hidden w-full h-40 rounded-shape-xs bg-skeleton-background mb-4 transition-colors duration-250', // vue: --skeleton-card-background-color --skeleton-card-border-radius --skeleton-card-height --skeleton-card-margin-bottom@margin-bottom
    article: 'flex w-full',
    avatar:
      'relative overflow-hidden size-8.5 shrink-0 rounded-[50%] bg-skeleton-background mr-4 transition-colors duration-250', // vue: --skeleton-avatar-background-color --skeleton-avatar-border-radius --skeleton-avatar-margin-right@margin-right --skeleton-avatar-size
    section: 'flex-1 min-w-0 pt-2',
    title:
      'relative overflow-hidden h-3 w-1/2 rounded-[10px] bg-skeleton-background transition-colors duration-250', // vue: --skeleton-row-height --skeleton-title-background-color --skeleton-title-border-radius --skeleton-title-width
    row: 'relative overflow-hidden h-3 w-full rounded-[10px] bg-skeleton-background transition-colors duration-250', // vue: --skeleton-row-border-radius --skeleton-row-height --skeleton-title-background-color
    fullscreen:
      'fixed inset-0 z-[var(--z-overlay)] overflow-hidden bg-skeleton-background transition-colors duration-250', // vue: --skeleton-title-background-color
  },
  variants: {
    animated: {
      true: {
        card: 'var-skeleton-shimmer after:[background-image:var(--gradient-skeleton-shimmer)]', // vue: --skeleton-animation-background@background-image
        avatar: 'var-skeleton-shimmer after:[background-image:var(--gradient-skeleton-shimmer)]', // vue: --skeleton-animation-background@background-image
        title: 'var-skeleton-shimmer after:[background-image:var(--gradient-skeleton-shimmer)]', // vue: --skeleton-animation-background@background-image
        row: 'var-skeleton-shimmer after:[background-image:var(--gradient-skeleton-shimmer)]', // vue: --skeleton-animation-background@background-image
        fullscreen:
          'var-skeleton-shimmer after:[background-image:var(--gradient-skeleton-shimmer)]', // vue: --skeleton-animation-background@background-image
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
