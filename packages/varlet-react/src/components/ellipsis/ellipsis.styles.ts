import { tv } from 'tailwind-variants'

const ellipsisTv = tv({
  base: 'var-ellipsis max-w-full align-bottom overflow-hidden',
  variants: {
    clamp: {
      true: 'block',
      false: 'inline-block whitespace-nowrap text-ellipsis',
    },
    expanded: {
      true: 'inline-block whitespace-normal overflow-visible',
      false: '',
    },
    clickable: {
      true: 'cursor-pointer select-none',
      false: '',
    },
  },
  defaultVariants: {
    clamp: false,
    expanded: false,
    clickable: false,
  },
})

export interface EllipsisStyleOptions {
  clamp?: boolean
  expanded?: boolean
  clickable?: boolean
}

export function getEllipsisClasses(options: EllipsisStyleOptions = {}): string {
  return ellipsisTv(options)
}
