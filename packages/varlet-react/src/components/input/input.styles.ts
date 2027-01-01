import { tv } from '../../utils/tv'
import type { FieldSize, FieldVariant } from '../field-decorator'

export type InputVariant = FieldVariant
export type InputSize = FieldSize

const inputTv = tv({
  slots: {
    input: [
      'min-w-0 flex-1 bg-transparent p-0 text-on-surface caret-primary outline-none',
      'h-6 text-base leading-[inherit]', // vue: --input-input-height@height --input-input-font-size
      'aria-[invalid=true]:caret-danger',
      'transition-[color] duration-200 ease-standard',
      'placeholder:transition-opacity placeholder:duration-150',
      'disabled:cursor-not-allowed disabled:text-text-disabled',
    ],
    clearButton: [
      'inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-on-surface-variant',
      'transition-[background-color,color] duration-200 ease-standard',
      'hover:bg-on-surface/[var(--opacity-hover)] hover:text-on-surface',
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    suffixGroup: 'inline-flex items-center gap-1.5',
  },
  variants: {
    textarea: {
      true: {
        input: 'h-auto min-h-6 font-inherit', // vue: --input-textarea-height --input-input-height@min-height
      },
      false: {},
    },
    resize: {
      true: {},
      false: {},
    },
    hidePlaceholder: {
      true: {
        input: 'placeholder:opacity-0',
      },
      false: {
        input: 'placeholder:text-on-surface-variant/60 placeholder:opacity-100',
      },
    },
  },
  compoundVariants: [
    {
      textarea: true,
      resize: true,
      class: {
        input: 'resize-y',
      },
    },
    {
      textarea: true,
      resize: false,
      class: {
        input: 'resize-none',
      },
    },
  ],
  defaultVariants: {
    textarea: false,
    resize: false,
    hidePlaceholder: false,
  },
})

export interface InputSlots {
  input: string
  clearButton: string
  suffixGroup: string
}

export interface GetInputStylesOptions {
  textarea?: boolean
  resize?: boolean
  hidePlaceholder?: boolean
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Input.
 */
export function getInputStyles(options: GetInputStylesOptions = {}): InputSlots {
  const slots = inputTv({
    textarea: options.textarea ?? false,
    resize: options.resize ?? false,
    hidePlaceholder: options.hidePlaceholder ?? false,
  })
  return {
    input: slots.input(),
    clearButton: slots.clearButton(),
    suffixGroup: slots.suffixGroup(),
  }
}
