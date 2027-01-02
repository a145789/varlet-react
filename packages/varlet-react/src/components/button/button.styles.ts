import { tv } from '../../utils/tv'
import type { ButtonColor, ButtonSize, ButtonVariant } from '../../provider/varlet-context'

export type ButtonShape = 'pill' | 'round' | 'fab'

const buttonTv = tv({
  base: [
    'relative inline-flex items-center justify-center',
    'cursor-pointer select-none whitespace-nowrap',
    'rounded-full',
    'transition-[box-shadow,background-color,border-radius] duration-250',
    'will-change-[box-shadow] outline-none [-webkit-tap-highlight-color:transparent]',
    'var-state-layer',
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
      mini: 'h-5 px-2 text-2xs leading-[inherit]',
      small: 'h-7 px-3 text-xs leading-[inherit]',
      normal: 'h-9 px-4 text-sm leading-[inherit]',
      large: 'h-11 px-5.5 text-base leading-[inherit]',
    },
    shape: {
      pill: '',
      round: 'rounded-full h-auto p-1.5',
      fab: 'rounded-shape-lg size-14 p-0',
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
      true: 'cursor-not-allowed shadow-none',
      false: '',
    },
  },
  compoundVariants: [
    // filled (disabled=false)
    {
      variant: 'filled',
      color: 'default',
      iconContainer: false,
      disabled: false,
      class: 'bg-surface-container-high text-primary',
    },
    {
      variant: 'filled',
      color: 'primary',
      iconContainer: false,
      disabled: false,
      class: 'bg-primary text-on-primary',
    },
    {
      variant: 'filled',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'bg-info text-on-info',
    },
    {
      variant: 'filled',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'bg-success text-on-success',
    },
    {
      variant: 'filled',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'bg-warning text-on-warning',
    },
    {
      variant: 'filled',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'bg-danger text-on-danger',
    },

    // tonal (disabled=false)
    {
      variant: 'tonal',
      color: 'default',
      iconContainer: false,
      disabled: false,
      class: 'bg-surface-container-highest text-on-surface-ink',
    },
    {
      variant: 'tonal',
      color: 'primary',
      iconContainer: false,
      disabled: false,
      class: 'bg-primary-container text-on-primary-container',
    },
    {
      variant: 'tonal',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'bg-info-container text-on-info-container',
    },
    {
      variant: 'tonal',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'bg-success-container text-on-success-container',
    },
    {
      variant: 'tonal',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'bg-warning-container text-on-warning-container',
    },
    {
      variant: 'tonal',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'bg-danger-container text-on-danger-container',
    },

    // outlined (disabled=false)
    {
      variant: 'outlined',
      color: 'default',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-inherit',
    },
    {
      variant: 'outlined',
      color: 'primary',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-primary',
    },
    {
      variant: 'outlined',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-info',
    },
    {
      variant: 'outlined',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-success',
    },
    {
      variant: 'outlined',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-warning',
    },
    {
      variant: 'outlined',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-danger',
    },

    // text (disabled=false)
    {
      variant: 'text',
      color: 'default',
      iconContainer: false,
      disabled: false,
      class: 'text-inherit',
    },
    {
      variant: 'text',
      color: 'primary',
      iconContainer: false,
      disabled: false,
      class: 'text-primary',
    },
    {
      variant: 'text',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'text-info',
    },
    {
      variant: 'text',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'text-success',
    },
    {
      variant: 'text',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'text-warning',
    },
    {
      variant: 'text',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'text-danger',
    },

    // elevated (disabled=false)
    {
      variant: 'elevated',
      color: 'default',
      iconContainer: false,
      disabled: false,
      class: 'bg-surface-container-low text-primary',
    },
    {
      variant: 'elevated',
      color: 'primary',
      iconContainer: false,
      disabled: false,
      class: 'bg-primary text-on-primary',
    },
    {
      variant: 'elevated',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'bg-info text-on-info',
    },
    {
      variant: 'elevated',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'bg-success text-on-success',
    },
    {
      variant: 'elevated',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'bg-warning text-on-warning',
    },
    {
      variant: 'elevated',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'bg-danger text-on-danger',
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
      class: 'border-current bg-transparent text-text-disabled',
    },
    {
      variant: 'text',
      disabled: true,
      class: 'bg-transparent text-text-disabled',
    },

    // icon-container semantic colors (all variants, disabled=false)
    {
      iconContainer: true,
      color: 'default',
      disabled: false,
      class: 'bg-surface-container-highest text-on-surface-ink',
    },
    {
      iconContainer: true,
      color: 'primary',
      disabled: false,
      class: 'bg-primary-container text-on-primary-container',
    },
    {
      iconContainer: true,
      color: 'info',
      disabled: false,
      class: 'bg-info-container text-on-info-container',
    },
    {
      iconContainer: true,
      color: 'success',
      disabled: false,
      class: 'bg-success-container text-on-success-container',
    },
    {
      iconContainer: true,
      color: 'warning',
      disabled: false,
      class: 'bg-warning-container text-on-warning-container',
    },
    {
      iconContainer: true,
      color: 'danger',
      disabled: false,
      class: 'bg-danger-container text-on-danger-container',
    },

    // Icon-container dimensions matching button size heights
    { iconContainer: true, shape: 'pill', size: 'mini', class: 'w-5' },
    { iconContainer: true, shape: 'pill', size: 'small', class: 'w-7' },
    { iconContainer: true, shape: 'pill', size: 'normal', class: 'w-9' },
    { iconContainer: true, shape: 'pill', size: 'large', class: 'w-11' },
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
