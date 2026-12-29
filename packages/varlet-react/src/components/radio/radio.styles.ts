import { tv } from 'tailwind-variants'

export type RadioColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type RadioSize = 'small' | 'normal' | 'large'
export type RadioGroupDirection = 'horizontal' | 'vertical'

const radioTv = tv({
  slots: {
    root: [
      'inline-flex cursor-pointer items-center gap-2 select-none',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
      'data-[readonly]:cursor-default',
    ],
    control: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full',
      'border-2 border-on-surface-variant bg-transparent',
      'transition-[border-color,opacity] duration-200',
      'outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
      'data-[readonly]:cursor-default',
    ],
    indicator: [
      'flex items-center justify-center rounded-full',
      'transition-[scale,transform,opacity] duration-200 ease-[var(--cubic-bezier)]',
      'data-[starting-style]:scale-0 data-[starting-style]:opacity-0',
      'data-[ending-style]:scale-0 data-[ending-style]:opacity-0',
    ],
    label: 'text-on-surface leading-snug',
  },
  variants: {
    color: {
      primary: {
        control: 'focus-visible:ring-primary/40 data-[checked]:border-primary',
        indicator: 'bg-primary',
      },
      info: {
        control: 'focus-visible:ring-info/40 data-[checked]:border-info',
        indicator: 'bg-info',
      },
      success: {
        control: 'focus-visible:ring-success/40 data-[checked]:border-success',
        indicator: 'bg-success',
      },
      warning: {
        control: 'focus-visible:ring-warning/40 data-[checked]:border-warning',
        indicator: 'bg-warning',
      },
      danger: {
        control: 'focus-visible:ring-danger/40 data-[checked]:border-danger',
        indicator: 'bg-danger',
      },
    },
    size: {
      small: {
        control: 'h-4 w-4',
        indicator: 'h-2 w-2',
        label: 'text-sm',
      },
      normal: {
        control: 'h-[18px] w-[18px]',
        indicator: 'h-2.5 w-2.5',
        label: 'text-md',
      },
      large: {
        control: 'h-6 w-6',
        indicator: 'h-3 w-3',
        label: 'text-lg',
      },
    },
  },
  defaultVariants: {
    color: 'primary',
    size: 'normal',
  },
})

const radioGroupTv = tv({
  base: 'flex flex-wrap gap-3',
  variants: {
    direction: {
      horizontal: 'flex-row items-center',
      vertical: 'flex-col items-start',
    },
  },
  defaultVariants: {
    direction: 'horizontal',
  },
})

export interface RadioStyleOptions {
  color?: RadioColor
  size?: RadioSize
}

export interface RadioSlots {
  root: string
  control: string
  indicator: string
  label: string
}

export function getRadioStyles(options: RadioStyleOptions = {}): RadioSlots {
  const slots = radioTv(options)
  return {
    root: slots.root(),
    control: slots.control(),
    indicator: slots.indicator(),
    label: slots.label(),
  }
}

export function getRadioGroupClasses(direction: RadioGroupDirection = 'horizontal'): string {
  return radioGroupTv({ direction })
}
