import { tv } from '../../utils/tv'

export type ProgressMode = 'linear' | 'circle'
export type ProgressSemanticColor =
  | 'default'
  | 'primary'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
export type ProgressGradient = Record<string, string>
export type ProgressColor = ProgressSemanticColor | ProgressGradient | (string & {})

export const PROGRESS_BG_COLOR_CLASSES: Record<ProgressSemanticColor, string> = {
  default: 'bg-progress-default', // vue: --progress-default-color
  primary: 'bg-primary', // vue: --progress-primary-color --progress-background@background-color
  info: 'bg-info', // vue: --progress-info-color
  success: 'bg-success', // vue: --progress-success-color
  warning: 'bg-warning', // vue: --progress-warning-color
  danger: 'bg-danger', // vue: --progress-danger-color
}

export const PROGRESS_STROKE_COLOR_CLASSES: Record<ProgressSemanticColor, string> = {
  default: 'stroke-progress-default', // vue: --progress-default-color@stroke
  primary: 'stroke-primary', // vue: --progress-primary-color@stroke --progress-background@stroke
  info: 'stroke-info', // vue: --progress-info-color@stroke
  success: 'stroke-success', // vue: --progress-success-color@stroke
  warning: 'stroke-warning', // vue: --progress-warning-color@stroke
  danger: 'stroke-danger', // vue: --progress-danger-color@stroke
}

const progressTv = tv({
  slots: {
    root: 'relative text-xs leading-[inherit]', // vue: --progress-font-size
    track: '',
    indicator: '',
    label: 'text-progress-label leading-none tabular-nums', // vue: --progress-label-color@color
    svg: '',
  },
  variants: {
    mode: {
      linear: {
        root: 'flex w-full items-center gap-2',
        track: 'relative flex-1 overflow-hidden rounded-none bg-progress-track', // vue: --progress-linear-border-radius --progress-track-color
        indicator:
          'h-full rounded-none bg-primary transition-[width,background-color] duration-200 ease-standard', // vue: --progress-background@background-color --progress-linear-border-radius
        label: 'shrink-0 text-xs',
      },
      circle: {
        root: 'relative inline-flex items-center justify-center shrink-0',
        track: 'stroke-progress-track', // vue: --progress-track-color@stroke
        indicator:
          'stroke-primary transition-[stroke-dashoffset,stroke] duration-200 ease-standard', // vue: --progress-background@stroke
        label: 'absolute inset-0 flex items-center justify-center text-xs',
        svg: 'block -rotate-90',
      },
    },
    indeterminate: {
      true: {},
      false: {},
    },
  },
  compoundVariants: [
    {
      mode: 'linear',
      indeterminate: true,
      class: {
        indicator:
          'absolute inset-y-0 left-0 right-auto w-auto h-full rounded-none transition-none', // vue: --progress-linear-border-radius
      },
    },
    {
      mode: 'circle',
      indeterminate: true,
      class: {
        svg: 'var-progress-circle-indeterminate rotate-0',
        indicator: 'var-progress-circle-overlay transition-none',
      },
    },
  ],
  defaultVariants: {
    mode: 'linear',
    indeterminate: false,
  },
})

export interface ProgressSlots {
  root: string
  track: string
  indicator: string
  label: string
  svg: string
}

export function getProgressStyles(
  mode: ProgressMode = 'linear',
  indeterminate = false,
): ProgressSlots {
  const slots = progressTv({ mode, indeterminate })
  return {
    root: slots.root(),
    track: slots.track(),
    indicator: slots.indicator(),
    label: slots.label(),
    svg: slots.svg(),
  }
}
