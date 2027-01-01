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
    expect(formatElevation(true)).toBe('shadow-elevation-2')
    expect(formatElevation(true, 4)).toBe('shadow-elevation-4')
    expect(formatElevation(-3)).toBe('shadow-elevation-0')
    expect(formatElevation(30)).toBe('shadow-elevation-24')
    expect(formatElevation('3.6')).toBe('shadow-elevation-4')
  })
})

describe('cn shadow-elevation merging', () => {
  it('resolves conflicting shadow-elevation classes to the latest value', () => {
    expect(cn('shadow-elevation-2', 'shadow-elevation-4')).toBe('shadow-elevation-4')
    expect(cn('shadow-elevation-0', 'shadow-elevation-24')).toBe('shadow-elevation-24')
    expect(cn('hover:shadow-elevation-1', 'hover:shadow-elevation-3')).toBe(
      'hover:shadow-elevation-3',
    )
  })
})

describe('tv with Varlet tailwind-merge config', () => {
  it('preserves color classes alongside font-size classes and merges shadow-elevation-*', () => {
    const sample = tv({
      base: 'text-[var(--field-decorator-blur-color)] shadow-elevation-2',
      variants: {
        size: {
          small: 'text-sm text-on-surface-variant',
          normal: 'text-base',
        },
        raised: {
          true: 'shadow-elevation-4',
        },
      },
    })

    expect(sample({ size: 'normal' })).toBe(
      'text-[var(--field-decorator-blur-color)] shadow-elevation-2 text-base',
    )
    expect(sample({ size: 'small', raised: true })).toBe(
      'text-sm text-on-surface-variant shadow-elevation-4',
    )
  })
})
