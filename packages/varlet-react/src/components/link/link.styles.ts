import { tv } from '../../utils/tv'

export type LinkColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type LinkUnderline = 'always' | 'hover' | 'none'

const linkTv = tv({
  base: [
    'relative inline-flex w-fit cursor-pointer items-center justify-center gap-1 whitespace-nowrap font-inherit text-sm leading-[inherit] outline-none transition-opacity duration-150 [-webkit-tap-highlight-color:transparent]',
    'focus:opacity-80',
    // Paint the underline on the link box itself so icon slots and the label share one
    // continuous line across the flex gap instead of separate text-decoration runs.
    "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-current after:content-['']",
  ],
  variants: {
    color: {
      default: 'text-on-surface',
      primary: 'text-primary',
      info: 'text-info',
      success: 'text-success',
      warning: 'text-warning',
      danger: 'text-danger',
    },
    underline: {
      always: 'after:opacity-100',
      hover: 'after:opacity-0 hover:after:opacity-100',
      none: 'after:hidden',
    },
    disabled: {
      true: 'pointer-events-none cursor-not-allowed text-text-disabled after:hidden hover:opacity-100',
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
