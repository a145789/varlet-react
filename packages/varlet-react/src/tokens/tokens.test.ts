import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { describe, expect, it } from 'vite-plus/test'
import { cn } from '../utils/cn'
import { md3DarkTokens, md3LightTokens } from './index'

describe('Design tokens generated from theme.css', () => {
  it('keeps md3LightTokens and md3DarkTokens in sync with theme.css', () => {
    const generator = path.resolve(import.meta.dirname, '../../../../scripts/generate-tokens.mjs')
    execFileSync(process.execPath, [generator, '--check'], { stdio: 'pipe' })
  })

  it('exposes the Tailwind-native token names and preserves legacy component tokens', () => {
    expect(md3LightTokens['--color-primary']).toBe('#6751a4')
    expect(md3LightTokens['--text-2xs']).toBe('10px')
    expect(md3LightTokens['--radius-shape-md']).toBe('12px')
    expect(md3LightTokens['--shadow-elevation-2']).toContain('var(--shadow-key-umbra-opacity)')
    expect(md3LightTokens['--badge-default-color']).toBe('#e0e0e0')
    expect(md3DarkTokens['--color-primary']).toBe('#d1bdff')
  })

  it('defines matching keys across light and dark themes', () => {
    expect(Object.keys(md3LightTokens).sort()).toEqual(Object.keys(md3DarkTokens).sort())
  })
})

describe('cn() extended tailwind-merge resolution', () => {
  it('merges rounded-shape-* tokens with standard rounded utilities', () => {
    expect(cn('rounded-shape-md', 'rounded-none')).toBe('rounded-none')
    expect(cn('rounded-shape-xs', 'rounded-full')).toBe('rounded-full')
    expect(cn('rounded-none', 'rounded-shape-xl')).toBe('rounded-shape-xl')
  })

  it('keeps Tailwind font-size and text color utilities distinct', () => {
    expect(cn('text-2xs', 'text-primary')).toBe('text-2xs text-primary')
    expect(cn('text-2xs', 'text-on-surface-variant')).toBe('text-2xs text-on-surface-variant')
    expect(cn('text-2xs', 'text-sm')).toBe('text-sm')
  })

  it('resolves ease-standard and ease-ripple conflicts properly', () => {
    expect(cn('ease-standard', 'ease-linear')).toBe('ease-linear')
    expect(cn('ease-ripple', 'ease-standard')).toBe('ease-standard')
  })

  it('resolves bg-scrim conflicts with other background colors', () => {
    expect(cn('bg-scrim', 'bg-transparent')).toBe('bg-transparent')
  })
})
