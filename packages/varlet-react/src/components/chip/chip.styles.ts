import { tv } from 'tailwind-variants'

export type ChipVariant = 'filled' | 'tonal' | 'outlined'
export type ChipColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type ChipSize = 'mini' | 'small' | 'normal' | 'large'

const chipTv = tv({
  slots: {
    root: [
      'inline-flex items-center justify-center shrink-0 align-middle',
      'font-medium leading-none whitespace-nowrap select-none',
      'transition-[background-color,color,border-color,opacity] duration-200',
    ],
    closeButton: [
      'inline-flex items-center justify-center shrink-0 rounded-full p-0.5 -mr-0.5',
      'cursor-pointer text-current opacity-70 transition-opacity hover:opacity-100',
      'outline-none focus-visible:ring-2 focus-visible:ring-current/40',
      'disabled:pointer-events-none disabled:cursor-not-allowed',
    ],
  },
  variants: {
    variant: {
      filled: {},
      tonal: {},
      outlined: {
        root: 'border bg-transparent',
      },
    },
    color: {
      default: {},
      primary: {},
      info: {},
      success: {},
      warning: {},
      danger: {},
    },
    size: {
      mini: {
        root: 'h-5 px-1.5 text-xs gap-1',
      },
      small: {
        root: 'h-6 px-2 text-sm gap-1',
      },
      normal: {
        root: 'h-8 px-3 text-md gap-1.5',
      },
      large: {
        root: 'h-10 px-4 text-lg gap-2',
      },
    },
    round: {
      true: {
        root: 'rounded-full',
      },
      false: {
        root: 'rounded-[4px]',
      },
    },
    block: {
      true: {
        root: 'flex w-full',
      },
      false: {},
    },
    disabled: {
      true: {
        root: 'opacity-60 pointer-events-none cursor-not-allowed',
      },
      false: {},
    },
  },
  compoundVariants: [
    // filled
    {
      variant: 'filled',
      color: 'default',
      class: { root: 'bg-surface-container-high text-on-surface' },
    },
    { variant: 'filled', color: 'primary', class: { root: 'bg-primary text-on-primary' } },
    { variant: 'filled', color: 'info', class: { root: 'bg-info text-on-info' } },
    { variant: 'filled', color: 'success', class: { root: 'bg-success text-on-success' } },
    { variant: 'filled', color: 'warning', class: { root: 'bg-warning text-on-warning' } },
    { variant: 'filled', color: 'danger', class: { root: 'bg-danger text-on-danger' } },

    // tonal
    {
      variant: 'tonal',
      color: 'default',
      class: { root: 'bg-surface-container-highest text-on-surface-variant' },
    },
    {
      variant: 'tonal',
      color: 'primary',
      class: { root: 'bg-primary-container text-on-primary-container' },
    },
    {
      variant: 'tonal',
      color: 'info',
      class: { root: 'bg-info-container text-on-info-container' },
    },
    {
      variant: 'tonal',
      color: 'success',
      class: { root: 'bg-success-container text-on-success-container' },
    },
    {
      variant: 'tonal',
      color: 'warning',
      class: { root: 'bg-warning-container text-on-warning-container' },
    },
    {
      variant: 'tonal',
      color: 'danger',
      class: { root: 'bg-danger-container text-on-danger-container' },
    },

    // outlined
    {
      variant: 'outlined',
      color: 'default',
      class: { root: 'border-outline text-on-surface-variant' },
    },
    { variant: 'outlined', color: 'primary', class: { root: 'border-primary text-primary' } },
    { variant: 'outlined', color: 'info', class: { root: 'border-info text-info' } },
    { variant: 'outlined', color: 'success', class: { root: 'border-success text-success' } },
    { variant: 'outlined', color: 'warning', class: { root: 'border-warning text-warning' } },
    { variant: 'outlined', color: 'danger', class: { root: 'border-danger text-danger' } },
  ],
  defaultVariants: {
    variant: 'filled',
    color: 'default',
    size: 'normal',
    round: true,
    block: false,
    disabled: false,
  },
})

export interface ChipStyleOptions {
  variant?: ChipVariant
  color?: ChipColor
  size?: ChipSize
  round?: boolean
  block?: boolean
  disabled?: boolean
}

export interface ChipStyleClasses {
  root: string
  closeButton: string
}

export function getChipClasses(options: ChipStyleOptions = {}): ChipStyleClasses {
  const slots = chipTv(options)
  return {
    root: slots.root(),
    closeButton: slots.closeButton(),
  }
}
