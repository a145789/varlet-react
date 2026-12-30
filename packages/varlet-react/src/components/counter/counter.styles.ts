import { tv } from 'tailwind-variants'

export type CounterColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type CounterSize = 'small' | 'normal' | 'large'

const counterTv = tv({
  slots: {
    root: [
      'inline-flex w-fit flex-col items-start select-none',
      'data-[disabled]:cursor-not-allowed',
    ],
    group: [
      'inline-flex items-center rounded-full text-[var(--counter-font-color)]',
      'transition-[background-color,color,opacity] duration-200',
      'data-[disabled]:opacity-[var(--opacity-disabled)] data-[disabled]:cursor-not-allowed',
    ],
    button: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full',
      'bg-transparent p-0 text-[var(--counter-button-text-color)] [-webkit-tap-highlight-color:transparent]',
      'transition-[background-color,opacity] duration-200',
      'hover:bg-current/12 active:bg-current/18',
      'outline-none focus-visible:ring-2 focus-visible:ring-current/40',
      'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent disabled:active:bg-transparent',
    ],
    input: [
      'border-0 bg-transparent p-0 text-center font-normal text-[var(--counter-font-color)] tabular-nums',
      'outline-none',
      'read-only:cursor-default',
      'disabled:cursor-not-allowed',
    ],
    icon: 'shrink-0',
    errorMessage: 'mt-1 text-xs leading-4 text-danger',
  },
  variants: {
    color: {
      primary: {
        group: 'bg-primary',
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
        group: 'px-[3px]',
        button: 'h-6 w-6',
        input: 'mx-0.5 w-6 text-xs',
        icon: 'h-4 w-4',
      },
      normal: {
        group: 'px-1',
        button: 'h-7 w-7',
        input: 'mx-1 w-7 text-sm',
        icon: 'h-[18px] w-[18px]',
      },
      large: {
        group: 'px-1.5',
        button: 'h-9 w-9',
        input: 'mx-1.5 w-10 text-lg',
        icon: 'h-6 w-6',
      },
    },
    error: {
      true: {
        group: 'bg-danger',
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
