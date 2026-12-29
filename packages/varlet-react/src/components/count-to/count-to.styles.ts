import { tv } from 'tailwind-variants'

const countToTv = tv({
  slots: {
    root: 'inline-block tabular-nums text-on-surface',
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
