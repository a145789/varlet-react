import { tv } from 'tailwind-variants'

const dragTv = tv({
  base: [
    'inline-flex items-center justify-center touch-none select-none will-change-transform',
    'cursor-grab active:cursor-grabbing',
  ],
  variants: {
    fixed: {
      true: 'fixed top-0 left-0 z-50',
      false: 'relative',
    },
    disabled: {
      true: 'cursor-not-allowed opacity-60',
      false: '',
    },
    animating: {
      true: 'transition-[transform] duration-250 ease-[cubic-bezier(0.25,0.8,0.5,1)]',
      false: '',
    },
  },
  defaultVariants: {
    fixed: false,
    disabled: false,
    animating: false,
  },
})

export interface DragStyleOptions {
  fixed?: boolean
  disabled?: boolean
  animating?: boolean
}

export function getDragStyles(options: DragStyleOptions = {}): string {
  return dragTv(options)
}
