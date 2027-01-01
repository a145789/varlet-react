import { tv } from '../../utils/tv'

export type AlertVariant = 'filled' | 'tonal' | 'outlined'
export type AlertColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'

const alertTv = tv({
  slots: {
    root: [
      'relative flex w-full items-start rounded-shape-xs px-4 py-4 text-sm leading-normal', // vue: --alert-padding --alert-border-radius
      'will-change-[opacity,scale,transform]',
      'transition-[background-color,color,border-color,box-shadow,opacity,scale,transform] duration-200 ease-standard',
      'data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.97] data-[ending-style]:pointer-events-none',
    ],
    icon: 'mt-px mr-3 inline-flex size-5.5 shrink-0 items-start justify-center', // vue: --alert-icon-size --alert-icon-margin
    content: 'min-w-0 flex-1 break-words',
    title: 'text-base font-medium leading-normal', // vue: --alert-title-font-size --alert-title-font-weight --alert-title-line-height
    message: 'text-sm leading-normal', // vue: --alert-message-font-size --alert-message-line-height
    action: 'ml-3 flex shrink-0 items-center gap-2 self-center',
    closeButton: [
      'inline-flex size-5.5 shrink-0 cursor-pointer items-start justify-center bg-transparent', // vue: --alert-close-icon-size
      'mt-px ml-3', // vue: --alert-close-icon-margin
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
  },
  compoundVariants: [
    // filled
    { variant: 'filled', color: 'default', class: { root: 'bg-inverse-surface text-surface' } },
    { variant: 'filled', color: 'primary', class: { root: 'bg-primary text-on-primary' } },
    {
      variant: 'filled',
      color: 'info',
      class: {
        root: 'bg-info text-on-info', // vue: --alert-info-background@background-color --alert-standard-info-text-color
      },
    },
    {
      variant: 'filled',
      color: 'success',
      class: {
        root: 'bg-success text-on-success', // vue: --alert-success-background@background-color --alert-standard-success-text-color
      },
    },
    {
      variant: 'filled',
      color: 'warning',
      class: {
        root: 'bg-warning text-on-warning', // vue: --alert-warning-background@background-color --alert-standard-warning-text-color
      },
    },
    {
      variant: 'filled',
      color: 'danger',
      class: {
        root: 'bg-danger text-on-danger', // vue: --alert-danger-background@background-color --alert-standard-danger-text-color
      },
    },

    // tonal
    {
      variant: 'tonal',
      color: 'default',
      class: { root: 'bg-surface-container-high text-on-surface' },
    },
    {
      variant: 'tonal',
      color: 'primary',
      class: { root: 'bg-primary-container text-on-primary-container' },
    },
    {
      variant: 'tonal',
      color: 'info',
      class: {
        root: 'bg-info/12 text-info', // vue: --alert-tonal-info-background@background-color --alert-tonal-info-text-color
      },
    },
    {
      variant: 'tonal',
      color: 'success',
      class: {
        root: 'bg-success/12 text-success', // vue: --alert-tonal-success-background@background-color --alert-tonal-success-text-color
      },
    },
    {
      variant: 'tonal',
      color: 'warning',
      class: {
        root: 'bg-warning/12 text-warning', // vue: --alert-tonal-warning-background@background-color --alert-tonal-warning-text-color
      },
    },
    {
      variant: 'tonal',
      color: 'danger',
      class: {
        root: 'bg-danger/12 text-danger', // vue: --alert-tonal-danger-background@background-color --alert-tonal-danger-text-color
      },
    },

    // outlined
    { variant: 'outlined', color: 'default', class: { root: 'border-outline text-on-surface' } },
    { variant: 'outlined', color: 'primary', class: { root: 'border-primary text-primary' } },
    {
      variant: 'outlined',
      color: 'info',
      class: {
        root: 'border-info text-info', // vue: --alert-info-background@border-color --alert-info-background@color
      },
    },
    {
      variant: 'outlined',
      color: 'success',
      class: {
        root: 'border-success text-success', // vue: --alert-success-background@border-color --alert-success-background@color
      },
    },
    {
      variant: 'outlined',
      color: 'warning',
      class: {
        root: 'border-warning text-warning', // vue: --alert-warning-background@border-color --alert-warning-background@color
      },
    },
    {
      variant: 'outlined',
      color: 'danger',
      class: {
        root: 'border-danger text-danger', // vue: --alert-danger-background@border-color --alert-danger-background@color
      },
    },
  ],
  defaultVariants: {
    variant: 'tonal',
    color: 'info',
  },
})

export interface AlertSlots {
  root: string
  icon: string
  content: string
  title: string
  message: string
  action: string
  closeButton: string
}

export interface AlertStyleOptions {
  variant?: AlertVariant
  color?: AlertColor
}

export function getAlertStyles(options: AlertStyleOptions = {}): AlertSlots {
  const slots = alertTv(options)
  return {
    root: slots.root(),
    icon: slots.icon(),
    content: slots.content(),
    title: slots.title(),
    message: slots.message(),
    action: slots.action(),
    closeButton: slots.closeButton(),
  }
}
