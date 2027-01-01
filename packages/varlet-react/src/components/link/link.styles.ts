import { tv } from '../../utils/tv'

export type LinkColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type LinkUnderline = 'always' | 'hover' | 'none'

const linkTv = tv({
  base: [
    'inline-flex w-fit items-center justify-center gap-1 whitespace-nowrap font-inherit text-sm leading-[inherit]',
    'cursor-pointer outline-none transition-opacity duration-150',
    'hover:opacity-80 focus-visible:opacity-80',
    'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 rounded-shape-xs',
  ],
  variants: {
    color: {
      default: 'text-[var(--link-default-color)]',
      primary: 'text-primary',
      info: 'text-info',
      success: 'text-success',
      warning: 'text-warning',
      danger: 'text-danger',
    },
    underline: {
      always: 'underline underline-offset-2',
      hover: 'no-underline hover:underline underline-offset-2',
      none: 'no-underline',
    },
    disabled: {
      true: 'pointer-events-none cursor-not-allowed text-text-disabled no-underline hover:opacity-100 hover:no-underline',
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
