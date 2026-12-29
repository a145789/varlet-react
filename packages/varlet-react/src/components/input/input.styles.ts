import { tv } from 'tailwind-variants'

export type InputVariant = 'standard' | 'outlined'
export type InputSize = 'small' | 'normal'

const inputTv = tv({
  slots: {
    root: 'flex w-full flex-col gap-1',
    label: [
      'inline-flex items-center gap-1 text-xs font-medium leading-4 text-on-surface-variant transition-colors',
      'group-focus-within/input:text-primary',
      'data-[invalid]:text-danger data-[invalid]:group-focus-within/input:text-danger',
      'data-[disabled]:text-text-disabled data-[disabled]:cursor-not-allowed',
    ],
    requiredMark: 'text-danger',
    wrapper: [
      'relative flex w-full items-center gap-2 text-on-surface transition-colors',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    affix: 'inline-flex shrink-0 items-center justify-center text-on-surface-variant',
    input: [
      'min-w-0 flex-1 bg-transparent text-on-surface outline-none',
      'placeholder:text-on-surface-variant/60',
      'disabled:cursor-not-allowed disabled:text-text-disabled',
    ],
    clearButton: [
      'inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-on-surface-variant',
      'transition-colors hover:bg-on-surface/8 hover:text-on-surface',
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    footer: 'flex min-h-4 items-start justify-between gap-2 text-xs leading-4',
    message: 'text-on-surface-variant data-[invalid]:text-danger',
    count: 'ml-auto shrink-0 tabular-nums text-on-surface-variant',
  },
  variants: {
    variant: {
      standard: {
        wrapper: [
          'border-b border-outline bg-transparent rounded-none px-0',
          'hover:border-on-surface',
          'focus-within:border-b-2 focus-within:border-primary',
          'data-[invalid]:border-danger data-[invalid]:focus-within:border-danger',
          'data-[disabled]:border-disabled',
        ],
      },
      outlined: {
        wrapper: [
          'rounded-lg border border-outline bg-transparent px-3',
          'hover:border-on-surface',
          'focus-within:border-primary focus-within:ring-1 focus-within:ring-primary',
          'data-[invalid]:border-danger data-[invalid]:focus-within:border-danger data-[invalid]:focus-within:ring-danger',
          'data-[disabled]:border-disabled',
        ],
      },
    },
    size: {
      small: {
        wrapper: 'min-h-8 text-xs',
        input: 'py-1 text-xs leading-4',
      },
      normal: {
        wrapper: 'min-h-10 text-sm',
        input: 'py-2 text-sm leading-5',
      },
    },
    textarea: {
      true: {
        wrapper: 'items-start',
        input: 'resize-y leading-5',
        affix: 'pt-2',
        clearButton: 'mt-2',
      },
    },
  },
  defaultVariants: {
    variant: 'standard',
    size: 'normal',
    textarea: false,
  },
})

export interface InputSlots {
  root: string
  label: string
  requiredMark: string
  wrapper: string
  affix: string
  input: string
  clearButton: string
  footer: string
  message: string
  count: string
}

export interface GetInputStylesOptions {
  variant?: InputVariant
  size?: InputSize
  textarea?: boolean
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Input.
 */
export function getInputStyles(options: GetInputStylesOptions = {}): InputSlots {
  const slots = inputTv({
    variant: options.variant ?? 'standard',
    size: options.size ?? 'normal',
    textarea: options.textarea ?? false,
  })
  return {
    root: slots.root(),
    label: slots.label(),
    requiredMark: slots.requiredMark(),
    wrapper: slots.wrapper(),
    affix: slots.affix(),
    input: slots.input(),
    clearButton: slots.clearButton(),
    footer: slots.footer(),
    message: slots.message(),
    count: slots.count(),
  }
}
