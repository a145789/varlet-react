import { tv } from 'tailwind-variants'
import type { ButtonColor, ButtonSize, ButtonVariant } from '../../provider/varlet-provider'

export type ButtonShape = 'pill' | 'round' | 'fab'

const buttonTv = tv({
  base: [
    'relative inline-flex items-center justify-center overflow-hidden shrink-0',
    'font-medium leading-none whitespace-nowrap select-none cursor-pointer',
    'transition-[background-color,color,border-color,box-shadow,opacity] duration-200',
    'outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1',
    'disabled:pointer-events-none disabled:cursor-not-allowed',
    'data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed',
  ],
  variants: {
    variant: {
      filled: [
        'disabled:bg-disabled disabled:text-text-disabled disabled:shadow-none',
        'data-[disabled]:bg-disabled data-[disabled]:text-text-disabled data-[disabled]:shadow-none',
      ],
      tonal: [
        'disabled:bg-disabled disabled:text-text-disabled disabled:shadow-none',
        'data-[disabled]:bg-disabled data-[disabled]:text-text-disabled data-[disabled]:shadow-none',
      ],
      outlined: [
        'border bg-transparent',
        'disabled:border-disabled disabled:bg-transparent disabled:text-text-disabled',
        'data-[disabled]:border-disabled data-[disabled]:bg-transparent data-[disabled]:text-text-disabled',
      ],
      text: [
        'bg-transparent shadow-none',
        'disabled:bg-transparent disabled:text-text-disabled',
        'data-[disabled]:bg-transparent data-[disabled]:text-text-disabled',
      ],
      elevated: [
        'bg-surface-container-low',
        'disabled:bg-disabled disabled:text-text-disabled disabled:shadow-none',
        'data-[disabled]:bg-disabled data-[disabled]:text-text-disabled data-[disabled]:shadow-none',
      ],
    },
    color: {
      default: '',
      primary: '',
      info: '',
      success: '',
      warning: '',
      danger: '',
    },
    size: {
      mini: 'h-5 px-2 text-xs gap-1',
      small: 'h-7 px-3 text-sm gap-1.5',
      normal: 'h-9 px-4 text-md gap-2',
      large: 'h-11 px-[22px] text-lg gap-2',
    },
    shape: {
      pill: 'rounded-full',
      round: 'rounded-full p-0 aspect-square',
      fab: 'rounded-[16px] w-14 h-14 p-0',
    },
    block: {
      true: 'flex w-full',
      false: '',
    },
    loading: {
      true: 'cursor-wait',
      false: '',
    },
  },
  compoundVariants: [
    // filled
    {
      variant: 'filled',
      color: 'default',
      class: 'bg-surface-container-high text-on-surface hover:brightness-95',
    },
    {
      variant: 'filled',
      color: 'primary',
      class: 'bg-primary text-on-primary hover:brightness-95',
    },
    { variant: 'filled', color: 'info', class: 'bg-info text-on-info hover:brightness-95' },
    {
      variant: 'filled',
      color: 'success',
      class: 'bg-success text-on-success hover:brightness-95',
    },
    {
      variant: 'filled',
      color: 'warning',
      class: 'bg-warning text-on-warning hover:brightness-95',
    },
    { variant: 'filled', color: 'danger', class: 'bg-danger text-on-danger hover:brightness-95' },

    // tonal
    {
      variant: 'tonal',
      color: 'default',
      class: 'bg-surface-container-high text-on-surface-variant hover:brightness-95',
    },
    {
      variant: 'tonal',
      color: 'primary',
      class: 'bg-primary-container text-on-primary-container hover:brightness-95',
    },
    {
      variant: 'tonal',
      color: 'info',
      class: 'bg-info-container text-on-info-container hover:brightness-95',
    },
    {
      variant: 'tonal',
      color: 'success',
      class: 'bg-success-container text-on-success-container hover:brightness-95',
    },
    {
      variant: 'tonal',
      color: 'warning',
      class: 'bg-warning-container text-on-warning-container hover:brightness-95',
    },
    {
      variant: 'tonal',
      color: 'danger',
      class: 'bg-danger-container text-on-danger-container hover:brightness-95',
    },

    // outlined
    {
      variant: 'outlined',
      color: 'default',
      class: 'border-outline text-on-surface-variant hover:bg-on-surface/8',
    },
    {
      variant: 'outlined',
      color: 'primary',
      class: 'border-primary text-primary hover:bg-primary/8',
    },
    { variant: 'outlined', color: 'info', class: 'border-info text-info hover:bg-info/8' },
    {
      variant: 'outlined',
      color: 'success',
      class: 'border-success text-success hover:bg-success/8',
    },
    {
      variant: 'outlined',
      color: 'warning',
      class: 'border-warning text-warning hover:bg-warning/8',
    },
    { variant: 'outlined', color: 'danger', class: 'border-danger text-danger hover:bg-danger/8' },

    // text
    { variant: 'text', color: 'default', class: 'text-on-surface-variant hover:bg-on-surface/8' },
    { variant: 'text', color: 'primary', class: 'text-primary hover:bg-primary/8' },
    { variant: 'text', color: 'info', class: 'text-info hover:bg-info/8' },
    { variant: 'text', color: 'success', class: 'text-success hover:bg-success/8' },
    { variant: 'text', color: 'warning', class: 'text-warning hover:bg-warning/8' },
    { variant: 'text', color: 'danger', class: 'text-danger hover:bg-danger/8' },

    // elevated
    { variant: 'elevated', color: 'default', class: 'text-primary hover:bg-primary/8' },
    { variant: 'elevated', color: 'primary', class: 'text-primary hover:bg-primary/8' },
    { variant: 'elevated', color: 'info', class: 'text-info hover:bg-info/8' },
    { variant: 'elevated', color: 'success', class: 'text-success hover:bg-success/8' },
    { variant: 'elevated', color: 'warning', class: 'text-warning hover:bg-warning/8' },
    { variant: 'elevated', color: 'danger', class: 'text-danger hover:bg-danger/8' },

    // round icon-button dimensions
    { shape: 'round', size: 'mini', class: 'w-5 h-5' },
    { shape: 'round', size: 'small', class: 'w-7 h-7' },
    { shape: 'round', size: 'normal', class: 'w-9 h-9' },
    { shape: 'round', size: 'large', class: 'w-11 h-11' },
  ],
  defaultVariants: {
    variant: 'filled',
    color: 'default',
    size: 'normal',
    shape: 'pill',
    block: false,
    loading: false,
  },
})

export interface ButtonStyleOptions {
  variant?: ButtonVariant
  color?: ButtonColor
  size?: ButtonSize
  shape?: ButtonShape
  block?: boolean
  loading?: boolean
}

export function getButtonClasses(options: ButtonStyleOptions = {}): string {
  return buttonTv(options)
}
