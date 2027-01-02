import { tv } from '../../utils/tv'

export type ChipVariant = 'filled' | 'tonal' | 'outlined'
export type ChipColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type ChipSize = 'mini' | 'small' | 'normal' | 'large'

const chipTv = tv({
  slots: {
    root: [
      'relative inline-flex w-fit items-center justify-center shrink-0 overflow-hidden align-middle',
      'whitespace-nowrap select-none',
      'transition-[background-color,color,border-color,border-radius,opacity,filter] duration-250 ease-standard',
    ],
    closeButton: [
      'relative z-10 inline-flex items-center justify-center shrink-0 rounded-full p-0.5 -mr-0.5',
      'cursor-pointer text-current opacity-70 transition-opacity hover:opacity-100',
      'outline-none',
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
        root: 'h-4 px-1 text-2xs leading-[inherit]',
      },
      small: {
        root: 'h-6 px-1.5 text-xs leading-[inherit]',
      },
      normal: {
        root: 'h-8 px-2.5 text-sm leading-[inherit]',
      },
      large: {
        root: 'h-10 px-4.25 text-base leading-[inherit]',
      },
    },
    round: {
      true: {
        root: 'rounded-shape-sm',
      },
      false: {
        root: 'rounded-[2px]',
      },
    },
    block: {
      true: {
        root: 'flex w-full',
      },
      false: {},
    },
    interactive: {
      true: {
        root: 'cursor-pointer',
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
    // filled (solid palette)
    {
      variant: 'filled',
      color: 'default',
      class: { root: 'bg-surface-container-high text-chip-default-text' },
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
      class: { root: 'bg-surface-neutral-highest text-chip-default-text' },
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

    // outlined (transparent background, currentColor border)
    {
      variant: 'outlined',
      color: 'default',
      class: { root: 'border-current' },
    },
    {
      variant: 'outlined',
      color: 'primary',
      class: { root: 'border-current text-primary' },
    },
    {
      variant: 'outlined',
      color: 'info',
      class: { root: 'border-current text-info' },
    },
    {
      variant: 'outlined',
      color: 'success',
      class: { root: 'border-current text-success' },
    },
    {
      variant: 'outlined',
      color: 'warning',
      class: { root: 'border-current text-warning' },
    },
    {
      variant: 'outlined',
      color: 'danger',
      class: { root: 'border-current text-danger' },
    },
  ],
  defaultVariants: {
    variant: 'filled',
    color: 'default',
    size: 'normal',
    round: true,
    block: false,
    interactive: false,
    disabled: false,
  },
})

export interface ChipStyleOptions {
  variant?: ChipVariant
  color?: ChipColor
  size?: ChipSize
  round?: boolean
  block?: boolean
  interactive?: boolean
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
