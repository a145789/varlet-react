import { tv } from '../../utils/tv'

export type SnackbarType = 'default' | 'info' | 'success' | 'warning' | 'danger' | 'loading'
export type SnackbarPosition = 'top' | 'center' | 'bottom'

const snackbarTv = tv({
  slots: {
    container: 'pointer-events-none fixed inset-x-0 z-[var(--z-toast)] flex justify-center px-6',
    forbidClick: 'fixed inset-0 z-[var(--z-toast)] pointer-events-auto bg-transparent',
    root: [
      'pointer-events-auto relative flex w-64 overflow-hidden rounded-shape-xs border-current text-sm leading-[inherit] text-inverse-on-surface',
      'mx-6 my-1.5',
      'will-change-[opacity,scale,translate,transform] transform-gpu',
      'transition-[opacity,scale,translate,transform] duration-300 ease-standard',
      'starting:opacity-0',
      'data-[ending-style]:opacity-0 data-[ending-style]:pointer-events-none',
    ],
    content: 'flex min-w-0 flex-1 items-center gap-2 break-all px-4 py-3.5',
    icon: 'mx-2 h-5 w-5 shrink-0',
    action: 'flex shrink-0 items-center gap-2',
    progress:
      'pointer-events-none absolute inset-x-0 bottom-0 h-1 overflow-hidden rounded-b-shape-xs',
    progressBar: 'h-full w-full origin-left bg-current opacity-40 will-change-transform',
  },
  variants: {
    type: {
      default: { root: 'bg-inverse-surface' },
      info: { root: 'bg-info' },
      success: { root: 'bg-success' },
      warning: { root: 'bg-warning' },
      danger: { root: 'bg-danger' },
      loading: { root: 'bg-inverse-surface' },
    },
    position: {
      top: {
        container: 'top-6 items-start',
        root: 'starting:-translate-y-[30px] data-[ending-style]:-translate-y-[30px]',
      },
      center: {
        container: 'inset-y-0 items-center',
        root: 'starting:scale-95 data-[ending-style]:scale-95',
      },
      bottom: {
        container: 'bottom-6 items-end',
        root: 'starting:translate-y-[30px] data-[ending-style]:translate-y-[30px]',
      },
    },
    vertical: {
      true: {
        root: 'flex-col items-stretch',
        action: 'self-end mr-2 mb-2',
      },
      false: {
        root: 'flex-row items-center',
        action: 'mx-2',
      },
    },
  },
  defaultVariants: {
    type: 'default',
    position: 'bottom',
    vertical: false,
  },
})

export interface SnackbarSlots {
  container: string
  forbidClick: string
  root: string
  content: string
  icon: string
  action: string
  progress: string
  progressBar: string
}

export function getSnackbarStyles(
  type: SnackbarType = 'default',
  position: SnackbarPosition = 'bottom',
  vertical = false,
): SnackbarSlots {
  const slots = snackbarTv({ type, position, vertical })
  return {
    container: slots.container(),
    forbidClick: slots.forbidClick(),
    root: slots.root(),
    content: slots.content(),
    icon: slots.icon(),
    action: slots.action(),
    progress: slots.progress(),
    progressBar: slots.progressBar(),
  }
}
