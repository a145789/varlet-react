import { createTV } from 'tailwind-variants'
import type { TV } from 'tailwind-variants'
import { customTwMerge } from './cn'

/**
 * Pre-configured `tv` helper sharing Varlet's extended `tailwind-merge` instance
 * (`text`, `radius`, `shadow`, and `ease` scales generated from `theme.css`).
 */
export const tv: TV = createTV({ twMerge: customTwMerge })
