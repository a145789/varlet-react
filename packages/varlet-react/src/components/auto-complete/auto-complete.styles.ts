import { tv } from 'tailwind-variants'
import type { FieldSize, FieldVariant } from '../field-decorator'

export type AutoCompleteVariant = FieldVariant
export type AutoCompleteSize = FieldSize
export type AutoCompleteMenuRadius = 'normal' | 'large'

const autoCompleteTv = tv({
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
    positioner: 'z-50 outline-none',
    popup: [
      'min-w-[var(--anchor-width)] max-h-64 overflow-y-auto bg-surface-container-high py-1.5 text-on-surface var-elevation-3 outline-none',
      'origin-[var(--transform-origin)]',
      'will-change-[opacity,transform] transform-gpu',
      'transition-[opacity,transform] duration-200 ease-[var(--cubic-bezier)]',
      'data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.96)]',
      'data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.96)]',
      'data-[instant]:transition-none',
    ],
    list: 'flex flex-col outline-none',
    option: [
      'flex w-full cursor-pointer select-none items-center px-3 py-2 text-sm leading-5 text-on-surface outline-none transition-[background-color,color] duration-200 ease-[var(--cubic-bezier)]',
      'data-[highlighted]:bg-on-surface/[var(--opacity-hover)]',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    empty: 'px-3 py-3 text-center text-sm text-on-surface-variant',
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
    menuRadius: {
      normal: {
        popup: 'rounded-[4px]',
      },
      large: {
        popup: 'rounded-[12px]',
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
    menuRadius: 'normal',
    hidePlaceholder: false,
  },
})

export interface AutoCompleteSlots {
  input: string
  clearButton: string
  suffixGroup: string
  positioner: string
  popup: string
  list: string
  option: string
  empty: string
}

export interface GetAutoCompleteStylesOptions {
  size?: AutoCompleteSize
  menuRadius?: AutoCompleteMenuRadius
  hidePlaceholder?: boolean
}

/**
 * Resolves Tailwind v4 MD3 slot class names for AutoComplete.
 */
export function getAutoCompleteStyles(
  options: GetAutoCompleteStylesOptions = {},
): AutoCompleteSlots {
  const slots = autoCompleteTv({
    size: options.size ?? 'normal',
    menuRadius: options.menuRadius ?? 'normal',
    hidePlaceholder: options.hidePlaceholder ?? false,
  })
  return {
    input: slots.input(),
    clearButton: slots.clearButton(),
    suffixGroup: slots.suffixGroup(),
    positioner: slots.positioner(),
    popup: slots.popup(),
    list: slots.list(),
    option: slots.option(),
    empty: slots.empty(),
  }
}
