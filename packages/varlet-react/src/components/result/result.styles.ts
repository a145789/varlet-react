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
    frame:
      'relative mx-auto box-content flex shrink-0 items-center justify-center rounded-full border-solid',
    coverLeft: [
      'absolute top-[-0.875%] left-[-41.27%] z-[var(--z-base)] block h-[150%] w-[75%]',
      'rounded-[150%_0_0_150%] bg-result-background [transform:rotate(-45deg)] transition-[background-color] duration-250',
    ],
    coverRight: [
      'absolute top-[-13.75%] left-[37.5%] block h-[150%] w-[75%] rounded-[0_125%_125%_0]',
      'bg-result-background [transform:rotate(-45deg)] [transform-origin:0_50%] transition-[background-color] duration-250',
    ],
    line: 'absolute z-10 block h-[6.8%] transition-[background-color] duration-250',
    lineTip: '[transform:rotate(45deg)]',
    lineLong: '[transform:rotate(-45deg)]',
    tintCircle: 'absolute z-10 box-content h-full w-full rounded-full border-solid',
    lineFix: [
      'absolute top-[9%] left-[34%] z-[var(--z-base)] block h-[112.5%] w-[8.75%]',
      'bg-result-background [transform:rotate(-45deg)] transition-[background-color] duration-250',
    ],
    icon: 'relative z-10 block h-full w-full',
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
  frame: string
  coverLeft: string
  coverRight: string
  line: string
  lineTip: string
  lineLong: string
  tintCircle: string
  lineFix: string
  icon: string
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
    frame: slots.frame(),
    coverLeft: slots.coverLeft(),
    coverRight: slots.coverRight(),
    line: slots.line(),
    lineTip: slots.lineTip(),
    lineLong: slots.lineLong(),
    tintCircle: slots.tintCircle(),
    lineFix: slots.lineFix(),
    icon: slots.icon(),
    title: slots.title(),
    description: slots.description(),
    footer: slots.footer(),
  }
}

export interface ResultColorMap {
  frame: string
  tint: string
  fg: string
}

export const RESULT_COLOR_MAP: Record<ResultType, ResultColorMap> = {
  info: {
    frame: 'border-info', // vue: --result-info-color@border-color
    tint: 'border-result-info-border', // vue: --result-info-border-color@border-color
    fg: 'fill-info', // vue: --result-info-color@fill
  },
  success: {
    frame: 'border-success', // vue: --result-success-color@border-color
    tint: 'border-result-success-border', // vue: --result-success-border-color@border-color
    fg: 'bg-success', // vue: --result-success-color@background-color
  },
  warning: {
    frame: 'border-warning', // vue: --result-warning-color@border-color
    tint: 'border-result-warning-border', // vue: --result-warning-border-color@border-color
    fg: 'fill-warning', // vue: --result-warning-color@fill
  },
  error: {
    frame: 'border-danger', // vue: --result-error-color@border-color
    tint: 'border-danger/30', // vue: --result-error-border-color@border-color
    fg: 'fill-danger', // vue: --result-error-color@fill
  },
  question: {
    frame: 'border-result-question', // vue: --result-question-color@border-color
    tint: 'border-result-question-border', // vue: --result-question-border-color@border-color
    fg: 'fill-result-question', // vue: --result-question-color@fill
  },
  empty: {
    frame: 'border-result-empty', // vue: --result-empty-color@border-color
    tint: 'border-result-empty-border', // vue: --result-empty-border-color@border-color
    fg: 'fill-result-empty', // vue: --result-empty-color@fill
  },
}
