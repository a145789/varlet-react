import { tv } from '../../utils/tv'

export type CounterColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type CounterSize = 'small' | 'normal' | 'large'

const counterTv = tv({
  slots: {
    root: [
      'inline-flex w-fit flex-col items-start select-none',
      'data-[disabled]:cursor-not-allowed',
    ],
    group: [
      'inline-flex items-center rounded-full px-1 text-counter-font', // vue: --counter-padding --counter-font-color@color
      'transition-[background-color,color,opacity] duration-250',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]', // vue: --counter-disabled-opacity
    ],
    button: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full',
      'bg-transparent p-0 text-counter-font [-webkit-tap-highlight-color:transparent]', // vue: --counter-button-text-color
      'transition-[background-color,opacity] duration-250',
      'hover:bg-current/12 active:bg-current/18',
      'outline-none',
      'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent disabled:active:bg-transparent',
    ],
    input: [
      'border-0 bg-transparent p-0 text-center font-normal text-counter-font tabular-nums', // vue: --counter-font-color@color
      'outline-none',
      'read-only:cursor-default',
      'disabled:cursor-not-allowed',
    ],
    icon: 'size-full shrink-0', // vue: --counter-button-icon-size
    errorMessage: 'mt-1 text-xs leading-4 text-danger',
  },
  variants: {
    color: {
      primary: {
        group: 'bg-primary', // vue: --counter-background@background-color
      },
      info: {
        group: 'bg-info',
      },
      success: {
        group: 'bg-success',
      },
      warning: {
        group: 'bg-warning',
      },
      danger: {
        group: 'bg-danger',
      },
    },
    size: {
      small: {
        group: 'px-0.75',
        button: 'size-6',
        input: 'mx-0.5 w-6 text-xs leading-[inherit]',
        icon: 'size-4',
      },
      normal: {
        group: 'px-1',
        button: 'size-7', // vue: --counter-button-size
        input: 'mx-1 w-7 text-sm leading-[inherit]', // vue: --counter-input-width --counter-input-margin --counter-input-font-size
        icon: 'size-4.5',
      },
      large: {
        group: 'px-1.5',
        button: 'size-9',
        input: 'mx-1.5 w-10 text-lg leading-[inherit]',
        icon: 'size-6',
      },
    },
    error: {
      true: {
        group: 'bg-danger', // vue: --counter-error-color
      },
      false: {},
    },
  },
  defaultVariants: {
    color: 'primary',
    size: 'normal',
    error: false,
  },
})

export interface CounterStyleOptions {
  color?: CounterColor
  size?: CounterSize
  error?: boolean
}

export interface CounterSlots {
  root: string
  group: string
  button: string
  input: string
  icon: string
  errorMessage: string
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Counter.
 */
export function getCounterStyles(options: CounterStyleOptions = {}): CounterSlots {
  const slots = counterTv(options)
  return {
    root: slots.root(),
    group: slots.group(),
    button: slots.button(),
    input: slots.input(),
    icon: slots.icon(),
    errorMessage: slots.errorMessage(),
  }
}
