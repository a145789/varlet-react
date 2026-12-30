import { tv } from 'tailwind-variants'

const listTv = tv({
  slots: {
    root: 'w-full',
    status: [
      'flex min-h-[50px] w-full items-center justify-center gap-2.5 px-4 py-3',
      'text-sm text-on-surface-variant select-none',
    ],
    errorButton: [
      'flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-1.5 px-4 py-3',
      'text-sm text-on-surface-variant transition-[color,background-color] duration-[200ms] ease-[var(--cubic-bezier)]',
      'hover:bg-on-surface/[0.06] hover:text-primary',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40',
    ],
    spinner: 'h-4 w-4 shrink-0 [animation:var-spin_1.4s_linear_infinite] text-primary',
    detector: 'h-px w-full pointer-events-none',
  },
})

export interface ListSlots {
  root: string
  status: string
  errorButton: string
  spinner: string
  detector: string
}

/**
 * Returns Tailwind class names for `<List />`.
 */
export function getListStyles(): ListSlots {
  const slots = listTv()
  return {
    root: slots.root(),
    status: slots.status(),
    errorButton: slots.errorButton(),
    spinner: slots.spinner(),
    detector: slots.detector(),
  }
}
