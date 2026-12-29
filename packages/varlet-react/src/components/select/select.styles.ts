import { tv } from 'tailwind-variants'
import type { FieldSize, FieldVariant } from '../field-decorator'

export type SelectVariant = FieldVariant
export type SelectSize = FieldSize

const selectTv = tv({
  slots: {
    trigger: [
      'flex w-full cursor-pointer items-center justify-between gap-2 text-left text-on-surface outline-none transition-colors',
      'data-[placeholder]:text-on-surface-variant/60',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
      'data-[readonly]:cursor-default',
    ],
    flatTrigger: [
      'flex w-full cursor-pointer items-center justify-between gap-2 bg-transparent p-0 text-left text-on-surface outline-none',
      'data-[placeholder]:text-on-surface-variant/60',
      'data-[disabled]:cursor-not-allowed',
      'data-[readonly]:cursor-default',
    ],
    value: 'min-w-0 flex-1 truncate transition-opacity duration-150',
    icon: [
      'inline-flex shrink-0 items-center justify-center text-on-surface-variant transition-transform duration-150',
      'data-[popup-open]:rotate-180',
    ],
    clearButton: [
      'inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-on-surface-variant',
      'transition-colors hover:bg-on-surface/8 hover:text-on-surface',
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    positioner: 'z-50 outline-none',
    popup: [
      'min-w-[var(--anchor-width)] max-h-72 overflow-y-auto rounded-xl bg-surface-container py-1 text-on-surface var-elevation-2 outline-none',
      'origin-[var(--transform-origin)]',
      'will-change-[opacity,scale,transform] transform-gpu',
      'transition-[opacity,scale,transform] duration-180 ease-[var(--cubic-bezier)]',
      'data-[starting-style]:opacity-0 data-[starting-style]:scale-95',
      'data-[ending-style]:opacity-0 data-[ending-style]:scale-95',
      'data-[instant]:transition-none',
    ],
    list: 'flex flex-col outline-none',
    option: [
      'flex w-full cursor-pointer select-none items-center justify-between gap-2 px-3 py-2 text-sm leading-5 text-on-surface outline-none transition-colors',
      'data-[highlighted]:bg-on-surface/8',
      'data-[selected]:bg-primary-container/50 data-[selected]:font-medium data-[selected]:text-primary',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    optionIndicator: 'inline-flex shrink-0 items-center justify-center text-primary',
    empty: 'px-3 py-4 text-center text-sm text-on-surface-variant',
  },
  variants: {
    variant: {
      standard: {
        trigger: [
          'rounded-none border-b border-outline bg-transparent px-0',
          'hover:border-on-surface',
          'focus-visible:border-b-2 focus-visible:border-primary',
          'data-[popup-open]:border-b-2 data-[popup-open]:border-primary',
          'data-[invalid]:border-danger data-[invalid]:focus-visible:border-danger data-[invalid]:data-[popup-open]:border-danger',
          'data-[disabled]:border-disabled',
        ],
      },
      outlined: {
        trigger: [
          'rounded-[4px] border border-outline bg-transparent px-3',
          'hover:border-on-surface',
          'focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary',
          'data-[popup-open]:border-primary data-[popup-open]:ring-1 data-[popup-open]:ring-primary',
          'data-[invalid]:border-danger data-[invalid]:focus-visible:border-danger data-[invalid]:focus-visible:ring-danger data-[invalid]:data-[popup-open]:border-danger data-[invalid]:data-[popup-open]:ring-danger',
          'data-[disabled]:border-disabled',
        ],
      },
      filled: {
        trigger: [
          'rounded-t-[4px] border-b border-outline bg-surface-container-highest px-3',
          'hover:bg-on-surface/[0.08] hover:border-on-surface',
          'focus-visible:border-b-2 focus-visible:border-primary',
          'data-[popup-open]:border-b-2 data-[popup-open]:border-primary',
          'data-[invalid]:border-danger data-[invalid]:focus-visible:border-danger data-[invalid]:data-[popup-open]:border-danger',
          'data-[disabled]:border-disabled data-[disabled]:hover:bg-surface-container-highest',
        ],
      },
    },
    size: {
      small: {
        trigger: 'min-h-8 py-1 text-[14px] leading-[20px]',
        flatTrigger: 'text-[14px] leading-[20px]',
      },
      normal: {
        trigger: 'min-h-10 py-2 text-[16px] leading-[24px]',
        flatTrigger: 'text-[16px] leading-[24px]',
      },
    },
  },
  defaultVariants: {
    variant: 'standard',
    size: 'normal',
  },
})

export interface SelectSlots {
  trigger: string
  flatTrigger: string
  value: string
  icon: string
  clearButton: string
  positioner: string
  popup: string
  list: string
  option: string
  optionIndicator: string
  empty: string
}

export interface GetSelectStylesOptions {
  variant?: SelectVariant
  size?: SelectSize
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Select.
 */
export function getSelectStyles(options: GetSelectStylesOptions = {}): SelectSlots {
  const slots = selectTv({
    variant: options.variant ?? 'standard',
    size: options.size ?? 'normal',
  })
  return {
    trigger: slots.trigger(),
    flatTrigger: slots.flatTrigger(),
    value: slots.value(),
    icon: slots.icon(),
    clearButton: slots.clearButton(),
    positioner: slots.positioner(),
    popup: slots.popup(),
    list: slots.list(),
    option: slots.option(),
    optionIndicator: slots.optionIndicator(),
    empty: slots.empty(),
  }
}
