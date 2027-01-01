import { tv } from '../../utils/tv'

export type RadioColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type RadioSize = 'small' | 'normal' | 'large'
export type RadioGroupDirection = 'horizontal' | 'vertical'

const radioTv = tv({
  slots: {
    root: [
      'inline-flex cursor-pointer items-center gap-2.5 select-none',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
      'data-[readonly]:cursor-default',
    ],
    control: [
      'group/control relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full',
      'border-2 border-on-surface-variant bg-transparent', // vue: --radio-unchecked-color@border-color
      'transition-[border-color,opacity] duration-200 ease-standard',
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
      'pointer-events-none relative z-[var(--z-base)] flex items-center justify-center rounded-full',
      'transition-[scale,opacity] duration-200 ease-standard',
      'data-[starting-style]:scale-0 data-[starting-style]:opacity-0',
      'data-[ending-style]:scale-0 data-[ending-style]:opacity-0',
    ],
    label: [
      'text-on-surface-variant leading-snug', // vue: --radio-text-color
      'data-[disabled]:text-text-disabled', // vue: --radio-disabled-color@color
    ],
  },
  variants: {
    color: {
      primary: {
        control: 'data-[checked]:border-primary data-[checked]:before:bg-primary',
        ripple: 'group-data-[checked]/control:text-primary',
        indicator: 'bg-primary', // vue: --radio-checked-color
      },
      info: {
        control: 'data-[checked]:border-info data-[checked]:before:bg-info',
        ripple: 'group-data-[checked]/control:text-info',
        indicator: 'bg-info',
      },
      success: {
        control: 'data-[checked]:border-success data-[checked]:before:bg-success',
        ripple: 'group-data-[checked]/control:text-success',
        indicator: 'bg-success',
      },
      warning: {
        control: 'data-[checked]:border-warning data-[checked]:before:bg-warning',
        ripple: 'group-data-[checked]/control:text-warning',
        indicator: 'bg-warning',
      },
      danger: {
        control: 'data-[checked]:border-danger data-[checked]:before:bg-danger',
        ripple: 'group-data-[checked]/control:text-danger',
        indicator: 'bg-danger',
      },
    },
    size: {
      small: {
        control: 'h-4 w-4 before:h-7 before:w-7',
        ripple: 'h-7 w-7',
        indicator: 'h-2 w-2',
        label: 'text-sm',
      },
      normal: {
        control: 'h-[18px] w-[18px] before:h-9 before:w-9',
        ripple: 'h-9 w-9',
        indicator: 'h-2.5 w-2.5',
        label: 'text-sm',
      },
      large: {
        control: 'h-6 w-6 before:h-10 before:w-10',
        ripple: 'h-10 w-10',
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
  ripple: string
  indicator: string
  label: string
}

export function getRadioStyles(options: RadioStyleOptions = {}): RadioSlots {
  const slots = radioTv(options)
  return {
    root: slots.root(),
    control: slots.control(),
    ripple: slots.ripple(),
    indicator: slots.indicator(),
    label: slots.label(),
  }
}

export function getRadioGroupClasses(direction: RadioGroupDirection = 'horizontal'): string {
  return radioGroupTv({ direction })
}
