import { tv } from 'tailwind-variants'

const pullRefreshTv = tv({
  slots: {
    root: 'relative overflow-hidden select-none',
    track: 'relative will-change-transform',
    head: [
      'absolute left-0 right-0 flex items-center justify-center gap-2',
      'text-sm font-medium text-on-surface-variant pointer-events-none',
    ],
    icon: 'inline-flex items-center justify-center w-5 h-5 shrink-0',
    arrow: 'w-4 h-4 transition-[transform] duration-150 ease-[var(--cubic-bezier)]',
    spinner: 'var-loading-circle inline-block w-[18px] h-[18px] text-primary shrink-0',
    spinnerSvg: 'block w-full h-full',
    spinnerCircle: 'var-loading-circular',
    successIcon: 'w-4 h-4 text-success',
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
        head: 'text-primary',
      },
      success: {
        head: 'text-success',
      },
    },
    transition: {
      true: {
        track: 'transition-[transform] duration-300 ease-[var(--cubic-bezier)]',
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
