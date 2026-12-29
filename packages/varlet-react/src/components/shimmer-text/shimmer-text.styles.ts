import { tv } from 'tailwind-variants'

const shimmerTextTv = tv({
  base: 'var-shimmer-text inline-block',
  variants: {
    disabled: {
      true: 'text-[var(--shimmer-base)]',
      false: 'bg-clip-text text-transparent',
    },
  },
  defaultVariants: {
    disabled: false,
  },
})

export function getShimmerTextClasses(disabled = false): string {
  return shimmerTextTv({ disabled })
}
