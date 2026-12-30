import { tv } from 'tailwind-variants'
import type { FieldSize, FieldVariant } from '../field-decorator'

export type SelectVariant = FieldVariant
export type SelectSize = FieldSize
export type SelectMenuRadius = 'normal' | 'large'
export type SelectTextAlign = 'left' | 'center' | 'right'

const selectTv = tv({
  slots: {
    trigger: [
      'flex w-full cursor-pointer items-center justify-between gap-2 text-on-surface outline-none transition-colors',
      'data-[placeholder]:text-on-surface-variant/60',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
      'data-[readonly]:cursor-default',
    ],
    flatTrigger: [
      'flex w-full cursor-pointer items-center justify-between gap-2 bg-transparent p-0 text-on-surface outline-none',
      'data-[placeholder]:text-on-surface-variant/60',
      'data-[disabled]:cursor-not-allowed',
      'data-[readonly]:cursor-default',
    ],
    value: 'min-w-0 flex-1 truncate transition-opacity duration-150',
    chipsValue:
      'flex min-w-0 flex-1 flex-wrap items-center gap-[5px] py-[2px] transition-opacity duration-150',
    chip: [
      'inline-flex h-6 max-w-full shrink-0 items-center gap-1 rounded-full px-2',
      'bg-[var(--select-chip-background-color)] text-sm font-medium leading-none text-on-surface whitespace-nowrap',
    ],
    chipLabel: 'truncate',
    chipClose: [
      'inline-flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-full',
      'text-on-surface-variant transition-colors hover:bg-on-surface/12 hover:text-on-surface',
      'outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
    ],
    icon: [
      'inline-flex shrink-0 items-center justify-center text-on-surface-variant transition-[transform] duration-200 will-change-transform',
      'data-[popup-open]:[transform:rotate(180deg)]',
    ],
    suffixGroup: 'inline-flex shrink-0 items-center gap-1.5',
    clearButton: [
      'inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-on-surface-variant',
      'transition-colors hover:bg-on-surface/8 hover:text-on-surface',
      'focus-visible:outline-2 focus-visible:outline-primary',
    ],
    positioner: 'z-[var(--z-popover)] outline-none',
    popup: [
      'min-w-[var(--anchor-width)] max-h-[278px] overflow-y-auto bg-surface-container py-[6px] text-on-surface var-elevation-3 outline-none',
      'origin-[var(--transform-origin)]',
      'will-change-[opacity,transform] transform-gpu',
      'transition-[opacity,transform] duration-200 ease-standard',
      'data-[starting-style]:opacity-0 data-[starting-style]:[transform:scale(0.95)]',
      'data-[ending-style]:opacity-0 data-[ending-style]:[transform:scale(0.95)]',
      'data-[instant]:transition-none',
    ],
    list: 'flex flex-col outline-none',
    searchWrapper:
      'flex items-center gap-2 border-b border-outline-variant px-3 py-2 text-on-surface-variant',
    searchIcon: 'h-4 w-4 shrink-0',
    searchInput:
      'min-w-0 flex-1 bg-transparent p-0 text-sm leading-5 text-on-surface outline-none placeholder:text-on-surface-variant/60',
    option: [
      'group/option relative flex min-h-[38px] w-full cursor-pointer select-none items-center justify-start gap-2.5 overflow-hidden px-3',
      'text-[16px] leading-6 text-[var(--option-text-color)] outline-none transition-colors [-webkit-tap-highlight-color:transparent]',
      'data-[highlighted]:bg-on-surface/8',
      'data-[selected]:bg-primary/20 data-[selected]:text-primary',
      'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    optionCheckbox: [
      'inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-shape-xs border-2 border-on-surface-variant bg-transparent',
      'transition-[background-color,border-color,color] duration-150',
      'group-data-[selected]/option:border-primary group-data-[selected]/option:bg-primary group-data-[selected]/option:text-on-primary',
    ],
    optionCheckIcon:
      'h-3 w-3 opacity-0 transition-opacity duration-150 group-data-[selected]/option:opacity-100',
    optionText: 'min-w-0 flex-1 truncate',
    empty:
      'flex h-[38px] items-center justify-center px-3 text-center text-sm text-on-surface-variant',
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
          'rounded-shape-xs border border-outline bg-transparent px-3',
          'hover:border-on-surface',
          'focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary',
          'data-[popup-open]:border-primary data-[popup-open]:ring-1 data-[popup-open]:ring-primary',
          'data-[invalid]:border-danger data-[invalid]:focus-visible:border-danger data-[invalid]:focus-visible:ring-danger data-[invalid]:data-[popup-open]:border-danger data-[invalid]:data-[popup-open]:ring-danger',
          'data-[disabled]:border-disabled',
        ],
      },
      filled: {
        trigger: [
          'rounded-t-shape-xs border-b border-outline bg-surface-container-highest px-3',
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
        flatTrigger: 'min-h-[20px] text-[14px] leading-[20px]',
      },
      normal: {
        trigger: 'min-h-10 py-2 text-[16px] leading-[24px]',
        flatTrigger: 'min-h-[24px] text-[16px] leading-[24px]',
      },
    },
    popupRadius: {
      normal: {
        popup: 'rounded-shape-xs',
      },
      large: {
        popup: 'rounded-shape-md',
      },
      xlarge: {
        popup: 'rounded-shape-lg',
      },
    },
    textAlign: {
      left: {
        trigger: 'text-left',
        flatTrigger: 'text-left',
        value: 'text-left',
        chipsValue: 'justify-start',
        optionText: 'text-left',
      },
      center: {
        trigger: 'text-center',
        flatTrigger: 'text-center',
        value: 'text-center',
        chipsValue: 'justify-center',
        optionText: 'text-center',
      },
      right: {
        trigger: 'text-right',
        flatTrigger: 'text-right',
        value: 'text-right',
        chipsValue: 'justify-end',
        optionText: 'text-right',
      },
    },
  },
  defaultVariants: {
    variant: 'standard',
    size: 'normal',
    popupRadius: 'normal',
    textAlign: 'left',
  },
})

