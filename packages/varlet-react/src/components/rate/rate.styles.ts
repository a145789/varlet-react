import { tv } from '../../utils/tv'

export type RateSemanticColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'

const rateTv = tv({
  slots: {
    root: [
      'inline-flex w-fit items-center outline-none',
      'focus-visible:rounded-shape-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    item: [
      'group relative inline-flex size-6 cursor-pointer select-none items-center justify-center rounded-full leading-none', // vue: --rate-size
      'transition-[scale,color] duration-200 ease-standard',
      "before:pointer-events-none before:absolute before:-inset-1 before:rounded-full before:bg-on-surface before:opacity-0 before:scale-75 before:content-['']",
      'before:transition-[opacity,scale] before:duration-200 before:ease-standard',
      'hover:scale-110 hover:before:opacity-[var(--opacity-hover)] hover:before:scale-100',
      'active:scale-90 active:before:opacity-[var(--opacity-focus)]',
      'data-[disabled]:pointer-events-none data-[disabled]:before:hidden',
      'data-[readonly]:cursor-default data-[readonly]:before:hidden data-[readonly]:hover:scale-100 data-[readonly]:active:scale-100',
    ],
    ripple: 'absolute -inset-1 z-0 overflow-hidden rounded-full text-on-surface',
    icon: 'pointer-events-none relative z-[var(--z-base)] inline-flex items-center justify-center group-data-[disabled]:text-text-disabled', // vue: --rate-disabled-color@color
    halfOverlay:
      'pointer-events-none absolute inset-y-0 left-0 z-[var(--z-base)] w-1/2 overflow-hidden',
    halfInner: 'inline-flex items-center justify-center group-data-[disabled]:text-text-disabled',
  },
})

const SEMANTIC_COLOR_MAP: Record<RateSemanticColor, string> = {
  default: 'text-on-surface',
  primary: 'text-primary', // vue: --rate-primary-color@color
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
}

export interface RateSlots {
  root: string
  item: string
  ripple: string
  icon: string
  halfOverlay: string
  halfInner: string
}

/**
 * Maps a semantic palette token to its Tailwind v4 text color class, or returns `undefined` for custom CSS colors.
 */
export function resolveRateColorClass(color: string): string | undefined {
  if (color in SEMANTIC_COLOR_MAP) {
    return SEMANTIC_COLOR_MAP[color as RateSemanticColor]
  }
  return undefined
}

/**
 * Resolves Tailwind v4 MD3 slot class names for Rate.
 */
export function getRateStyles(): RateSlots {
  const slots = rateTv()
  return {
    root: slots.root(),
    item: slots.item(),
    ripple: slots.ripple(),
    icon: slots.icon(),
    halfOverlay: slots.halfOverlay(),
    halfInner: slots.halfInner(),
  }
}
