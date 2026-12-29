import { tv } from 'tailwind-variants'

export type SelectVariant = 'standard' | 'outlined'
export type SelectSize = 'small' | 'normal'

const selectTv = tv({
  slots: {
    root: 'flex w-full flex-col gap-1',
    label: [
      'inline-flex items-center gap-1 text-xs font-medium leading-4 text-on-surface-variant transition-colors',
      'data-[invalid]:text-danger',
      'data-[disabled]:text-text-disabled data-[disabled]:cursor-not-allowed',
    ],
    triggerWrapper: 'relative flex w-full items-center',
    trigger: [
      'flex w-full cursor-pointer items-center justify-between gap-2 text-left text-on-surface outline-none transition-colors',
      'data-[placeholder]:text-on-surface-variant/60',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
      'data-[readonly]:cursor-default',
    ],
    value: 'min-w-0 flex-1 truncate',
    icon: [
      'inline-flex shrink-0 items-center justify-center text-on-surface-variant transition-transform duration-150',
      'data-[popup-open]:rotate-180',
    ],
    clearButton: [
      'absolute right-8 inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-on-surface-variant',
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
    message: 'text-xs leading-4 text-on-surface-variant data-[invalid]:text-danger',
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
          'rounded-lg border border-outline bg-transparent px-3',
          'hover:border-on-surface',
          'focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary',
          'data-[popup-open]:border-primary data-[popup-open]:ring-1 data-[popup-open]:ring-primary',
          'data-[invalid]:border-danger data-[invalid]:focus-visible:border-danger data-[invalid]:focus-visible:ring-danger data-[invalid]:data-[popup-open]:border-danger data-[invalid]:data-[popup-open]:ring-danger',
          'data-[disabled]:border-disabled',
        ],
      },
    },
    size: {
      small: {
        trigger: 'min-h-8 py-1 text-xs leading-4',
      },
      normal: {
        trigger: 'min-h-10 py-2 text-sm leading-5',
      },
    },
  },
  defaultVariants: {
    variant: 'standard',
    size: 'normal',
  },
})

export interface SelectSlots {
  root: string
  label: string
  triggerWrapper: string
  trigger: string
  value: string
  icon: string
  clearButton: string
  positioner: string
  popup: string
  list: string
  option: string
  optionIndicator: string
  empty: string
  message: string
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
    root: slots.root(),
    label: slots.label(),
    triggerWrapper: slots.triggerWrapper(),
    trigger: slots.trigger(),
    value: slots.value(),
    icon: slots.icon(),
    clearButton: slots.clearButton(),
    positioner: slots.positioner(),
    popup: slots.popup(),
    list: slots.list(),
    option: slots.option(),
    optionIndicator: slots.optionIndicator(),
    empty: slots.empty(),
    message: slots.message(),
  }
}
