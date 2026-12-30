import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vite-plus/test'
import { cn } from '../utils/cn'
import { md3DarkTokens, md3LightTokens } from './index'

function parseCssBlockVars(css: string, selectorHeader: string): Record<string, string> {
  const escaped = selectorHeader.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = css.match(new RegExp(`(?:^|\\n)${escaped}\\s*\\{([\\s\\S]*?)\\n\\}`))
  if (!match) {
    throw new Error(`CSS block not found: ${selectorHeader}`)
  }

  const body = match[1].replace(/\/\*[\s\S]*?\*\//g, '')
  const vars: Record<string, string> = {}
  const declRe = /(--[a-z0-9-]+)\s*:\s*([^;]+);/g
  let declMatch = declRe.exec(body)
  while (declMatch !== null) {
    vars[declMatch[1]] = declMatch[2]
      .replace(/\s+/g, ' ')
      .replace(/\(\s+/g, '(')
      .replace(/\s+\)/g, ')')
      .trim()
    declMatch = declRe.exec(body)
  }
  return vars
}

describe('Design tokens & theme.css parity', () => {
  const themeCssPath = path.resolve(import.meta.dirname, '../styles/theme.css')
  const themeCss = fs.readFileSync(themeCssPath, 'utf8')
  const invariantVars = parseCssBlockVars(themeCss, ':root')
  const lightVars = parseCssBlockVars(themeCss, ":root,\n[data-theme='light']")
  const darkVars = parseCssBlockVars(themeCss, "[data-theme='dark'],\n.dark")

  it('keeps md3LightTokens 1:1 synced with theme.css', () => {
    const expected = { ...invariantVars, ...lightVars }
    expect(md3LightTokens).toEqual(expected)
  })

  it('keeps md3DarkTokens 1:1 synced with theme.css', () => {
    const expected = { ...invariantVars, ...darkVars }
    expect(md3DarkTokens).toEqual(expected)
  })

  it('defines matching keys across light and dark themes', () => {
    expect(Object.keys(lightVars).sort()).toEqual(Object.keys(darkVars).sort())
  })
})

describe('cn() extended tailwind-merge resolution', () => {
  it('merges rounded-shape-* tokens with standard rounded utilities', () => {
    expect(cn('rounded-shape-md', 'rounded-none')).toBe('rounded-none')
    expect(cn('rounded-shape-xs', 'rounded-full')).toBe('rounded-full')
    expect(cn('rounded-none', 'rounded-shape-xl')).toBe('rounded-shape-xl')
  })

  it('keeps text-md and text color utilities distinct', () => {
    expect(cn('text-md', 'text-primary')).toBe('text-md text-primary')
    expect(cn('text-var-xs', 'text-on-surface-variant')).toBe('text-var-xs text-on-surface-variant')
    expect(cn('text-md', 'text-sm')).toBe('text-sm')
  })

  it('resolves ease-standard and ease-ripple conflicts properly', () => {
    expect(cn('ease-standard', 'ease-linear')).toBe('ease-linear')
    expect(cn('ease-ripple', 'ease-standard')).toBe('ease-standard')
  })

  it('resolves bg-scrim conflicts with other background colors', () => {
    expect(cn('bg-scrim', 'bg-transparent')).toBe('bg-transparent')
  })
})
