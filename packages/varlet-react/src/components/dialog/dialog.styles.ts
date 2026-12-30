import { tv } from 'tailwind-variants'

export type DialogMessageAlign = 'left' | 'center' | 'right'

const dialogTv = tv({
  slots: {
    backdrop: [
      'fixed inset-0 z-[var(--z-overlay)] bg-scrim',
      'will-change-[opacity] transition-opacity duration-250 ease-standard',
      'data-[starting-style]:opacity-0 data-[ending-style]:opacity-0',
    ],
    viewport:
      'fixed inset-0 z-[var(--z-overlay)] flex items-center justify-center p-4 pointer-events-none',
    popup: [
      'pointer-events-auto relative w-[312px] max-w-[calc(100vw-32px)] rounded-shape-xl',
      'bg-surface-container-high text-on-surface var-elevation-3 outline-none',
      'will-change-[opacity,scale,transform] transform-gpu',
      'transition-[opacity,scale,transform] duration-250 ease-standard',
      'data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.3]',
      'data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.3]',
    ],
    closeButton: [
      'absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full',
      'text-on-surface-variant hover:bg-on-surface/8 transition-colors cursor-pointer',
      'outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
    ],
    title: 'px-6 pt-6 text-[20px] font-normal leading-7 text-[var(--dialog-title-color)]',
    message: 'px-6 pt-4 pb-6 text-md leading-6 text-on-surface-variant',
    actions: 'flex items-center justify-end gap-2 px-6 pb-6',
  },
  variants: {
    messageAlign: {
      left: {
        message: 'text-left',
      },
      center: {
        message: 'text-center',
      },
      right: {
        message: 'text-right',
      },
    },
  },
  defaultVariants: {
    messageAlign: 'left',
  },
})

export interface DialogStyleOptions {
  messageAlign?: DialogMessageAlign
}

export interface DialogSlots {
  backdrop: string
  viewport: string
  popup: string
  closeButton: string
  title: string
  message: string
  actions: string
}

export function getDialogStyles(options: DialogStyleOptions = {}): DialogSlots {
  const slots = dialogTv(options)
  return {
    backdrop: slots.backdrop(),
    viewport: slots.viewport(),
    popup: slots.popup(),
    closeButton: slots.closeButton(),
    title: slots.title(),
    message: slots.message(),
    actions: slots.actions(),
  }
}
