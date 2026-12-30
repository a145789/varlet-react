import { tv } from 'tailwind-variants'

export type PaperVariant = 'standard' | 'outlined' | 'filled'
export type PaperSurface = 'default' | 'low'

const paperTv = tv({
  base: 'var-paper relative overflow-hidden rounded-shape-xs transition-[background-color,box-shadow,color] duration-200',
  variants: {
    variant: {
      standard: 'bg-surface-container-highest text-on-surface',
      outlined: 'border border-outline bg-transparent text-on-surface',
      filled: 'bg-surface-container-high text-on-surface',
    },
    surface: {
      default: '',
      low: '',
    },
    round: {
      true: 'rounded-full',
      false: '',
    },
    inline: {
      true: 'inline-flex',
      false: 'block',
    },
    clickable: {
      true: 'cursor-pointer select-none',
      false: '',
    },
    disabled: {
      true: 'cursor-not-allowed opacity-60 pointer-events-none',
      false: '',
    },
  },
  compoundVariants: [
    {
      variant: 'standard',
      surface: 'low',
      class: 'bg-[var(--paper-surface-low-background)]',
    },
  ],
  defaultVariants: {
    variant: 'standard',
    surface: 'default',
    round: false,
    inline: false,
    clickable: false,
    disabled: false,
  },
})

export interface PaperStyleOptions {
  variant?: PaperVariant
  surface?: PaperSurface
  round?: boolean
  inline?: boolean
  clickable?: boolean
  disabled?: boolean
}

export function getPaperClasses(options: PaperStyleOptions = {}): string {
  return paperTv(options)
}
