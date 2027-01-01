import { tv } from '../../utils/tv'

const countdownTv = tv({
  slots: {
    root: 'inline-block tabular-nums text-text text-base leading-[inherit]', // vue: --countdown-text-color --countdown-text-font-size
  },
})

export interface CountdownSlots {
  root: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Countdown.
 */
export function getCountdownStyles(): CountdownSlots {
  const slots = countdownTv()
  return {
    root: slots.root(),
  }
}
