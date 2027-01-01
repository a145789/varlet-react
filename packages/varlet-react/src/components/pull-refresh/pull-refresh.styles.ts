import { tv } from '../../utils/tv'

const pullRefreshTv = tv({
  slots: {
    root: 'relative overflow-hidden select-none',
    track: 'relative will-change-transform',
    head: [
      'absolute left-0 right-0 flex items-center justify-center gap-2',
      'text-sm font-medium text-on-surface-variant pointer-events-none',
    ],
    icon: 'inline-flex items-center justify-center w-5 h-5 shrink-0',
    arrow: 'w-4 h-4 transition-[transform] duration-150 ease-standard',
    spinner:
      'animate-var-loading-circle motion-reduce:animate-none inline-block w-[18px] h-[18px] text-primary shrink-0', // vue: --pull-refresh-color@color
    spinnerSvg: 'block w-full h-full',
    spinnerCircle: 'animate-var-loading-circular motion-reduce:animate-none',
    successIcon: 'w-4 h-4 text-success', // vue: --pull-refresh-success-color@color
  },
  variants: {
    status: {
      idle: {},
      pulling: {
        arrow: '[transform:rotate(0deg)]',
      },
      loosing: {
        arrow: '[transform:rotate(180deg)]',
      },
      loading: {
        head: 'text-primary', // vue: --pull-refresh-color@color
      },
      success: {
        head: 'text-success', // vue: --pull-refresh-success-color@color
      },
    },
    transition: {
      true: {
        track: 'transition-[transform] duration-300 ease-standard',
      },
      false: {},
    },
  },
  defaultVariants: {
    status: 'idle',
    transition: false,
  },
})

export type PullRefreshStatus = 'idle' | 'pulling' | 'loosing' | 'loading' | 'success'

export interface PullRefreshStyleOptions {
  status?: PullRefreshStatus
  transition?: boolean
}

export interface PullRefreshSlots {
  root: string
  track: string
  head: string
  icon: string
  arrow: string
  spinner: string
  spinnerSvg: string
  spinnerCircle: string
  successIcon: string
}

export function getPullRefreshStyles(options: PullRefreshStyleOptions = {}): PullRefreshSlots {
  const slots = pullRefreshTv(options)
  return {
    root: slots.root(),
    track: slots.track(),
    head: slots.head(),
    icon: slots.icon(),
    arrow: slots.arrow(),
    spinner: slots.spinner(),
    spinnerSvg: slots.spinnerSvg(),
    spinnerCircle: slots.spinnerCircle(),
    successIcon: slots.successIcon(),
  }
}
