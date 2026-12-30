import { tv } from 'tailwind-variants'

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
  default: 'bg-on-surface-variant',
  primary: 'bg-primary',
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
}

export const PROGRESS_STROKE_COLOR_CLASSES: Record<ProgressSemanticColor, string> = {
  default: 'stroke-on-surface-variant',
  primary: 'stroke-primary',
  info: 'stroke-info',
  success: 'stroke-success',
  warning: 'stroke-warning',
  danger: 'stroke-danger',
}

const progressTv = tv({
  slots: {
    root: 'relative text-sm',
    track: '',
    indicator: '',
    label: 'text-[var(--progress-label-color)] leading-none tabular-nums',
    svg: '',
  },
  variants: {
    mode: {
      linear: {
        root: 'flex w-full items-center gap-2',
        track: 'relative flex-1 overflow-hidden rounded-none bg-surface-container-highest',
        indicator:
          'h-full rounded-none transition-[width,background-color] duration-200 ease-standard',
        label: 'shrink-0 text-xs',
      },
      circle: {
        root: 'relative inline-flex items-center justify-center shrink-0',
        track: 'stroke-surface-container-highest',
        indicator: 'transition-[stroke-dashoffset,stroke] duration-200 ease-standard',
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
          'absolute inset-y-0 left-0 right-auto w-auto h-full rounded-none transition-none',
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
