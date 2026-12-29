import { tv } from 'tailwind-variants'

const skeletonTv = tv({
  slots: {
    root: 'w-full',
    card: 'w-full rounded-[8px] bg-surface-container-highest mb-4',
    article: 'flex w-full',
    avatar: 'shrink-0 rounded-full bg-surface-container-highest mr-4',
    section: 'flex-1 min-w-0',
    title: 'h-3 rounded-full bg-surface-container-highest',
    row: 'h-3 w-full rounded-full bg-surface-container-highest',
    fullscreen: 'fixed inset-0 z-50 bg-surface-container-highest',
  },
  variants: {
    animated: {
      true: {
        card: 'animate-pulse',
        avatar: 'animate-pulse',
        title: 'animate-pulse',
        row: 'animate-pulse',
        fullscreen: 'animate-pulse',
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
