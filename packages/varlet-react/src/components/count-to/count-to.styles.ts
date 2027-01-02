import { tv } from '../../utils/tv'

const countToTv = tv({
  slots: {
    root: 'inline-block tabular-nums text-on-surface text-base leading-[inherit]',
  },
})

export interface CountToSlots {
  root: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for CountTo.
 */
export function getCountToStyles(): CountToSlots {
  const slots = countToTv()
  return {
    root: slots.root(),
  }
}
