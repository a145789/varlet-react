import { tv } from 'tailwind-variants'

const pickerTv = tv({
  slots: {
    root: 'relative flex w-full flex-col overflow-hidden bg-surface-container-high text-on-surface select-none',
    toolbar:
      'flex h-11 shrink-0 items-center justify-between gap-2 border-b border-outline-variant px-1',
    title:
      'min-w-0 flex-1 truncate text-center text-base font-medium text-[var(--picker-title-text-color)]',
    cancelButton: [
      'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full px-3 py-1.5 text-sm font-medium',
      'text-primary transition-[background-color,color] duration-200 ease-[var(--cubic-bezier)] hover:bg-primary/[var(--opacity-hover)] active:bg-primary/[var(--opacity-focus)]',
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    confirmButton: [
      'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full px-3 py-1.5 text-sm font-medium',
      'text-primary transition-[background-color,color] duration-200 ease-[var(--cubic-bezier)] hover:bg-primary/[var(--opacity-hover)] active:bg-primary/[var(--opacity-focus)]',
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    columns: 'relative flex w-full overflow-hidden touch-none',
    column: 'relative min-w-0 flex-1 overflow-hidden cursor-grab active:cursor-grabbing',
    columnList: 'flex flex-col will-change-transform transform-gpu',
    option: [
      'flex w-full shrink-0 items-center justify-center truncate px-2 text-base text-[var(--picker-option-text-color)] transition-colors duration-200 ease-[var(--cubic-bezier)]',
      'data-[active]:font-medium data-[active]:text-on-surface',
      'data-[disabled]:opacity-[var(--opacity-disabled)] data-[disabled]:cursor-not-allowed',
    ],
    pickedBand:
      'pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 border-y border-outline bg-primary/[0.04] transition-[border-color] duration-200',
    maskTop:
      'pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-surface-container-high/95 via-surface-container-high/60 to-surface-container-high/0',
    maskBottom:
      'pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-surface-container-high/95 via-surface-container-high/60 to-surface-container-high/0',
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
  maskTop: string
  maskBottom: string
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
    maskTop: slots.maskTop(),
    maskBottom: slots.maskBottom(),
  }
}
