import { tv } from 'tailwind-variants'
import type { ButtonColor, ButtonSize, ButtonVariant } from '../../provider/varlet-provider'

export type ButtonGroupMode = 'text' | 'normal' | 'icon-container'
export type ButtonGroupDirection = 'row' | 'column'

const buttonGroupTv = tv({
  base: 'var-button-group inline-flex max-w-full align-middle rounded-full',
  variants: {
    direction: {
      row: [
        'flex-row',
        '[&>*:first-child:not(:last-child)]:rounded-r-none',
        '[&>*:last-child:not(:first-child)]:rounded-l-none',
        '[&>*:not(:first-child):not(:last-child)]:rounded-none',
      ],
      column: [
        'flex-col',
        '[&>*:first-child:not(:last-child)]:rounded-b-none',
        '[&>*:last-child:not(:first-child)]:rounded-t-none',
        '[&>*:not(:first-child):not(:last-child)]:rounded-none',
      ],
    },
    mode: {
      normal: '[&>*]:shadow-none',
      text: '[&>*]:bg-transparent [&>*]:shadow-none [&>*]:border-0',
      'icon-container': 'gap-0.5 rounded-full [&>*]:shadow-none',
    },
    block: {
      true: 'flex w-full [&>*]:flex-1',
      false: '',
    },
    size: {
      mini: '[&>*]:h-5 [&>*]:px-2 [&>*]:text-xs [&>*]:gap-1',
      small: '[&>*]:h-7 [&>*]:px-3 [&>*]:text-sm [&>*]:gap-1.5',
      normal: '[&>*]:h-9 [&>*]:px-4 [&>*]:text-md [&>*]:gap-2',
      large: '[&>*]:h-11 [&>*]:px-[22px] [&>*]:text-lg [&>*]:gap-2',
    },
    variant: {
      filled: '',
      tonal: '',
      outlined: '',
      text: '[&>*]:bg-transparent [&>*]:shadow-none',
      elevated: '[&>*]:bg-surface-container-low',
    },
    color: {
      default: '',
      primary: '',
      info: '',
      success: '',
      warning: '',
      danger: '',
    },
  },
  compoundVariants: [
    // Dividers for text mode
    {
      mode: 'text',
      direction: 'row',
      class: '[&>*:not(:last-child)]:border-r [&>*:not(:last-child)]:border-current/25',
    },
    {
      mode: 'text',
      direction: 'column',
      class: '[&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-current/25',
    },
    // Collapse inner borders for outlined variant
    {
      variant: 'outlined',
      direction: 'row',
      class: '[&>*:not(:first-child)]:-ml-px',
    },
    {
      variant: 'outlined',
      direction: 'column',
      class: '[&>*:not(:first-child)]:-mt-px',
    },
    // Connected MD3 icon container styling
    {
      mode: 'icon-container',
      direction: 'row',
      class: [
        '[&>*:first-child:not(:last-child)]:rounded-r-[6px]',
        '[&>*:last-child:not(:first-child)]:rounded-l-[6px]',
        '[&>*:not(:first-child):not(:last-child)]:rounded-[6px]',
      ],
    },
    {
      mode: 'icon-container',
      direction: 'column',
      class: [
        '[&>*:first-child:not(:last-child)]:rounded-b-[6px]',
        '[&>*:last-child:not(:first-child)]:rounded-t-[6px]',
        '[&>*:not(:first-child):not(:last-child)]:rounded-[6px]',
      ],
    },
    // filled colors
    {
      variant: 'filled',
      color: 'default',
      class: '[&>*]:bg-surface-container-high [&>*]:text-on-surface',
    },
    { variant: 'filled', color: 'primary', class: '[&>*]:bg-primary [&>*]:text-on-primary' },
    { variant: 'filled', color: 'info', class: '[&>*]:bg-info [&>*]:text-on-info' },
    { variant: 'filled', color: 'success', class: '[&>*]:bg-success [&>*]:text-on-success' },
    { variant: 'filled', color: 'warning', class: '[&>*]:bg-warning [&>*]:text-on-warning' },
    { variant: 'filled', color: 'danger', class: '[&>*]:bg-danger [&>*]:text-on-danger' },
    // tonal colors
    {
      variant: 'tonal',
      color: 'default',
      class: '[&>*]:bg-surface-container-high [&>*]:text-on-surface-variant',
    },
    {
      variant: 'tonal',
      color: 'primary',
      class: '[&>*]:bg-primary-container [&>*]:text-on-primary-container',
    },
    {
      variant: 'tonal',
      color: 'info',
      class: '[&>*]:bg-info-container [&>*]:text-on-info-container',
    },
    {
      variant: 'tonal',
      color: 'success',
      class: '[&>*]:bg-success-container [&>*]:text-on-success-container',
    },
    {
      variant: 'tonal',
      color: 'warning',
      class: '[&>*]:bg-warning-container [&>*]:text-on-warning-container',
    },
    {
      variant: 'tonal',
      color: 'danger',
      class: '[&>*]:bg-danger-container [&>*]:text-on-danger-container',
    },
    // outlined colors
    {
      variant: 'outlined',
      color: 'default',
      class: '[&>*]:border [&>*]:bg-transparent [&>*]:border-outline [&>*]:text-on-surface-variant',
    },
    {
      variant: 'outlined',
      color: 'primary',
      class: '[&>*]:border [&>*]:bg-transparent [&>*]:border-primary [&>*]:text-primary',
    },
    {
      variant: 'outlined',
      color: 'info',
      class: '[&>*]:border [&>*]:bg-transparent [&>*]:border-info [&>*]:text-info',
    },
    {
      variant: 'outlined',
      color: 'success',
      class: '[&>*]:border [&>*]:bg-transparent [&>*]:border-success [&>*]:text-success',
    },
    {
      variant: 'outlined',
      color: 'warning',
      class: '[&>*]:border [&>*]:bg-transparent [&>*]:border-warning [&>*]:text-warning',
    },
    {
      variant: 'outlined',
      color: 'danger',
      class: '[&>*]:border [&>*]:bg-transparent [&>*]:border-danger [&>*]:text-danger',
    },
    // text colors (for variant="text" or mode="text")
    { variant: 'text', color: 'default', class: '[&>*]:text-on-surface-variant' },
    { variant: 'text', color: 'primary', class: '[&>*]:text-primary' },
    { variant: 'text', color: 'info', class: '[&>*]:text-info' },
    { variant: 'text', color: 'success', class: '[&>*]:text-success' },
    { variant: 'text', color: 'warning', class: '[&>*]:text-warning' },
    { variant: 'text', color: 'danger', class: '[&>*]:text-danger' },
    { mode: 'text', color: 'default', class: '[&>*]:text-on-surface-variant' },
    { mode: 'text', color: 'primary', class: '[&>*]:text-primary' },
    { mode: 'text', color: 'info', class: '[&>*]:text-info' },
    { mode: 'text', color: 'success', class: '[&>*]:text-success' },
    { mode: 'text', color: 'warning', class: '[&>*]:text-warning' },
    { mode: 'text', color: 'danger', class: '[&>*]:text-danger' },
    // elevated colors
    { variant: 'elevated', color: 'default', class: '[&>*]:text-primary' },
    { variant: 'elevated', color: 'primary', class: '[&>*]:text-primary' },
    { variant: 'elevated', color: 'info', class: '[&>*]:text-info' },
    { variant: 'elevated', color: 'success', class: '[&>*]:text-success' },
    { variant: 'elevated', color: 'warning', class: '[&>*]:text-warning' },
    { variant: 'elevated', color: 'danger', class: '[&>*]:text-danger' },
  ],
  defaultVariants: {
    direction: 'row',
    mode: 'normal',
    block: false,
  },
})

export interface ButtonGroupStyleOptions {
  direction?: ButtonGroupDirection
  mode?: ButtonGroupMode
  block?: boolean
  size?: ButtonSize
  variant?: ButtonVariant
  color?: ButtonColor
}

export function getButtonGroupClasses(options: ButtonGroupStyleOptions = {}): string {
  return buttonGroupTv(options)
}
