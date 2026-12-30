import { tv } from 'tailwind-variants'

export type ResultType = 'info' | 'success' | 'warning' | 'error' | 'question' | 'empty'

const resultTv = tv({
  slots: {
    root: 'flex w-full flex-col items-center justify-center rounded-shape-md p-6 text-center text-[var(--result-title-color)]',
    imageContainer: 'relative flex items-center justify-center overflow-hidden',
    title:
      'm-0 mt-[15px] text-[32px] leading-tight font-medium text-[var(--result-title-color)] [word-break:break-word]',
    description:
      'm-0 mt-[10px] max-w-md text-sm leading-[1.6] text-on-surface-variant [word-break:break-word]',
    footer: 'z-[var(--z-base)] mt-5 flex flex-wrap items-center justify-center gap-3',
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

export const RESULT_COLOR_MAP: Record<ResultType, { border: string; fg: string; track?: string }> =
  {
    info: {
      border: 'var(--result-info-border-color)',
      fg: 'var(--result-info-color, var(--color-info))',
    },
    success: {
      border: 'var(--result-success-color, var(--color-success))',
      fg: 'var(--result-success-color, var(--color-success))',
      track: 'var(--result-success-border-color)',
    },
    warning: {
      border: 'var(--result-warning-border-color)',
      fg: 'var(--result-warning-color, var(--color-warning))',
    },
    error: {
      border: 'var(--result-error-border-color)',
      fg: 'var(--result-error-color, var(--color-danger))',
    },
    question: {
      border: 'var(--result-question-border-color)',
      fg: 'var(--result-question-color)',
    },
    empty: {
      border: 'var(--result-empty-border-color)',
      fg: 'var(--result-empty-color)',
    },
  }
