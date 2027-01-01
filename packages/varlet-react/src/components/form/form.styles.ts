import { tv } from '../../utils/tv'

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
    details: 'mt-1.5 flex w-full items-start justify-between text-xs leading-[inherit]', // vue: --form-details-margin-top@margin-top --form-details-font-size
    error: 'mr-1 min-w-0 flex-1 text-danger', // vue: --form-details-message-margin-right@margin-right --form-details-error-message-color@color
    extraMessage: 'ml-auto shrink-0 text-right text-form-extra-message', // vue: --form-details-extra-message-color@color
  },
})

export interface FieldSlots {
  root: string
  label: string
  requiredMark: string
  control: string
  description: string
  details: string
  error: string
  extraMessage: string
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
    details: slots.details(),
    error: slots.error(),
    extraMessage: slots.extraMessage(),
  }
}
