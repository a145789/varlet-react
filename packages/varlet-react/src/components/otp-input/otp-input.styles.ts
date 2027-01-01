import { tv } from '../../utils/tv'

export type OtpInputVariant = 'standard' | 'outlined' | 'filled'
export type OtpInputSize = 'small' | 'normal' | 'large'
export type OtpInputAlign = 'start' | 'center' | 'end'

const otpInputTv = tv({
  slots: {
    root: 'flex w-full flex-col gap-1.5',
    group: 'flex w-full items-center gap-2', // vue: --otp-input-gutter@gap
    input: [
      'text-center font-medium text-on-surface caret-primary outline-none',
      'transition-[border-color,background-color,box-shadow,color] duration-200 ease-standard',
      'selection:bg-primary-container selection:text-on-primary-container',
      'data-[invalid]:caret-danger',
      'disabled:cursor-not-allowed disabled:text-text-disabled disabled:opacity-[var(--opacity-disabled)]',
      'read-only:cursor-default',
    ],
    message: [
      'text-xs leading-4 text-on-surface-variant data-[invalid]:text-danger',
      'transition-[opacity,translate,color] duration-200 ease-standard starting:opacity-0 starting:-translate-y-1',
    ],
  },
  variants: {
    align: {
      start: {
        group: 'justify-start',
        message: 'text-left',
      },
      center: {
        group: 'justify-center',
        message: 'text-center',
      },
      end: {
        group: 'justify-end',
        message: 'text-right',
      },
    },
    variant: {
      outlined: {
        input: [
          'rounded-shape-xs border border-outline bg-transparent',
          'hover:border-on-surface',
          'focus:border-primary',
          'data-[invalid]:border-danger data-[invalid]:focus:border-danger',
          'disabled:border-text-disabled disabled:hover:border-text-disabled',
        ],
      },
      filled: {
        input: [
          'rounded-t-shape-xs border-b border-outline bg-surface-container-high',
          'hover:bg-surface-container-highest hover:border-on-surface',
          'focus:border-b-2 focus:border-primary',
          'data-[invalid]:border-danger data-[invalid]:focus:border-danger',
          'disabled:border-text-disabled disabled:hover:bg-surface-container-high',
        ],
      },
      standard: {
        input: [
          'rounded-none border-b border-outline bg-transparent',
          'hover:border-on-surface',
          'focus:border-b-2 focus:border-primary',
          'data-[invalid]:border-danger data-[invalid]:focus:border-danger',
          'disabled:border-text-disabled disabled:hover:border-text-disabled',
        ],
      },
    },
    size: {
      small: {
        group: 'gap-1.5',
        input: 'h-9 w-9 text-base',
      },
      normal: {
        group: 'gap-2',
        input: 'h-12 w-12 max-w-12 text-[20px] leading-[inherit]', // vue: --otp-input-cell-height --otp-input-cell-max-width --otp-input-input-font-size
      },
      large: {
        group: 'gap-2.5',
        input: 'h-14 w-14 text-[22px]',
      },
    },
  },
  defaultVariants: {
    align: 'center',
    variant: 'outlined',
    size: 'normal',
  },
})

export interface OtpInputSlots {
  root: string
  group: string
  input: string
  message: string
}

export interface GetOtpInputStylesOptions {
  variant?: OtpInputVariant
  size?: OtpInputSize
  align?: OtpInputAlign
}

/**
 * Resolves Tailwind v4 MD3 slot class names for OtpInput.
 */
export function getOtpInputStyles(options: GetOtpInputStylesOptions = {}): OtpInputSlots {
  const slots = otpInputTv({
    variant: options.variant ?? 'outlined',
    size: options.size ?? 'normal',
    align: options.align ?? 'center',
  })
  return {
    root: slots.root(),
    group: slots.group(),
    input: slots.input(),
    message: slots.message(),
  }
}
