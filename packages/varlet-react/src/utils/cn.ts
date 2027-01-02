import { clsx } from 'clsx'
import type { ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'
import { twMergeTheme } from './tw-merge-theme.generated'

export const customTwMerge: (classList: string) => string = extendTailwindMerge({
  extend: {
    theme: twMergeTheme,
  },
})

/**
 * Merges class names using `clsx` and resolves Tailwind CSS conflicts via `tailwind-merge`
 * (extended with Varlet MD3 `text`, `radius`, `shadow`, and `ease` scales generated from `theme.css`).
 */
export function cn(...inputs: ClassValue[]): string {
  return customTwMerge(clsx(inputs))
}
