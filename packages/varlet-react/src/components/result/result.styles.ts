import { tv } from '../../utils/tv'

export type ResultType = 'info' | 'success' | 'warning' | 'error' | 'question' | 'empty'

const resultTv = tv({
  slots: {
    root: [
      'flex w-full flex-col items-center justify-center rounded-shape-md p-6 text-center', // vue: --result-border-radius --result-padding
      'bg-result-background transition-[background-color] duration-250', // vue: --result-background@background-color
    ],
    imageContainer: 'relative flex items-center justify-center overflow-hidden',
    image: 'size-20', // vue: --result-image-size
    title: [
      'm-0 mt-[15px] text-center text-[32px] leading-[inherit] font-medium', // vue: --result-title-margin --result-title-font-size --result-title-font-weight
      'text-result-title [word-break:break-word]', // vue: --result-title-color@color
    ],
    description: [
      'm-0 mt-2.5 max-w-md text-center text-sm leading-[1.6] [word-break:break-word]', // vue: --result-description-margin --result-description-font-size --result-description-line-height
      'text-on-surface-variant', // vue: --result-description-color@color
    ],
    footer: 'z-[var(--z-base)] mt-5 flex flex-wrap items-center justify-center gap-3',
  },
})

export interface ResultSlots {
  root: string
  imageContainer: string
  image: string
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
    image: slots.image(),
    title: slots.title(),
    description: slots.description(),
    footer: slots.footer(),
  }
}

export const RESULT_COLOR_MAP: Record<ResultType, { border: string; fg: string; track?: string }> =
  {
    info: {
      border: 'stroke-result-info-border', // vue: --result-info-border-color@stroke
      fg: 'fill-info', // vue: --result-info-color@fill
    },
    success: {
      border: 'stroke-success', // vue: --result-success-color@stroke
      fg: 'stroke-success', // vue: --result-success-color@stroke
      track: 'stroke-result-success-border', // vue: --result-success-border-color@stroke
    },
    warning: {
      border: 'stroke-result-warning-border', // vue: --result-warning-border-color@stroke
      fg: 'fill-warning', // vue: --result-warning-color@fill
    },
    error: {
      border: 'stroke-danger/30', // vue: --result-error-border-color@stroke
      fg: 'fill-danger', // vue: --result-error-color@fill
    },
    question: {
      border: 'stroke-result-question-border', // vue: --result-question-border-color@stroke
      fg: 'fill-result-question', // vue: --result-question-color@fill
    },
    empty: {
      border: 'stroke-result-empty-border', // vue: --result-empty-border-color@stroke
      fg: 'fill-result-empty', // vue: --result-empty-color@fill
    },
  }
