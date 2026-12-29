import { tv } from 'tailwind-variants'

export type ResultType = 'info' | 'success' | 'warning' | 'error' | 'question' | 'empty'

const resultTv = tv({
  slots: {
    root: 'flex w-full flex-col items-center justify-center px-6 py-8 text-center',
    imageContainer: 'relative mb-5 flex items-center justify-center',
    title: 'm-0 text-xl font-semibold tracking-tight text-on-surface',
    description: 'mt-2 mb-0 max-w-md text-sm leading-relaxed text-on-surface-variant',
    footer: 'mt-6 flex flex-wrap items-center justify-center gap-3',
  },
})

export interface ResultSlots {
  root: string
  imageContainer: string
  title: string
  description: string
  footer: string
}

/**
 * Returns Tailwind class names for `<Result />`.
 */
export function getResultStyles(): ResultSlots {
  const slots = resultTv()
  return {
    root: slots.root(),
    imageContainer: slots.imageContainer(),
    title: slots.title(),
    description: slots.description(),
    footer: slots.footer(),
  }
}

export const RESULT_COLOR_MAP: Record<ResultType, { bg: string; border: string; fg: string }> = {
  info: {
    bg: 'var(--color-info-container)',
    border: 'var(--color-info)',
    fg: 'var(--color-on-info-container)',
  },
  success: {
    bg: 'var(--color-success-container)',
    border: 'var(--color-success)',
    fg: 'var(--color-on-success-container)',
  },
  warning: {
    bg: 'var(--color-warning-container)',
    border: 'var(--color-warning)',
    fg: 'var(--color-on-warning-container)',
  },
  error: {
    bg: 'var(--color-danger-container)',
    border: 'var(--color-danger)',
    fg: 'var(--color-on-danger-container)',
  },
  question: {
    bg: 'var(--color-primary-container)',
    border: 'var(--color-primary)',
    fg: 'var(--color-on-primary-container)',
  },
  empty: {
    bg: 'var(--color-surface-container-high)',
    border: 'var(--color-outline)',
    fg: 'var(--color-on-surface-variant)',
  },
}
