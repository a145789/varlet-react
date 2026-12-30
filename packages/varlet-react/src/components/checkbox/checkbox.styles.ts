import { tv } from 'tailwind-variants'

export type CheckboxColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type CheckboxSize = 'small' | 'normal' | 'large'
export type CheckboxGroupDirection = 'horizontal' | 'vertical'

const checkboxTv = tv({
  slots: {
    root: [
      'inline-flex cursor-pointer items-center gap-2.5 select-none',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    control: [
      'relative inline-flex shrink-0 cursor-pointer items-center justify-center',
      'border-2 border-on-surface-variant bg-transparent',
      'transition-[background-color,border-color,color,opacity] duration-200 ease-[var(--cubic-bezier)]',
      'outline-none',
      "before:pointer-events-none before:absolute before:left-1/2 before:top-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-on-surface before:opacity-0 before:scale-75 before:content-['']",
      'before:transition-[opacity,scale,background-color] before:duration-200 before:ease-[var(--cubic-bezier)]',
      'hover:before:opacity-[var(--opacity-hover)] hover:before:scale-100',
      'active:before:opacity-[var(--opacity-focus)] active:before:scale-105',
      'focus-visible:before:opacity-[var(--opacity-focus)] focus-visible:before:scale-100',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)] data-[disabled]:before:hidden',
      'data-[readonly]:cursor-default data-[readonly]:before:hidden',
    ],
    indicator: [
      'relative z-[1] flex h-full w-full items-center justify-center',
      'transition-[scale,opacity] duration-200 ease-[var(--cubic-bezier)]',
      'data-[starting-style]:scale-0 data-[starting-style]:opacity-0',
      'data-[ending-style]:scale-0 data-[ending-style]:opacity-0',
    ],
    label: 'text-on-surface-variant leading-snug',
  },
  variants: {
    color: {
      primary: {
        control: [
          'data-[checked]:border-primary data-[checked]:bg-primary data-[checked]:text-on-primary data-[checked]:before:bg-primary',
          'data-[indeterminate]:border-primary data-[indeterminate]:bg-primary data-[indeterminate]:text-on-primary data-[indeterminate]:before:bg-primary',
        ],
      },
      info: {
        control: [
          'data-[checked]:border-info data-[checked]:bg-info data-[checked]:text-on-info data-[checked]:before:bg-info',
          'data-[indeterminate]:border-info data-[indeterminate]:bg-info data-[indeterminate]:text-on-info data-[indeterminate]:before:bg-info',
        ],
      },
      success: {
        control: [
          'data-[checked]:border-success data-[checked]:bg-success data-[checked]:text-on-success data-[checked]:before:bg-success',
          'data-[indeterminate]:border-success data-[indeterminate]:bg-success data-[indeterminate]:text-on-success data-[indeterminate]:before:bg-success',
        ],
      },
      warning: {
        control: [
          'data-[checked]:border-warning data-[checked]:bg-warning data-[checked]:text-on-warning data-[checked]:before:bg-warning',
          'data-[indeterminate]:border-warning data-[indeterminate]:bg-warning data-[indeterminate]:text-on-warning data-[indeterminate]:before:bg-warning',
        ],
      },
      danger: {
        control: [
          'data-[checked]:border-danger data-[checked]:bg-danger data-[checked]:text-on-danger data-[checked]:before:bg-danger',
          'data-[indeterminate]:border-danger data-[indeterminate]:bg-danger data-[indeterminate]:text-on-danger data-[indeterminate]:before:bg-danger',
        ],
      },
    },
    size: {
      small: {
        control: 'h-4 w-4 rounded-[3px] before:h-7 before:w-7',
        label: 'text-sm',
      },
      normal: {
        control: 'h-[18px] w-[18px] rounded-[4px] before:h-9 before:w-9',
        label: 'text-md',
      },
      large: {
        control: 'h-6 w-6 rounded-[5px] before:h-10 before:w-10',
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
