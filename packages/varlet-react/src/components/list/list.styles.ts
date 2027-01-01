import { tv } from '../../utils/tv'

const listTv = tv({
  slots: {
    root: 'w-full',
    status: [
      'flex h-12.5 w-full items-center justify-center gap-2.5 px-4', // vue: --list-loading-height --list-finished-height
      'text-sm leading-[inherit] text-list-status select-none', // vue: --list-loading-color@color --list-finished-color@color --list-loading-font-size --list-finished-font-size
    ],
    errorButton: [
      'flex h-12.5 w-full cursor-pointer items-center justify-center gap-1.5 px-4', // vue: --list-error-height
      'text-sm leading-[inherit] text-list-status transition-[color,background-color] duration-200 ease-standard', // vue: --list-error-color@color --list-error-font-size
      'hover:text-primary',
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
