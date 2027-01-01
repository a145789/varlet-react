import { tv } from '../../utils/tv'

export type CheckboxColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type CheckboxSize = 'small' | 'normal' | 'large'
export type CheckboxGroupDirection = 'horizontal' | 'vertical'

const checkboxTv = tv({
  slots: {
    root: [
      'inline-flex w-fit cursor-pointer items-center gap-2.5 select-none',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    control: [
      'group/control relative inline-flex shrink-0 cursor-pointer items-center justify-center',
      'border-2 border-on-surface-variant bg-transparent', // vue: --checkbox-unchecked-color@border-color
      'transition-[background-color,border-color,color,opacity] duration-200 ease-standard',
      'outline-none',
      "before:pointer-events-none before:absolute before:left-1/2 before:top-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-on-surface before:opacity-0 before:scale-75 before:content-['']",
      'before:transition-[opacity,scale,background-color] before:duration-200 before:ease-standard',
      'hover:before:opacity-[var(--opacity-hover)] hover:before:scale-100',
      'active:before:opacity-[var(--opacity-focus)] active:before:scale-105',
      'focus-visible:before:opacity-[var(--opacity-focus)] focus-visible:before:scale-100',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)] data-[disabled]:before:hidden',
      'data-[readonly]:cursor-default data-[readonly]:before:hidden',
    ],
    ripple:
      'absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full text-on-surface',
    indicator: [
      'pointer-events-none relative z-[var(--z-base)] flex h-full w-full items-center justify-center',
      'transition-[scale,opacity] duration-200 ease-standard',
      'data-[starting-style]:scale-0 data-[starting-style]:opacity-0',
      'data-[ending-style]:scale-0 data-[ending-style]:opacity-0',
    ],
    label: [
      'text-on-surface-variant leading-snug', // vue: --checkbox-text-color
      'data-[disabled]:text-text-disabled', // vue: --checkbox-disabled-color@color
    ],
  },
  variants: {
    color: {
      primary: {
        control: [
          'data-[checked]:border-primary data-[checked]:bg-primary data-[checked]:text-on-primary data-[checked]:before:bg-primary', // vue: --checkbox-checked-color
          'data-[indeterminate]:border-primary data-[indeterminate]:bg-primary data-[indeterminate]:text-on-primary data-[indeterminate]:before:bg-primary',
        ],
        ripple:
          'group-data-[checked]/control:text-primary group-data-[indeterminate]/control:text-primary',
      },
      info: {
        control: [
          'data-[checked]:border-info data-[checked]:bg-info data-[checked]:text-on-info data-[checked]:before:bg-info',
          'data-[indeterminate]:border-info data-[indeterminate]:bg-info data-[indeterminate]:text-on-info data-[indeterminate]:before:bg-info',
        ],
        ripple:
          'group-data-[checked]/control:text-info group-data-[indeterminate]/control:text-info',
      },
      success: {
        control: [
          'data-[checked]:border-success data-[checked]:bg-success data-[checked]:text-on-success data-[checked]:before:bg-success',
          'data-[indeterminate]:border-success data-[indeterminate]:bg-success data-[indeterminate]:text-on-success data-[indeterminate]:before:bg-success',
        ],
        ripple:
          'group-data-[checked]/control:text-success group-data-[indeterminate]/control:text-success',
      },
      warning: {
        control: [
          'data-[checked]:border-warning data-[checked]:bg-warning data-[checked]:text-on-warning data-[checked]:before:bg-warning',
          'data-[indeterminate]:border-warning data-[indeterminate]:bg-warning data-[indeterminate]:text-on-warning data-[indeterminate]:before:bg-warning',
        ],
        ripple:
          'group-data-[checked]/control:text-warning group-data-[indeterminate]/control:text-warning',
      },
      danger: {
        control: [
          'data-[checked]:border-danger data-[checked]:bg-danger data-[checked]:text-on-danger data-[checked]:before:bg-danger',
          'data-[indeterminate]:border-danger data-[indeterminate]:bg-danger data-[indeterminate]:text-on-danger data-[indeterminate]:before:bg-danger',
        ],
        ripple:
          'group-data-[checked]/control:text-danger group-data-[indeterminate]/control:text-danger',
      },
    },
    size: {
      small: {
        control: 'h-4 w-4 rounded-[3px] before:h-7 before:w-7',
        ripple: 'h-7 w-7',
        label: 'text-sm',
      },
      normal: {
        control: 'h-[18px] w-[18px] rounded-shape-xs before:h-9 before:w-9',
        ripple: 'h-9 w-9',
        label: 'text-sm',
      },
      large: {
        control: 'h-6 w-6 rounded-[5px] before:h-10 before:w-10',
        ripple: 'h-10 w-10',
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
  ripple: string
  indicator: string
  label: string
}

export function getCheckboxStyles(options: CheckboxStyleOptions = {}): CheckboxSlots {
  const slots = checkboxTv(options)
  return {
    root: slots.root(),
    control: slots.control(),
    ripple: slots.ripple(),
    indicator: slots.indicator(),
    label: slots.label(),
  }
}

export function getCheckboxGroupClasses(direction: CheckboxGroupDirection = 'horizontal'): string {
  return checkboxGroupTv({ direction })
}
