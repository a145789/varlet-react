import { tv } from 'tailwind-variants'

export type SnackbarType = 'default' | 'info' | 'success' | 'warning' | 'danger' | 'loading'
export type SnackbarPosition = 'top' | 'center' | 'bottom'

const snackbarTv = tv({
  slots: {
    container: 'pointer-events-none fixed inset-x-0 z-50 flex justify-center px-4',
    root: [
      'pointer-events-auto flex min-w-[240px] max-w-[min(560px,calc(100vw-32px))] rounded-[12px]',
      'px-4 py-3 text-md leading-5 var-elevation-3',
      'will-change-[opacity,translate,transform]',
      'transition-[opacity,scale,translate,transform] duration-200 ease-[var(--cubic-bezier)]',
    ],
    content: 'flex min-w-0 flex-1 items-center gap-2.5 break-words',
    icon: 'h-5 w-5 shrink-0',
    action: 'flex shrink-0 items-center gap-2',
  },
  variants: {
    type: {
      default: { root: 'bg-inverse-surface text-surface' },
      info: { root: 'bg-info text-on-info' },
      success: { root: 'bg-success text-on-success' },
      warning: { root: 'bg-warning text-on-warning' },
      danger: { root: 'bg-danger text-on-danger' },
      loading: { root: 'bg-inverse-surface text-surface' },
    },
    position: {
      top: { container: 'top-6 items-start' },
      center: { container: 'inset-y-0 items-center' },
      bottom: { container: 'bottom-6 items-end' },
    },
    vertical: {
      true: {
        root: 'flex-col items-stretch gap-2',
        action: 'self-end',
      },
      false: {
        root: 'flex-row items-center gap-4',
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
  root: string
  content: string
  icon: string
  action: string
}

export function getSnackbarStyles(
  type: SnackbarType = 'default',
  position: SnackbarPosition = 'bottom',
  vertical = false,
): SnackbarSlots {
  const slots = snackbarTv({ type, position, vertical })
  return {
    container: slots.container(),
    root: slots.root(),
    content: slots.content(),
    icon: slots.icon(),
    action: slots.action(),
  }
}
