import { createTV } from 'tailwind-variants'
import type { TV } from 'tailwind-variants'
import { customTwMerge } from './cn'

/**
 * Pre-configured `tv` helper sharing Varlet's extended `tailwind-merge` instance
 * (`text-md`/`text-var-*`, `rounded-shape-*`, `ease-standard`/`ease-ripple`, `var-elevation-*`).
 */
export const tv: TV = createTV({ twMerge: customTwMerge })
