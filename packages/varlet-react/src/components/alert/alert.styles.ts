import { tv } from 'tailwind-variants'

export type AlertVariant = 'filled' | 'tonal' | 'outlined'
export type AlertColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'

const alertTv = tv({
  slots: {
    root: [
      'relative flex w-full items-start gap-3 rounded-[4px] px-4 py-4 text-md leading-normal',
      'will-change-[opacity,scale,transform]',
      'transition-[background-color,color,border-color,box-shadow,opacity,scale,transform] duration-200 ease-[var(--cubic-bezier)]',
      'data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.97] data-[ending-style]:pointer-events-none',
    ],
    icon: 'mt-px flex h-[22px] w-[22px] shrink-0 items-center justify-center',
    content: 'min-w-0 flex-1 break-words',
    title: 'text-base font-medium leading-6',
    message: 'text-md leading-normal',
    action: 'flex shrink-0 items-center gap-2 self-center',
    closeButton: [
      'mt-px inline-flex h-[22px] w-[22px] shrink-0 cursor-pointer items-center justify-center rounded-full',
      'bg-transparent text-current opacity-75 transition-opacity duration-150',
      'hover:bg-current/10 hover:opacity-100',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current/40',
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
    { variant: 'filled', color: 'info', class: { root: 'bg-info text-on-info' } },
    { variant: 'filled', color: 'success', class: { root: 'bg-success text-on-success' } },
    { variant: 'filled', color: 'warning', class: { root: 'bg-warning text-on-warning' } },
    { variant: 'filled', color: 'danger', class: { root: 'bg-danger text-on-danger' } },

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
    { variant: 'outlined', color: 'default', class: { root: 'border-outline text-on-surface' } },
    { variant: 'outlined', color: 'primary', class: { root: 'border-primary text-primary' } },
    { variant: 'outlined', color: 'info', class: { root: 'border-info text-info' } },
    { variant: 'outlined', color: 'success', class: { root: 'border-success text-success' } },
    { variant: 'outlined', color: 'warning', class: { root: 'border-warning text-warning' } },
    { variant: 'outlined', color: 'danger', class: { root: 'border-danger text-danger' } },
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
