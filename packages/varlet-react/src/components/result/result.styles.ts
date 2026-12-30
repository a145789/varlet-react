import { tv } from 'tailwind-variants'

export type ResultType = 'info' | 'success' | 'warning' | 'error' | 'question' | 'empty'

const resultTv = tv({
  slots: {
    root: 'flex w-full flex-col items-center justify-center rounded-[12px] p-6 text-center',
    imageContainer: 'relative flex items-center justify-center overflow-hidden',
    title:
      'm-0 mt-[15px] text-[32px] leading-tight font-medium text-on-surface [word-break:break-word]',
    description:
      'm-0 mt-[10px] max-w-md text-sm leading-[1.6] text-on-surface-variant [word-break:break-word]',
    footer: 'z-[1] mt-5 flex flex-wrap items-center justify-center gap-3',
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
      border: 'color-mix(in srgb, var(--color-info) 30%, transparent)',
      fg: 'var(--color-info)',
    },
    success: {
      border: 'var(--color-success)',
      fg: 'var(--color-success)',
      track: 'color-mix(in srgb, var(--color-success) 30%, transparent)',
    },
    warning: {
      border: 'color-mix(in srgb, var(--color-warning) 30%, transparent)',
      fg: 'var(--color-warning)',
    },
    error: {
      border: 'color-mix(in srgb, var(--color-danger) 30%, transparent)',
      fg: 'var(--color-danger)',
    },
    question: {
      border: 'rgba(96, 125, 139, 0.3)',
      fg: '#607d8b',
    },
    empty: {
      border: 'rgba(158, 158, 158, 0.3)',
      fg: '#9e9e9e',
    },
  }