export interface SelectSlots {
  trigger: string
  flatTrigger: string
  value: string
  chipsValue: string
  chip: string
  chipLabel: string
  chipClose: string
  icon: string
  suffixGroup: string
  clearButton: string
  positioner: string
  popup: string
  list: string
  searchWrapper: string
  searchIcon: string
  searchInput: string
  option: string
  optionCheckbox: string
  optionCheckIcon: string
  optionText: string
  empty: string
}

export interface GetSelectStylesOptions {
  variant?: SelectVariant
  size?: SelectSize
  menuRadius?: SelectMenuRadius
  largeRadius?: boolean
  textAlign?: SelectTextAlign
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Select.
 */
export function getSelectStyles(options: GetSelectStylesOptions = {}): SelectSlots {
  const popupRadius =
    options.menuRadius === 'large'
      ? 'large'
      : options.menuRadius === 'normal'
        ? 'normal'
        : options.largeRadius
          ? 'xlarge'
          : 'normal'
  const slots = selectTv({
    variant: options.variant ?? 'standard',
    size: options.size ?? 'normal',
    popupRadius,
    textAlign: options.textAlign ?? 'left',
  })
  return {
    trigger: slots.trigger(),
    flatTrigger: slots.flatTrigger(),
    value: slots.value(),
    chipsValue: slots.chipsValue(),
    chip: slots.chip(),
    chipLabel: slots.chipLabel(),
    chipClose: slots.chipClose(),
    icon: slots.icon(),
    suffixGroup: slots.suffixGroup(),
    clearButton: slots.clearButton(),
    positioner: slots.positioner(),
    popup: slots.popup(),
    list: slots.list(),
    searchWrapper: slots.searchWrapper(),
    searchIcon: slots.searchIcon(),
    searchInput: slots.searchInput(),
    option: slots.option(),
    optionCheckbox: slots.optionCheckbox(),
    optionCheckIcon: slots.optionCheckIcon(),
    optionText: slots.optionText(),
    empty: slots.empty(),
  }
}
