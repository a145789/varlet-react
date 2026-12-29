import { tv } from 'tailwind-variants'

export type RateSemanticColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'

const rateTv = tv({
  slots: {
    root: [
      'inline-flex items-center outline-none',
      'focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-[var(--opacity-disabled)]',
    ],
    item: [
      'relative inline-flex cursor-pointer select-none items-center justify-center leading-none transition-transform duration-150',
      'hover:[transform:scale(1.08)]',
      'data-[disabled]:pointer-events-none data-[readonly]:cursor-default data-[readonly]:hover:[transform:scale(1)]',
    ],
    icon: 'inline-flex items-center justify-center',
    halfOverlay: 'pointer-events-none absolute inset-y-0 left-0 w-1/2 overflow-hidden',
    halfInner: 'inline-flex items-center justify-center',
  },
})

const SEMANTIC_COLOR_MAP: Record<RateSemanticColor, string> = {
  default: 'text-on-surface',
  primary: 'text-primary',
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
}

export interface RateSlots {
  root: string
  item: string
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
    icon: slots.icon(),
    halfOverlay: slots.halfOverlay(),
    halfInner: slots.halfInner(),
  }
}
