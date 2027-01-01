import { clsx } from 'clsx'
import type { ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

export const customTwMerge: (classList: string) => string = extendTailwindMerge({
  extend: {
    theme: {
      text: ['2xs'],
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
      shadow: [
        'elevation-0',
        'elevation-1',
        'elevation-2',
        'elevation-3',
        'elevation-4',
        'elevation-5',
        'elevation-6',
        'elevation-7',
        'elevation-8',
        'elevation-9',
        'elevation-10',
        'elevation-11',
        'elevation-12',
        'elevation-13',
        'elevation-14',
        'elevation-15',
        'elevation-16',
        'elevation-17',
        'elevation-18',
        'elevation-19',
        'elevation-20',
        'elevation-21',
        'elevation-22',
        'elevation-23',
        'elevation-24',
      ],
      ease: ['standard', 'ripple'],
    },
  },
})

/**
 * Merges class names using `clsx` and resolves Tailwind CSS conflicts via `tailwind-merge`
 * (extended with Varlet MD3 `shape-*`, `shadow-elevation-*`, `text-2xs`, and
 * `ease-standard`/`ease-ripple` scales).
 */
export function cn(...inputs: ClassValue[]): string {
  return customTwMerge(clsx(inputs))
}
