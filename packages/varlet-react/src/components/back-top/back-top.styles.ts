import { tv } from '../../utils/tv'

const backTopTv = tv({
  slots: {
    root: [
      'right-10 bottom-10 inline-flex items-center justify-center', // vue: --back-top-right@right --back-top-bottom@bottom
      'transition-[opacity,scale,transform] duration-300 ease-standard',
      'starting:opacity-0 starting:scale-0',
    ],
    button: [
      'relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-shape-md', // vue: --back-top-button-size --back-top-button-border-radius
      'cursor-pointer border-0 bg-primary text-on-primary outline-none',
      'transition-[background-color,box-shadow] duration-200 ease-standard',
      'var-state-layer',
    ],
  },
  variants: {
    fixed: {
      true: {
        root: 'fixed z-[var(--z-nav)]',
      },
      false: {
        root: 'sticky z-[var(--z-nav)]',
      },
    },
    visible: {
      true: {
        root: 'opacity-100 pointer-events-auto scale-100',
      },
      false: {
        root: 'opacity-0 pointer-events-none scale-0',
      },
    },
  },
  defaultVariants: {
    fixed: true,
    visible: false,
  },
})

export interface BackTopStyleOptions {
  fixed?: boolean
  visible?: boolean
}

export interface BackTopSlots {
  root: string
  button: string
}

export function getBackTopStyles(options: BackTopStyleOptions = {}): BackTopSlots {
  const slots = backTopTv(options)
  return {
    root: slots.root(),
    button: slots.button(),
  }
}
