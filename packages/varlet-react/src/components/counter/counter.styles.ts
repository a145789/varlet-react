import { tv } from 'tailwind-variants'

export type CounterColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type CounterSize = 'small' | 'normal' | 'large'

const counterTv = tv({
  slots: {
    root: [
      'inline-flex items-center select-none',
      'data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    group: 'inline-flex items-center',
    button: [
      'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full',
      'transition-[background-color,color,opacity] duration-200',
      'outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
      'disabled:cursor-not-allowed disabled:bg-disabled disabled:text-text-disabled disabled:hover:bg-disabled',
    ],
    input: [
      'rounded-md border border-transparent bg-transparent text-center font-medium text-on-surface tabular-nums',
      'outline-none transition-[border-color,background-color] duration-150',
      'focus:border-outline focus:bg-surface-container-low',
      'read-only:cursor-default',
      'disabled:cursor-not-allowed disabled:text-text-disabled',
    ],
    icon: 'shrink-0',
  },
  variants: {
    color: {
      primary: {
        button:
          'bg-primary text-on-primary hover:bg-primary/90 active:bg-primary/80 focus-visible:ring-primary/40',
      },
      info: {
        button:
          'bg-info text-on-info hover:bg-info/90 active:bg-info/80 focus-visible:ring-info/40',
      },
      success: {
        button:
          'bg-success text-on-success hover:bg-success/90 active:bg-success/80 focus-visible:ring-success/40',
      },
      warning: {
        button:
          'bg-warning text-on-warning hover:bg-warning/90 active:bg-warning/80 focus-visible:ring-warning/40',
      },
      danger: {
        button:
          'bg-danger text-on-danger hover:bg-danger/90 active:bg-danger/80 focus-visible:ring-danger/40',
      },
    },
    size: {
      small: {
        group: 'gap-1.5',
        button: 'h-6 w-6',
        input: 'h-6 w-9 text-sm',
        icon: 'h-3.5 w-3.5',
      },
      normal: {
        group: 'gap-2',
        button: 'h-8 w-8',
        input: 'h-8 w-11 text-md',
        icon: 'h-4 w-4',
      },
      large: {
        group: 'gap-2.5',
        button: 'h-10 w-10',
        input: 'h-10 w-14 text-lg',
        icon: 'h-5 w-5',
      },
    },
  },
  defaultVariants: {
    color: 'primary',
    size: 'normal',
  },
})

export interface CounterStyleOptions {
  color?: CounterColor
  size?: CounterSize
}

export interface CounterSlots {
  root: string
  group: string
  button: string
  input: string
  icon: string
}

export function getCounterStyles(options: CounterStyleOptions = {}): CounterSlots {
  const slots = counterTv(options)
  return {
    root: slots.root(),
    group: slots.group(),
    button: slots.button(),
    input: slots.input(),
    icon: slots.icon(),
  }
}
