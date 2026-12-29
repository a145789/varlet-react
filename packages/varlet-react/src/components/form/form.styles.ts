import { tv } from 'tailwind-variants'

const formTv = tv({
  base: 'flex w-full flex-col gap-4',
})

const fieldTv = tv({
  slots: {
    root: 'flex w-full flex-col gap-1.5',
    label: [
      'inline-flex items-center gap-1 text-sm font-medium leading-5 text-on-surface',
      'data-[disabled]:text-text-disabled data-[disabled]:cursor-not-allowed',
    ],
    requiredMark: 'text-danger',
    control: 'w-full',
    description: 'text-xs leading-4 text-on-surface-variant',
    error: 'text-xs leading-4 text-danger',
  },
})

export interface FieldSlots {
  root: string
  label: string
  requiredMark: string
  control: string
  description: string
  error: string
}

/**
 * Resolves Tailwind v4 MD3 class names for Form.
 */
export function getFormStyles(): string {
  return formTv()
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Field.
 */
export function getFieldStyles(): FieldSlots {
  const slots = fieldTv()
  return {
    root: slots.root(),
    label: slots.label(),
    requiredMark: slots.requiredMark(),
    control: slots.control(),
    description: slots.description(),
    error: slots.error(),
  }
}
