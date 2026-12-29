import { tv } from 'tailwind-variants'

export type CheckboxColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type CheckboxSize = 'small' | 'normal' | 'large'
export type CheckboxGroupDirection = 'horizontal' | 'vertical'

const checkboxTv = tv({
  slots: {
    root: [
      'inline-flex cursor-pointer items-center gap-2 select-none',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    control: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center',
      'border-2 border-on-surface-variant bg-transparent',
      'transition-[background-color,border-color,opacity] duration-200',
      'outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
      'data-[readonly]:cursor-default',
    ],
    indicator: 'flex h-full w-full items-center justify-center',
    label: 'text-on-surface leading-snug',
  },
  variants: {
    color: {
      primary: {
        control: [
          'data-[checked]:border-primary data-[checked]:bg-primary data-[checked]:text-on-primary',
          'data-[indeterminate]:border-primary data-[indeterminate]:bg-primary data-[indeterminate]:text-on-primary',
        ],
      },
      info: {
        control: [
          'data-[checked]:border-info data-[checked]:bg-info data-[checked]:text-on-info',
          'data-[indeterminate]:border-info data-[indeterminate]:bg-info data-[indeterminate]:text-on-info',
        ],
      },
      success: {
        control: [
          'data-[checked]:border-success data-[checked]:bg-success data-[checked]:text-on-success',
          'data-[indeterminate]:border-success data-[indeterminate]:bg-success data-[indeterminate]:text-on-success',
        ],
      },
      warning: {
        control: [
          'data-[checked]:border-warning data-[checked]:bg-warning data-[checked]:text-on-warning',
          'data-[indeterminate]:border-warning data-[indeterminate]:bg-warning data-[indeterminate]:text-on-warning',
        ],
      },
      danger: {
        control: [
          'data-[checked]:border-danger data-[checked]:bg-danger data-[checked]:text-on-danger',
          'data-[indeterminate]:border-danger data-[indeterminate]:bg-danger data-[indeterminate]:text-on-danger',
        ],
      },
    },
    size: {
      small: {
        control: 'h-4 w-4 rounded-[3px]',
        label: 'text-sm',
      },
      normal: {
        control: 'h-[18px] w-[18px] rounded-[4px]',
        label: 'text-md',
      },
      large: {
        control: 'h-6 w-6 rounded-[5px]',
        label: 'text-lg',
      },
    },
  },
  defaultVariants: {
    color: 'primary',
    size: 'normal',
  },
})

const checkboxGroupTv = tv({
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

export interface CheckboxStyleOptions {
  color?: CheckboxColor
  size?: CheckboxSize
}

export interface CheckboxSlots {
  root: string
  control: string
  indicator: string
  label: string
}

export function getCheckboxStyles(options: CheckboxStyleOptions = {}): CheckboxSlots {
  const slots = checkboxTv(options)
  return {
    root: slots.root(),
    control: slots.control(),
    indicator: slots.indicator(),
    label: slots.label(),
  }
}

export function getCheckboxGroupClasses(direction: CheckboxGroupDirection = 'horizontal'): string {
  return checkboxGroupTv({ direction })
}
