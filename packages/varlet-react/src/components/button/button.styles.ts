import { tv } from 'tailwind-variants'
import type { ButtonColor, ButtonSize, ButtonVariant } from '../../provider/varlet-provider'

export type ButtonShape = 'pill' | 'round' | 'fab'

const buttonTv = tv({
  base: [
    'relative inline-flex items-center justify-center overflow-hidden shrink-0',
    'font-medium leading-none whitespace-nowrap select-none cursor-pointer',
    'transition-[background-color,color,border-color,box-shadow,opacity] duration-200',
    'outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1',
  ],
  variants: {
    variant: {
      filled: '',
      tonal: '',
      outlined: 'border bg-transparent',
      text: 'bg-transparent shadow-none',
      elevated: '',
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
      fab: 'rounded-shape-lg w-14 h-14 p-0',
    },
    iconContainer: {
      true: 'aspect-square p-0',
      false: '',
    },
    block: {
      true: 'flex w-full',
      false: '',
    },
    loading: {
      true: 'cursor-wait',
      false: '',
    },
    disabled: {
      true: 'pointer-events-none cursor-not-allowed shadow-none',
      false: '',
    },
  },
  compoundVariants: [
    // filled (disabled=false)
    {
      variant: 'filled',
      color: 'default',
      disabled: false,
      class: 'bg-[var(--button-default-filled-color)] text-primary hover:brightness-95',
    },
    {
      variant: 'filled',
      color: 'primary',
      disabled: false,
      class: 'bg-primary text-on-primary hover:brightness-95',
    },
    {
      variant: 'filled',
      color: 'info',
      disabled: false,
      class: 'bg-info text-on-info hover:brightness-95',
    },
    {
      variant: 'filled',
      color: 'success',
      disabled: false,
      class: 'bg-success text-on-success hover:brightness-95',
    },
    {
      variant: 'filled',
      color: 'warning',
      disabled: false,
      class: 'bg-warning text-on-warning hover:brightness-95',
    },
    {
      variant: 'filled',
      color: 'danger',
      disabled: false,
      class: 'bg-danger text-on-danger hover:brightness-95',
    },

    // tonal (disabled=false)
    {
      variant: 'tonal',
      color: 'default',
      disabled: false,
      class: 'bg-[var(--button-default-filled-color)] text-on-surface-variant hover:brightness-95',
    },
    {
      variant: 'tonal',
      color: 'primary',
      disabled: false,
      class: 'bg-primary-container text-on-primary-container hover:brightness-95',
    },
    {
      variant: 'tonal',
      color: 'info',
      disabled: false,
      class: 'bg-info-container text-on-info-container hover:brightness-95',
    },
    {
      variant: 'tonal',
      color: 'success',
      disabled: false,
      class: 'bg-success-container text-on-success-container hover:brightness-95',
    },
    {
      variant: 'tonal',
      color: 'warning',
      disabled: false,
      class: 'bg-warning-container text-on-warning-container hover:brightness-95',
    },
    {
      variant: 'tonal',
      color: 'danger',
      disabled: false,
      class: 'bg-danger-container text-on-danger-container hover:brightness-95',
    },

    // outlined (disabled=false)
    {
      variant: 'outlined',
      color: 'default',
      disabled: false,
      class: 'border-outline text-on-surface-variant hover:bg-on-surface/8',
    },
    {
      variant: 'outlined',
      color: 'primary',
      disabled: false,
      class: 'border-primary text-primary hover:bg-primary/8',
    },
    {
      variant: 'outlined',
      color: 'info',
      disabled: false,
      class: 'border-info text-info hover:bg-info/8',
    },
    {
      variant: 'outlined',
      color: 'success',
      disabled: false,
      class: 'border-success text-success hover:bg-success/8',
    },
    {
      variant: 'outlined',
      color: 'warning',
      disabled: false,
      class: 'border-warning text-warning hover:bg-warning/8',
    },
    {
      variant: 'outlined',
      color: 'danger',
      disabled: false,
      class: 'border-danger text-danger hover:bg-danger/8',
    },

    // text (disabled=false)
    {
      variant: 'text',
      color: 'default',
      disabled: false,
      class: 'text-on-surface-variant hover:bg-on-surface/8',
    },
    {
      variant: 'text',
      color: 'primary',
      disabled: false,
      class: 'text-primary hover:bg-primary/8',
    },
    {
      variant: 'text',
      color: 'info',
      disabled: false,
      class: 'text-info hover:bg-info/8',
    },
    {
      variant: 'text',
      color: 'success',
      disabled: false,
      class: 'text-success hover:bg-success/8',
    },
    {
      variant: 'text',
      color: 'warning',
      disabled: false,
      class: 'text-warning hover:bg-warning/8',
    },
    {
      variant: 'text',
      color: 'danger',
      disabled: false,
      class: 'text-danger hover:bg-danger/8',
    },

    // elevated (disabled=false) — matches Vue Varlet MD3 colored elevated buttons
    {
      variant: 'elevated',
      color: 'default',
      disabled: false,
      class: 'bg-[var(--button-default-color)] text-primary hover:brightness-95',
    },
    {
      variant: 'elevated',
      color: 'primary',
      disabled: false,
      class: 'bg-primary text-on-primary hover:brightness-95',
    },
    {
      variant: 'elevated',
      color: 'info',
      disabled: false,
      class: 'bg-info text-on-info hover:brightness-95',
    },
    {
      variant: 'elevated',
      color: 'success',
      disabled: false,
      class: 'bg-success text-on-success hover:brightness-95',
    },
    {
      variant: 'elevated',
      color: 'warning',
      disabled: false,
      class: 'bg-warning text-on-warning hover:brightness-95',
    },
    {
      variant: 'elevated',
      color: 'danger',
      disabled: false,
      class: 'bg-danger text-on-danger hover:brightness-95',
    },

    // disabled states (loading alone preserves semantic color)
    {
      variant: 'filled',
      disabled: true,
      class: 'bg-disabled text-text-disabled',
    },
    {
      variant: 'tonal',
      disabled: true,
      class: 'bg-disabled text-text-disabled',
    },
    {
      variant: 'elevated',
      disabled: true,
      class: 'bg-disabled text-text-disabled',
    },
    {
      variant: 'outlined',
      disabled: true,
      class: 'border-disabled bg-transparent text-text-disabled',
    },
    {
      variant: 'text',
      disabled: true,
      class: 'bg-transparent text-text-disabled',
    },

    // round icon-button dimensions
    { shape: 'round', size: 'mini', class: 'w-5 h-5' },
    { shape: 'round', size: 'small', class: 'w-7 h-7' },
    { shape: 'round', size: 'normal', class: 'w-9 h-9' },
    { shape: 'round', size: 'large', class: 'w-11 h-11' },

    // iconContainer dimensions matching Vue Varlet MD3 icon-container
    { iconContainer: true, size: 'mini', class: 'w-5 h-5' },
    { iconContainer: true, size: 'small', class: 'w-7 h-7' },
    { iconContainer: true, size: 'normal', class: 'w-9 h-9' },
    { iconContainer: true, size: 'large', class: 'w-11 h-11' },

    // iconContainer semantic colors (filled/tonal)
    {
      iconContainer: true,
      variant: 'filled',
      color: 'default',
      disabled: false,
      class: 'bg-[var(--button-default-filled-color)] text-on-surface-variant hover:brightness-95',
    },
    {
      iconContainer: true,
      variant: 'filled',
      color: 'primary',
      disabled: false,
      class: 'bg-primary-container text-on-primary-container hover:brightness-95',
    },
    {
      iconContainer: true,
      variant: 'filled',
      color: 'info',
      disabled: false,
      class: 'bg-info-container text-on-info-container hover:brightness-95',
    },
    {
      iconContainer: true,
      variant: 'filled',
      color: 'success',
      disabled: false,
      class: 'bg-success-container text-on-success-container hover:brightness-95',
    },
    {
      iconContainer: true,
      variant: 'filled',
      color: 'warning',
      disabled: false,
      class: 'bg-warning-container text-on-warning-container hover:brightness-95',
    },
    {
      iconContainer: true,
      variant: 'filled',
      color: 'danger',
      disabled: false,
      class: 'bg-danger-container text-on-danger-container hover:brightness-95',
    },
  ],
  defaultVariants: {
    variant: 'filled',
    color: 'default',
    size: 'normal',
    shape: 'pill',
    iconContainer: false,
    block: false,
    loading: false,
    disabled: false,
  },
})

export interface ButtonStyleOptions {
  variant?: ButtonVariant
  color?: ButtonColor
  size?: ButtonSize
  shape?: ButtonShape
  iconContainer?: boolean
  block?: boolean
  loading?: boolean
  disabled?: boolean
}

export function getButtonClasses(options: ButtonStyleOptions = {}): string {
  return buttonTv(options)
}
