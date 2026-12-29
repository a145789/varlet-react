import { tv } from 'tailwind-variants'

const backTopTv = tv({
  slots: {
    root: [
      'inline-flex items-center justify-center rounded-full',
      'transition-[opacity,transform] duration-200 ease-out',
    ],
    button: [
      'relative inline-flex items-center justify-center w-11 h-11 rounded-full',
      'bg-primary text-on-primary border-0 outline-none cursor-pointer',
      'transition-[background-color,box-shadow] duration-150',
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
        root: 'opacity-100 pointer-events-auto [transform:scale(1)]',
      },
      false: {
        root: 'opacity-0 pointer-events-none [transform:scale(0.8)]',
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
