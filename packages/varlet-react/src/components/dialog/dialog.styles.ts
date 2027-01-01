import { tv } from '../../utils/tv'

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
      'pointer-events-auto relative w-78 max-w-[calc(100vw-32px)] rounded-shape-xl', // vue: --dialog-width --dialog-border-radius
      'bg-surface-container-high text-on-surface shadow-elevation-3 outline-none', // vue: --dialog-background@background-color
      'will-change-[opacity,scale,transform] transform-gpu',
      'transition-[opacity,scale,transform] duration-250 ease-standard',
      'data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.3]',
      'data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.3]',
    ],
    closeButton: [
      'absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full',
      'text-on-surface-variant hover:bg-on-surface/12 transition-colors cursor-pointer',
      'outline-none',
    ],
    title: 'px-6 pt-6 text-xl leading-[inherit] font-normal text-option-text', // vue: --dialog-title-padding --dialog-title-font-size --dialog-title-color@color
    message: 'px-6 pt-4 pb-6 text-sm leading-6 text-on-surface-variant', // vue: --dialog-message-padding --dialog-message-font-size --dialog-message-line-height --dialog-message-color@color
    actions: 'flex items-center justify-end gap-2 px-6 pb-6', // vue: --dialog-actions-padding
    // Colors come from the default `<Button variant="text" color="primary">`; duplicating
    // text-primary here would override explicit confirmButtonProps/cancelButtonProps variants.
    cancelButton: 'ml-2', // vue: --dialog-button-margin-left@margin-left
    confirmButton: 'ml-2', // vue: --dialog-button-margin-left@margin-left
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
  cancelButton: string
  confirmButton: string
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
    cancelButton: slots.cancelButton(),
    confirmButton: slots.confirmButton(),
  }
}
