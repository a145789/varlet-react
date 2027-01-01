import { tv } from '../../utils/tv'

const stickyTv = tv({
  slots: {
    root: 'w-full relative',
    wrapper: 'w-full',
  },
  variants: {
    cssMode: {
      true: {
        root: 'sticky',
      },
      false: {},
    },
    fixed: {
      true: {
        wrapper: 'fixed',
      },
      false: {},
    },
  },
  defaultVariants: {
    cssMode: false,
    fixed: false,
  },
})

export interface StickyStyleOptions {
  cssMode?: boolean
  fixed?: boolean
}

export interface StickySlots {
  root: string
  wrapper: string
}

/**
 * Returns Tailwind class names for `<Sticky />`.
 */
export function getStickyStyles(options: StickyStyleOptions = {}): StickySlots {
  const slots = stickyTv(options)
  return {
    root: slots.root(),
    wrapper: slots.wrapper(),
  }
}
