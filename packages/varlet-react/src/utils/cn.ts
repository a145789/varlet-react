import { clsx } from 'clsx'
import type { ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

export const customTwMerge: (classList: string) => string = extendTailwindMerge<'var-elevation'>({
  extend: {
    theme: {
      text: ['md', 'var-xs', 'var-sm', 'var-md', 'var-lg'],
      radius: [
        'shape-none',
        'shape-xs',
        'shape-sm',
        'shape-md',
        'shape-lg',
        'shape-picker',
        'shape-xl',
        'shape-full',
      ],
      ease: ['standard', 'ripple'],
    },
    classGroups: {
      'var-elevation': [
        {
          'var-elevation': [(v: string) => /^(?:[0-9]|1[0-9]|2[0-4])$/.test(v)],
        },
      ],
    },
  },
})

/**
 * Merges class names using `clsx` and resolves Tailwind CSS conflicts via `tailwind-merge`
 * (extended with Varlet MD3 `shape-*`, `text-md`/`text-var-*`, and `ease-standard`/`ease-ripple` scales).
 */
export function cn(...inputs: ClassValue[]): string {
  return customTwMerge(clsx(inputs))
}
