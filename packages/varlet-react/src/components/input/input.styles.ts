import { tv } from 'tailwind-variants'
import type { FieldSize, FieldVariant } from '../field-decorator'

export type InputVariant = FieldVariant
export type InputSize = FieldSize

const inputTv = tv({
  slots: {
    input: [
      'min-w-0 flex-1 bg-transparent p-0 text-on-surface caret-primary outline-none',
      'aria-[invalid=true]:caret-danger',
      'transition-[color] duration-200 ease-[var(--cubic-bezier)]',
      'placeholder:transition-opacity placeholder:duration-150',
      'disabled:cursor-not-allowed disabled:text-text-disabled',
    ],
    clearButton: [
      'inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-on-surface-variant',
      'transition-[background-color,color] duration-200 ease-[var(--cubic-bezier)]',
      'hover:bg-on-surface/[var(--opacity-hover)] hover:text-on-surface',
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    suffixGroup: 'inline-flex items-center gap-1.5',
  },
  variants: {
    size: {
      small: {
        input: 'text-[14px] leading-[20px]',
      },
      normal: {
        input: 'text-[16px] leading-[24px]',
      },
    },
    textarea: {
      true: {
        input: 'min-h-6 resize-y',
      },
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
  defaultVariants: {
    size: 'normal',
    textarea: false,
    hidePlaceholder: false,
  },
})

export interface InputSlots {
  input: string
  clearButton: string
  suffixGroup: string
}

export interface GetInputStylesOptions {
  size?: InputSize
  textarea?: boolean
  hidePlaceholder?: boolean
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Input.
 */
export function getInputStyles(options: GetInputStylesOptions = {}): InputSlots {
  const slots = inputTv({
    size: options.size ?? 'normal',
    textarea: options.textarea ?? false,
    hidePlaceholder: options.hidePlaceholder ?? false,
  })
  return {
    input: slots.input(),
    clearButton: slots.clearButton(),
    suffixGroup: slots.suffixGroup(),
  }
}
