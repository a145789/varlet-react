import { describe, expect, it } from 'vite-plus/test'
import { cn } from './cn'
import { formatElevation } from './elevation'
import { tv } from './tv'

describe('formatElevation', () => {
  it('returns undefined when omitted, false, or non-finite', () => {
    expect(formatElevation(undefined)).toBeUndefined()
    expect(formatElevation(false)).toBeUndefined()
    expect(formatElevation(Number.NaN)).toBeUndefined()
    expect(formatElevation('not-a-number')).toBeUndefined()
  })

  it('uses defaultLevel when true and clamps numeric levels to 0..24', () => {
    expect(formatElevation(true)).toBe('var-elevation-2')
    expect(formatElevation(true, 4)).toBe('var-elevation-4')
    expect(formatElevation(-3)).toBe('var-elevation-0')
    expect(formatElevation(30)).toBe('var-elevation-24')
    expect(formatElevation('3.6')).toBe('var-elevation-4')
  })
})

describe('cn var-elevation merging', () => {
  it('resolves conflicting var-elevation classes to the latest value', () => {
    expect(cn('var-elevation-2', 'var-elevation-4')).toBe('var-elevation-4')
    expect(cn('var-elevation-0', 'var-elevation-24')).toBe('var-elevation-24')
    expect(cn('hover:var-elevation-1', 'hover:var-elevation-3')).toBe('hover:var-elevation-3')
  })
})

describe('tv with Varlet tailwind-merge config', () => {
  it('preserves color classes alongside text-var-* / text-md and merges var-elevation-*', () => {
    const sample = tv({
      base: 'text-[var(--field-decorator-blur-color)] var-elevation-2',
      variants: {
        size: {
          small: 'text-md text-on-surface-variant',
          normal: 'text-var-lg',
        },
        raised: {
          true: 'var-elevation-4',
        },
      },
    })

    expect(sample({ size: 'normal' })).toBe(
      'text-[var(--field-decorator-blur-color)] var-elevation-2 text-var-lg',
    )
    expect(sample({ size: 'small', raised: true })).toBe(
      'text-md text-on-surface-variant var-elevation-4',
    )
  })
})
