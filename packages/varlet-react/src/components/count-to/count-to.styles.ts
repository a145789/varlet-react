import { tv } from '../../utils/tv'

const countToTv = tv({
  slots: {
    root: 'inline-block tabular-nums text-text text-base leading-[inherit]', // vue: --count-to-text-color --count-to-text-font-size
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
