import { tv } from '../../utils/tv'

const cellTv = tv({
  slots: {
    root: [
      'relative box-border flex min-h-10 w-full items-center overflow-hidden px-3 py-2.5', // vue: --cell-min-height --cell-padding
      'text-sm leading-[inherit] text-on-surface outline-none transition-[background-color,color] duration-200 ease-standard', // vue: --cell-font-size --cell-color@color
    ],
    icon: 'mr-2 flex shrink-0 items-center text-on-surface-variant', // vue: --cell-icon-right@margin-right
    content: 'min-w-0 flex-1',
    title: 'truncate leading-[1.5] text-on-surface', // vue: --cell-title-line-height
    description: 'mt-1 text-xs leading-[1.5] text-on-surface-variant', // vue: --cell-description-color@color --cell-description-font-size --cell-description-line-height --cell-description-margin-top@margin-top
    extra: 'ml-2 flex shrink-0 items-center text-on-surface-variant', // vue: --cell-extra-left@margin-left
  },
  variants: {
    border: {
      true: {
        root: [
          'after:pointer-events-none after:absolute after:bottom-0',
          'after:left-[var(--var-cell-border-offset,12px)] after:right-[var(--var-cell-border-offset,12px)]', // vue: --cell-border-left@left --cell-border-right@right
          'after:origin-bottom after:scale-y-50 after:border-b after:border-outline after:transition-[border-color] after:duration-250 after:content-[""]', // vue: --cell-border-color@border-color
        ],
      },
      false: {},
    },
    clickable: {
      true: {
        root: 'cursor-pointer select-none',
      },
      false: {},
    },
    disabled: {
      true: {
        root: 'pointer-events-none cursor-not-allowed text-text-disabled opacity-60',
        icon: 'text-text-disabled',
        title: 'text-text-disabled',
        description: 'text-text-disabled',
        extra: 'text-text-disabled',
      },
      false: {},
    },
  },
  defaultVariants: {
    border: false,
    clickable: false,
    disabled: false,
  },
})

export interface CellSlots {
  root: string
  icon: string
  content: string
  title: string
  description: string
  extra: string
}

export interface CellStyleOptions {
  border?: boolean
  clickable?: boolean
  disabled?: boolean
}

export function getCellStyles(options: CellStyleOptions = {}): CellSlots {
  const slots = cellTv(options)
  return {
    root: slots.root(),
    icon: slots.icon(),
    content: slots.content(),
    title: slots.title(),
    description: slots.description(),
    extra: slots.extra(),
  }
}
