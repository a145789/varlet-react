import { tv } from 'tailwind-variants'

const countdownTv = tv({
  slots: {
    root: 'inline-block tabular-nums text-on-surface',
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
