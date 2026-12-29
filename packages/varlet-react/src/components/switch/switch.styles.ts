import { tv } from 'tailwind-variants'

export type SwitchColor = 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type SwitchSize = 'small' | 'normal' | 'large'

const switchTv = tv({
  slots: {
    root: [
      'relative inline-flex shrink-0 cursor-pointer items-center rounded-full',
      'border-2 border-outline bg-surface-container-highest',
      'transition-[background-color,border-color,opacity] duration-200',
      'outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
      'data-[readonly]:cursor-default',
    ],
    thumb: [
      'pointer-events-none flex items-center justify-center rounded-full',
      'bg-outline text-surface-container-highest',
      'transition-[translate,transform,width,height,background-color,color] duration-200 ease-[var(--cubic-bezier)]',
    ],
  },
  variants: {
    color: {
      primary: {
        root: 'data-[checked]:border-primary data-[checked]:bg-primary',
        thumb: 'data-[checked]:bg-on-primary data-[checked]:text-primary',
      },
      info: {
        root: 'data-[checked]:border-info data-[checked]:bg-info',
        thumb: 'data-[checked]:bg-on-info data-[checked]:text-info',
      },
      success: {
        root: 'data-[checked]:border-success data-[checked]:bg-success',
        thumb: 'data-[checked]:bg-on-success data-[checked]:text-success',
      },
      warning: {
        root: 'data-[checked]:border-warning data-[checked]:bg-warning',
        thumb: 'data-[checked]:bg-on-warning data-[checked]:text-warning',
      },
      danger: {
        root: 'data-[checked]:border-danger data-[checked]:bg-danger',
        thumb: 'data-[checked]:bg-on-danger data-[checked]:text-danger',
      },
    },
    size: {
      small: {
        root: 'h-6 w-10 p-[2px]',
        thumb:
          'h-3 w-3 translate-x-0.5 data-[checked]:h-4 data-[checked]:w-4 data-[checked]:translate-x-[16px]',
      },
      normal: {
        root: 'h-8 w-[52px] p-[2px]',
        thumb:
          'h-4 w-4 translate-x-1 data-[checked]:h-6 data-[checked]:w-6 data-[checked]:translate-x-[20px]',
      },
      large: {
        root: 'h-9 w-[60px] p-[2px]',
        thumb:
          'h-5 w-5 translate-x-1 data-[checked]:h-7 data-[checked]:w-7 data-[checked]:translate-x-[24px]',
      },
    },
    loading: {
      true: {
        root: 'cursor-wait',
      },
      false: {},
    },
  },
  compoundVariants: [
    { loading: true, size: 'small', class: { thumb: 'h-4 w-4 translate-x-0' } },
    { loading: true, size: 'normal', class: { thumb: 'h-6 w-6 translate-x-0' } },
    { loading: true, size: 'large', class: { thumb: 'h-7 w-7 translate-x-0' } },
  ],
  defaultVariants: {
    color: 'primary',
    size: 'normal',
    loading: false,
  },
})

export interface SwitchStyleOptions {
  color?: SwitchColor
  size?: SwitchSize
  loading?: boolean
}

export interface SwitchSlots {
  root: string
  thumb: string
}

export function getSwitchStyles(options: SwitchStyleOptions = {}): SwitchSlots {
  const slots = switchTv(options)
  return {
    root: slots.root(),
    thumb: slots.thumb(),
  }
}
