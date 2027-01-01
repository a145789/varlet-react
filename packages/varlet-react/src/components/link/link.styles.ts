import { tv } from '../../utils/tv'

export type LinkColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type LinkUnderline = 'always' | 'hover' | 'none'

const linkTv = tv({
  base: [
    'relative inline-flex w-fit cursor-pointer items-center justify-center gap-1 whitespace-nowrap font-inherit text-sm leading-[inherit] outline-none transition-opacity duration-150 [-webkit-tap-highlight-color:transparent]', // vue: --link-font-size
    'focus:opacity-80', // vue: --link-focus-opacity
  ],
  variants: {
    color: {
      default: 'text-text', // vue: --link-default-color@color
      primary: 'text-primary', // vue: --link-primary-color@color
      info: 'text-info', // vue: --link-info-color@color
      success: 'text-success', // vue: --link-success-color@color
      warning: 'text-warning', // vue: --link-warning-color@color
      danger: 'text-danger', // vue: --link-danger-color@color
    },
    underline: {
      always: 'underline',
      hover: 'no-underline hover:underline',
      none: 'no-underline',
    },
    disabled: {
      true: 'pointer-events-none cursor-not-allowed text-text-disabled no-underline hover:opacity-100 hover:no-underline', // vue: --link-disabled-color@color
      false: '',
    },
  },
  defaultVariants: {
    color: 'primary',
    underline: 'hover',
    disabled: false,
  },
})

export interface LinkStyleOptions {
  color?: LinkColor
  underline?: LinkUnderline
  disabled?: boolean
}

export function getLinkClasses(options: LinkStyleOptions = {}): string {
  return linkTv(options)
}
