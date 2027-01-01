import { tv } from '../../utils/tv'

export type PaperVariant = 'standard' | 'outlined' | 'filled'
export type PaperSurface = 'default' | 'low'

const paperTv = tv({
  base: 'var-paper relative overflow-hidden rounded-shape-md transition-[background-color,box-shadow,color] duration-200', // vue: --paper-border-radius
  variants: {
    variant: {
      standard: 'bg-paper-background text-on-surface', // vue: --paper-background@background-color
      outlined: 'border border-outline bg-transparent text-on-surface', // vue: --paper-outline-color@border-color --paper-outlined-background@background-color
      filled: 'bg-surface-container-highest text-on-surface', // vue: --paper-filled-background@background-color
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
      class: 'bg-paper-surface-low-background', // vue: --paper-surface-low-background@background-color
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
