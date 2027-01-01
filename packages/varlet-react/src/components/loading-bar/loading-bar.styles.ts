import { tv } from '../../utils/tv'

export type LoadingBarStatus = 'idle' | 'loading' | 'success' | 'error'

const loadingBarTv = tv({
  slots: {
    root: [
      'pointer-events-none fixed inset-x-0 top-0 z-[var(--z-toast)] h-0.75 overflow-hidden transition-opacity duration-200', // vue: --loading-bar-height
    ],
    bar: [
      'h-full w-full origin-left transform-gpu will-change-transform',
      'transition-[transform,background-color] duration-200 ease-standard',
    ],
  },
  variants: {
    visible: {
      true: { root: 'opacity-100' },
      false: { root: 'opacity-0' },
    },
    status: {
      idle: { bar: 'bg-primary' }, // vue: --loading-bar-color
      loading: { bar: 'bg-primary' }, // vue: --loading-bar-color
      success: { bar: 'bg-primary' }, // vue: --loading-bar-color
      error: { bar: 'bg-danger' }, // vue: --loading-bar-error-color
    },
  },
  defaultVariants: {
    visible: false,
    status: 'idle',
  },
})

export interface LoadingBarSlots {
  root: string
  bar: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for LoadingBar.
 */
export function getLoadingBarStyles(
  visible: boolean,
  status: LoadingBarStatus = 'idle',
): LoadingBarSlots {
  const slots = loadingBarTv({ visible, status })
  return {
    root: slots.root(),
    bar: slots.bar(),
  }
}
