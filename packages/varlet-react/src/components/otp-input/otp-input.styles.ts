import { tv } from 'tailwind-variants'

export type OtpInputVariant = 'standard' | 'outlined' | 'filled'
export type OtpInputSize = 'small' | 'normal' | 'large'

const otpInputTv = tv({
  slots: {
    root: 'inline-flex flex-col gap-1.5',
    group: 'inline-flex items-center gap-2',
    input: [
      'text-center font-medium text-on-surface outline-none transition-colors duration-150',
      'selection:bg-primary-container selection:text-on-primary-container',
      'disabled:cursor-not-allowed disabled:text-text-disabled disabled:opacity-[var(--opacity-disabled)]',
      'read-only:cursor-default',
    ],
    message: 'text-xs leading-4 text-on-surface-variant data-[invalid]:text-danger',
  },
  variants: {
    variant: {
      outlined: {
        input: [
          'rounded-lg border border-outline bg-transparent',
          'hover:border-on-surface',
          'focus:border-primary focus:ring-1 focus:ring-primary',
          'data-[invalid]:border-danger data-[invalid]:focus:border-danger data-[invalid]:focus:ring-danger',
          'disabled:border-disabled disabled:hover:border-disabled',
        ],
      },
      filled: {
        input: [
          'rounded-t-lg border-b-2 border-outline bg-surface-container-highest',
          'hover:bg-on-surface/[0.08] hover:border-on-surface',
          'focus:border-primary',
          'data-[invalid]:border-danger data-[invalid]:focus:border-danger',
          'disabled:border-disabled disabled:hover:bg-surface-container-highest',
        ],
      },
      standard: {
        input: [
          'rounded-none border-b-2 border-outline bg-transparent',
          'hover:border-on-surface',
          'focus:border-primary',
          'data-[invalid]:border-danger data-[invalid]:focus:border-danger',
          'disabled:border-disabled disabled:hover:border-disabled',
        ],
      },
    },
    size: {
      small: {
        group: 'gap-1.5',
        input: 'h-9 w-8 text-base',
      },
      normal: {
        group: 'gap-2',
        input: 'h-12 w-10 text-lg',
      },
      large: {
        group: 'gap-2.5',
        input: 'h-14 w-12 text-xl',
      },
    },
  },
  defaultVariants: {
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
}

/**
 * Resolves Tailwind v4 MD3 slot class names for OtpInput.
 */
export function getOtpInputStyles(options: GetOtpInputStylesOptions = {}): OtpInputSlots {
  const slots = otpInputTv({
    variant: options.variant ?? 'outlined',
    size: options.size ?? 'normal',
  })
  return {
    root: slots.root(),
    group: slots.group(),
    input: slots.input(),
    message: slots.message(),
  }
}
