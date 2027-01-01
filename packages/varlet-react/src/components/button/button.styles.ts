import { tv } from '../../utils/tv'
import type { ButtonColor, ButtonSize, ButtonVariant } from '../../provider/varlet-context'

export type ButtonShape = 'pill' | 'round' | 'fab'

const buttonTv = tv({
  base: [
    'relative inline-flex items-center justify-center',
    'cursor-pointer select-none whitespace-nowrap',
    'rounded-(--button-border-radius)',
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
      mini: 'h-(--button-mini-height) p-(--button-mini-padding) text-(length:--button-mini-font-size)',
      small:
        'h-(--button-small-height) p-(--button-small-padding) text-(length:--button-small-font-size)',
      normal:
        'h-(--button-normal-height) p-(--button-normal-padding) text-(length:--button-normal-font-size)',
      large:
        'h-(--button-large-height) p-(--button-large-padding) text-(length:--button-large-font-size)',
    },
    shape: {
      pill: '',
      round: 'rounded-full h-auto p-(--button-round-padding)',
      fab: 'rounded-(--button-fab-border-radius) size-(--button-fab-size) p-0',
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
      class: 'bg-(--button-default-filled-color) text-(--button-default-text-color)',
    },
    {
      variant: 'filled',
      color: 'primary',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-primary-color) text-(--button-primary-text-color)',
    },
    {
      variant: 'filled',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-info-color) text-(--button-info-text-color)',
    },
    {
      variant: 'filled',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-success-color) text-(--button-success-text-color)',
    },
    {
      variant: 'filled',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-warning-color) text-(--button-warning-text-color)',
    },
    {
      variant: 'filled',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-danger-color) text-(--button-danger-text-color)',
    },

    // tonal (disabled=false)
    {
      variant: 'tonal',
      color: 'default',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-default-icon-container-color) text-(--button-default-icon-color)',
    },
    {
      variant: 'tonal',
      color: 'primary',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-primary-icon-container-color) text-(--button-primary-icon-color)',
    },
    {
      variant: 'tonal',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-info-icon-container-color) text-(--button-info-icon-color)',
    },
    {
      variant: 'tonal',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-success-icon-container-color) text-(--button-success-icon-color)',
    },
    {
      variant: 'tonal',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-warning-icon-container-color) text-(--button-warning-icon-color)',
    },
    {
      variant: 'tonal',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-danger-icon-container-color) text-(--button-danger-icon-color)',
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
      class: 'border-current text-(--button-primary-color)',
    },
    {
      variant: 'outlined',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-(--button-info-color)',
    },
    {
      variant: 'outlined',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-(--button-success-color)',
    },
    {
      variant: 'outlined',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-(--button-warning-color)',
    },
    {
      variant: 'outlined',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'border-current text-(--button-danger-color)',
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
      class: 'text-(--button-primary-color)',
    },
    {
      variant: 'text',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'text-(--button-info-color)',
    },
    {
      variant: 'text',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'text-(--button-success-color)',
    },
    {
      variant: 'text',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'text-(--button-warning-color)',
    },
    {
      variant: 'text',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'text-(--button-danger-color)',
    },

    // elevated (disabled=false)
    {
      variant: 'elevated',
      color: 'default',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-default-color) text-(--button-default-text-color)',
    },
    {
      variant: 'elevated',
      color: 'primary',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-primary-color) text-(--button-primary-text-color)',
    },
    {
      variant: 'elevated',
      color: 'info',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-info-color) text-(--button-info-text-color)',
    },
    {
      variant: 'elevated',
      color: 'success',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-success-color) text-(--button-success-text-color)',
    },
    {
      variant: 'elevated',
      color: 'warning',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-warning-color) text-(--button-warning-text-color)',
    },
    {
      variant: 'elevated',
      color: 'danger',
      iconContainer: false,
      disabled: false,
      class: 'bg-(--button-danger-color) text-(--button-danger-text-color)',
    },

    // disabled states (loading alone preserves semantic color)
    {
      variant: 'filled',
      disabled: true,
      class: 'bg-(--button-disabled-color) text-(--button-disabled-text-color)',
    },
    {
      variant: 'tonal',
      disabled: true,
      class: 'bg-(--button-disabled-color) text-(--button-disabled-text-color)',
    },
    {
      variant: 'elevated',
      disabled: true,
      class: 'bg-(--button-disabled-color) text-(--button-disabled-text-color)',
    },
    {
      variant: 'outlined',
      disabled: true,
      class: 'border-current bg-transparent text-(--button-disabled-text-color)',
    },
    {
      variant: 'text',
      disabled: true,
      class: 'bg-transparent text-(--button-disabled-text-color)',
    },

    // icon-container semantic colors (all variants, disabled=false)
    {
      iconContainer: true,
      color: 'default',
      disabled: false,
      class: 'bg-(--button-default-icon-container-color) text-(--button-default-icon-color)',
    },
    {
      iconContainer: true,
      color: 'primary',
      disabled: false,
      class: 'bg-(--button-primary-icon-container-color) text-(--button-primary-icon-color)',
    },
    {
      iconContainer: true,
      color: 'info',
      disabled: false,
      class: 'bg-(--button-info-icon-container-color) text-(--button-info-icon-color)',
    },
    {
      iconContainer: true,
      color: 'success',
      disabled: false,
      class: 'bg-(--button-success-icon-container-color) text-(--button-success-icon-color)',
    },
    {
      iconContainer: true,
      color: 'warning',
      disabled: false,
      class: 'bg-(--button-warning-icon-container-color) text-(--button-warning-icon-color)',
    },
    {
      iconContainer: true,
      color: 'danger',
      disabled: false,
      class: 'bg-(--button-danger-icon-container-color) text-(--button-danger-icon-color)',
    },

    // icon-container dimensions matching Vue Varlet size heights
    { iconContainer: true, shape: 'pill', size: 'mini', class: 'w-(--button-mini-height)' },
    { iconContainer: true, shape: 'pill', size: 'small', class: 'w-(--button-small-height)' },
    { iconContainer: true, shape: 'pill', size: 'normal', class: 'w-(--button-normal-height)' },
    { iconContainer: true, shape: 'pill', size: 'large', class: 'w-(--button-large-height)' },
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
