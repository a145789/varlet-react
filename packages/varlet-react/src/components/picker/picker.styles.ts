import { tv } from '../../utils/tv'

const pickerTv = tv({
  slots: {
    root: 'relative flex w-full flex-col overflow-hidden bg-body text-on-surface transition-[background-color] duration-250 select-none', // vue: --picker-background@background-color
    toolbar:
      'flex h-11 shrink-0 items-center justify-between gap-2 border-b border-outline-variant px-1', // vue: --picker-toolbar-height --picker-toolbar-padding
    title:
      'min-w-0 flex-1 truncate text-center text-base leading-[inherit] font-medium text-picker-text', // vue: --picker-title-font-size --picker-title-text-color
    cancelButton: [
      'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full px-3 py-1.5 text-sm font-medium',
      'text-primary transition-[background-color,color] duration-200 ease-standard hover:bg-primary/[var(--opacity-hover)] active:bg-primary/[var(--opacity-focus)]', // vue: --picker-cancel-button-text-color
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    confirmButton: [
      'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full px-3 py-1.5 text-sm font-medium',
      'text-primary transition-[background-color,color] duration-200 ease-standard hover:bg-primary/[var(--opacity-hover)] active:bg-primary/[var(--opacity-focus)]', // vue: --picker-confirm-button-text-color
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    columns: 'relative flex w-full overflow-hidden touch-none',
    column: 'relative min-w-0 flex-1 overflow-hidden cursor-grab active:cursor-grabbing',
    columnList: 'flex flex-col will-change-transform transform-gpu',
    option: [
      'flex w-full shrink-0 items-center justify-center truncate px-1 text-base leading-[inherit] text-picker-text transition-colors duration-200 ease-standard', // vue: --picker-option-font-size --picker-option-text-color
      'data-[active]:font-medium data-[active]:text-on-surface',
      'data-[disabled]:opacity-[var(--opacity-disabled)] data-[disabled]:cursor-not-allowed',
    ],
    pickedBand:
      'pointer-events-none absolute inset-x-0 top-1/2 z-20 -translate-y-1/2 [border-top:var(--border-picker-picked)] [border-bottom:var(--border-picker-picked)] transition-[border-color] duration-250', // vue: --picker-picked-border@border-top
    mask: 'pointer-events-none absolute inset-0 z-10 bg-no-repeat [background-position:top,bottom] [background-image:var(--gradient-picker-mask)]', // vue: --picker-mask-background-image@background-image
  },
})

export interface PickerSlots {
  root: string
  toolbar: string
  title: string
  cancelButton: string
  confirmButton: string
  columns: string
  column: string
  columnList: string
  option: string
  pickedBand: string
  mask: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Picker.
 */
export function getPickerStyles(): PickerSlots {
  const slots = pickerTv()
  return {
    root: slots.root(),
    toolbar: slots.toolbar(),
    title: slots.title(),
    cancelButton: slots.cancelButton(),
    confirmButton: slots.confirmButton(),
    columns: slots.columns(),
    column: slots.column(),
    columnList: slots.columnList(),
    option: slots.option(),
    pickedBand: slots.pickedBand(),
    mask: slots.mask(),
  }
}
