import { tv } from '../../utils/tv'

const shimmerTextTv = tv({
  base: 'var-shimmer-text inline-block', // vue: --shimmer-text-color@color --shimmer-text-duration@animation-duration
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
