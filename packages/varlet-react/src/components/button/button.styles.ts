import { tv } from '../../utils/tv'
import type { ButtonColor, ButtonSize, ButtonVariant } from '../../provider/varlet-context'

export type ButtonShape = 'pill' | 'round' | 'fab'

const buttonTv = tv({
  base: [
    'relative inline-flex items-center justify-center',
    'cursor-pointer select-none whitespace-nowrap',
    'rounded-full', // vue: --button-border-radius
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
      mini: 'h-5 px-2 text-2xs leading-[inherit]', // vue: --button-mini-height --button-mini-padding --button-mini-font-size
      small: 'h-7 px-3 text-xs leading-[inherit]', // vue: --button-small-height --button-small-padding --button-small-font-size
      normal: 'h-9 px-4 text-sm leading-[inherit]', // vue: --button-normal-height --button-normal-padding --button-normal-font-size
      large: 'h-11 px-5.5 text-base leading-[inherit]', // vue: --button-large-height --button-large-padding --button-large-font-size
    },
    shape: {
      pill: '',
      round: 'rounded-full h-auto p-1.5', // vue: --button-round-padding
      fab: 'rounded-shape-lg size-14 p-0', // vue: --button-fab-border-radius --button-fab-size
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
      class: 'bg-surface-neutral-high text-primary', // vue: --button-default-filled-color --button-default-text-color
    },
    {
      variant: 'filled',
      color: 'primary',
      iconContainer: false,
      disabled: false,
      class: 'bg-primary text-on-primary', // vue: --button-primary-color --button-primary-text-color
    },
    {
      variant: 'filled',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'bg-info text-on-info', // vue: --button-info-color --button-info-text-color
    },
    {
      variant: 'filled',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'bg-success text-on-success', // vue: --button-success-color --button-success-text-color
    },
    {
      variant: 'filled',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'bg-warning text-on-warning', // vue: --button-warning-color --button-warning-text-color
    },
    {
      variant: 'filled',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'bg-danger text-on-danger', // vue: --button-danger-color --button-danger-text-color
    },

    // tonal (disabled=false)
    {
      variant: 'tonal',
      color: 'default',
      iconContainer: false,
      disabled: false,
      class: 'bg-surface-neutral-highest text-on-surface-neutral', // vue: --button-default-icon-container-color --button-default-icon-color
    },
    {
      variant: 'tonal',
      color: 'primary',
      iconContainer: false,
      disabled: false,
      class: 'bg-primary-container text-on-primary-container', // vue: --button-primary-icon-container-color --button-primary-icon-color
    },
    {
      variant: 'tonal',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'bg-info-container text-on-info-container', // vue: --button-info-icon-container-color --button-info-icon-color
    },
    {
      variant: 'tonal',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'bg-success-container text-on-success-container', // vue: --button-success-icon-container-color --button-success-icon-color
    },
    {
      variant: 'tonal',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'bg-warning-container text-on-warning-container', // vue: --button-warning-icon-container-color --button-warning-icon-color
    },
    {
      variant: 'tonal',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'bg-danger-container text-on-danger-container', // vue: --button-danger-icon-container-color --button-danger-icon-color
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
      class: 'border-current text-primary', // vue: --button-primary-color@color
    },
    {
      variant: 'outlined',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-info', // vue: --button-info-color@color
    },
    {
      variant: 'outlined',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-success', // vue: --button-success-color@color
    },
    {
      variant: 'outlined',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-warning', // vue: --button-warning-color@color
    },
    {
      variant: 'outlined',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-danger', // vue: --button-danger-color@color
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
      class: 'text-primary', // vue: --button-primary-color@color
    },
    {
      variant: 'text',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'text-info', // vue: --button-info-color@color
    },
    {
      variant: 'text',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'text-success', // vue: --button-success-color@color
    },
    {
      variant: 'text',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'text-warning', // vue: --button-warning-color@color
    },
    {
      variant: 'text',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'text-danger', // vue: --button-danger-color@color
    },

    // elevated (disabled=false)
    {
      variant: 'elevated',
      color: 'default',
      iconContainer: false,
      disabled: false,
      class: 'bg-surface-neutral text-primary', // vue: --button-default-color --button-default-text-color
    },
    {
      variant: 'elevated',
      color: 'primary',
      iconContainer: false,
      disabled: false,
      class: 'bg-primary text-on-primary', // vue: --button-primary-color --button-primary-text-color
    },
    {
      variant: 'elevated',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'bg-info text-on-info', // vue: --button-info-color --button-info-text-color
    },
    {
      variant: 'elevated',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'bg-success text-on-success', // vue: --button-success-color --button-success-text-color
    },
    {
      variant: 'elevated',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'bg-warning text-on-warning', // vue: --button-warning-color --button-warning-text-color
    },
    {
      variant: 'elevated',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'bg-danger text-on-danger', // vue: --button-danger-color --button-danger-text-color
    },

    // disabled states (loading alone preserves semantic color)
    {
      variant: 'filled',
      disabled: true,
      class: 'bg-disabled text-text-disabled', // vue: --button-disabled-color --button-disabled-text-color
    },
    {
      variant: 'tonal',
      disabled: true,
      class: 'bg-disabled text-text-disabled', // vue: --button-disabled-color --button-disabled-text-color
    },
    {
      variant: 'elevated',
      disabled: true,
      class: 'bg-disabled text-text-disabled', // vue: --button-disabled-color --button-disabled-text-color
    },
    {
      variant: 'outlined',
      disabled: true,
      class: 'border-current bg-transparent text-text-disabled', // vue: --button-disabled-text-color
    },
    {
      variant: 'text',
      disabled: true,
      class: 'bg-transparent text-text-disabled', // vue: --button-disabled-text-color
    },

    // icon-container semantic colors (all variants, disabled=false)
    {
      iconContainer: true,
      color: 'default',
      disabled: false,
      class: 'bg-surface-neutral-highest text-on-surface-neutral', // vue: --button-default-icon-container-color --button-default-icon-color
    },
    {
      iconContainer: true,
      color: 'primary',
      disabled: false,
      class: 'bg-primary-container text-on-primary-container', // vue: --button-primary-icon-container-color --button-primary-icon-color
    },
    {
      iconContainer: true,
      color: 'info',
      disabled: false,
      class: 'bg-info-container text-on-info-container', // vue: --button-info-icon-container-color --button-info-icon-color
    },
    {
      iconContainer: true,
      color: 'success',
      disabled: false,
      class: 'bg-success-container text-on-success-container', // vue: --button-success-icon-container-color --button-success-icon-color
    },
    {
      iconContainer: true,
      color: 'warning',
      disabled: false,
      class: 'bg-warning-container text-on-warning-container', // vue: --button-warning-icon-container-color --button-warning-icon-color
    },
    {
      iconContainer: true,
      color: 'danger',
      disabled: false,
      class: 'bg-danger-container text-on-danger-container', // vue: --button-danger-icon-container-color --button-danger-icon-color
    },

    // icon-container dimensions matching Vue Varlet size heights
    { iconContainer: true, shape: 'pill', size: 'mini', class: 'w-5' }, // vue: --button-mini-height@width
    { iconContainer: true, shape: 'pill', size: 'small', class: 'w-7' }, // vue: --button-small-height@width
    { iconContainer: true, shape: 'pill', size: 'normal', class: 'w-9' }, // vue: --button-normal-height@width
    { iconContainer: true, shape: 'pill', size: 'large', class: 'w-11' }, // vue: --button-large-height@width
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
