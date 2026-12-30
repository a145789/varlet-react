import { tv } from 'tailwind-variants'

const backTopTv = tv({
  slots: {
    root: [
      'inline-flex items-center justify-center rounded-[12px]',
      'transition-[opacity,scale,transform] duration-300 ease-[var(--cubic-bezier)]',
      'starting:opacity-0 starting:scale-0',
    ],
    button: [
      'relative inline-flex items-center justify-center w-10 h-10 rounded-[12px] overflow-hidden',
      'bg-primary text-on-primary border-0 outline-none cursor-pointer',
      'transition-[background-color,box-shadow] duration-[200ms] ease-[var(--cubic-bezier)]',
      'hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary/40',
    ],
  },
  variants: {
    fixed: {
      true: {
        root: 'fixed z-40',
      },
      false: {
        root: 'sticky z-40',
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
