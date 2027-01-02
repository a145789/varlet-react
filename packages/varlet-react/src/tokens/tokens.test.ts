import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vite-plus/test'
import { cn } from '../utils/cn'
import { twMergeTheme } from '../utils/tw-merge-theme.generated'
import { md3DarkTokens, md3LightTokens } from './index'

describe('Design tokens generated from theme.css', () => {
  it('keeps md3LightTokens, md3DarkTokens, and twMergeTheme in sync with theme.css', () => {
    const generator = path.resolve(import.meta.dirname, '../../../../scripts/generate-tokens.mjs')
    execFileSync(process.execPath, [generator, '--check'], { stdio: 'pipe' })
  })

  it('exposes the lean Tailwind-native MD3 semantic color palette with zero component color tokens', () => {
    const colorKeys = Object.keys(md3LightTokens).filter((key) => key.startsWith('--color-'))
    expect(colorKeys).toHaveLength(45)
    expect(md3LightTokens['--color-primary']).toBe('#6751a4')
    expect(md3LightTokens['--color-outline']).toBe('#79747e')
    expect(md3LightTokens['--color-outline-variant']).toBe('#c9c4cf')
    expect(md3LightTokens['--text-2xs']).toBe('10px')
    expect(md3LightTokens['--radius-shape-md']).toBe('12px')
    expect(md3LightTokens['--shadow-elevation-2']).toContain('var(--shadow-key-umbra-opacity)')
    expect(md3DarkTokens['--color-primary']).toBe('#d1bdff')
    expect(md3DarkTokens['--color-outline']).toBe('#938f99')
    expect(md3DarkTokens['--color-outline-variant']).toBe('#49454f')
  })

  it('defines matching keys across light and dark themes', () => {
    expect(Object.keys(md3LightTokens).sort()).toEqual(Object.keys(md3DarkTokens).sort())
  })

  it('keeps theme.css cascade safe for consumer overrides and dark variants', () => {
    const themeCssPath = path.resolve(import.meta.dirname, '../styles/theme.css')
    const themeCss = fs.readFileSync(themeCssPath, 'utf8')
    expect(themeCss).not.toContain('@custom-variant dark')
    expect(themeCss).toContain(":where([data-theme='dark'], .dark) [data-theme='light']")
    expect(themeCss).not.toMatch(/^\s*\[data-theme='light'\]\s*\{/m)
  })
})

describe('cn() extended tailwind-merge resolution', () => {
  it('includes all custom theme scales generated from theme.css', () => {
    expect(twMergeTheme.text).toContain('2xs')
    expect(twMergeTheme.radius).toContain('shape-2xl')
    expect(twMergeTheme.shadow).toContain('elevation-0')
    expect(twMergeTheme.shadow).toContain('elevation-24')
    expect(twMergeTheme.shadow).not.toContain('key-umbra-opacity')
    expect(twMergeTheme.ease).toEqual(['standard', 'ripple', 'material-standard', 'snappy'])
  })

  it('merges rounded-shape-* tokens with standard rounded utilities', () => {
    expect(cn('rounded-shape-md', 'rounded-none')).toBe('rounded-none')
    expect(cn('rounded-shape-xs', 'rounded-full')).toBe('rounded-full')
    expect(cn('rounded-none', 'rounded-shape-xl')).toBe('rounded-shape-xl')
    expect(cn('rounded-shape-2xl', 'rounded-shape-md')).toBe('rounded-shape-md')
  })

  it('keeps Tailwind font-size and text color utilities distinct', () => {
    expect(cn('text-2xs', 'text-primary')).toBe('text-2xs text-primary')
    expect(cn('text-2xs', 'text-on-surface-variant')).toBe('text-2xs text-on-surface-variant')
    expect(cn('text-2xs', 'text-sm')).toBe('text-sm')
  })

  it('resolves all custom ease-* scale conflicts properly', () => {
    expect(cn('ease-standard', 'ease-linear')).toBe('ease-linear')
    expect(cn('ease-ripple', 'ease-standard')).toBe('ease-standard')
    expect(cn('ease-material-standard', 'ease-snappy')).toBe('ease-snappy')
  })

  it('resolves shadow-elevation-* conflicts properly', () => {
    expect(cn('shadow-elevation-2', 'shadow-elevation-8')).toBe('shadow-elevation-8')
    expect(cn('shadow-elevation-4', 'shadow-none')).toBe('shadow-none')
  })

  it('resolves bg-scrim conflicts with other background colors', () => {
    expect(cn('bg-scrim', 'bg-transparent')).toBe('bg-transparent')
  })
})
