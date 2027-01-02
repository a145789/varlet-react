// @vitest-environment node
import fs from 'node:fs'
import { createRequire } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { build } from 'vite-plus'
import type { PluginOption } from 'vite-plus'
import { afterEach, describe, expect, it } from 'vite-plus/test'
import { extractVarletImports, varletReact } from './index'

// Compile-time assignability check without coupling src/vite/index.ts to vite types.
const _pluginCheck: PluginOption = varletReact()
void _pluginCheck

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const distEntry = path.join(packageRoot, 'dist', 'index.js')
const require = createRequire(import.meta.url)
const tailwindCssPath = require.resolve('tailwindcss/index.css').replaceAll('\\', '/')
const defaultPackages = new Set(['@clencat/varlet-react'])

const tempDirs: string[] = []

function createTempApp(files: Record<string, string>): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'varlet-vite-test-'))
  tempDirs.push(dir)
  for (const [relPath, content] of Object.entries(files)) {
    const fullPath = path.join(dir, relPath)
    fs.mkdirSync(path.dirname(fullPath), { recursive: true })
    fs.writeFileSync(fullPath, content, 'utf8')
  }
  return dir
}

async function buildAppAndReadCss(root: string, plugins: PluginOption[]): Promise<string> {
  const result = await build({
    root,
    logLevel: 'silent',
    plugins: [
      ...plugins,
      {
        name: 'resolve-varlet-entry-for-test',
        resolveId(id) {
          if (id === '@clencat/varlet-react') {
            return distEntry
          }
          return null
        },
      },
    ],
    build: {
      write: false,
      minify: true,
      lib: undefined,
      rollupOptions: {
        input: path.join(root, 'index.html'),
      },
    },
  })

  const outputs = Array.isArray(result) ? result : [result]
  const cssChunks: string[] = []
  for (const output of outputs) {
    if ('output' in output) {
      for (const item of output.output) {
        if (item.type === 'asset' && item.fileName.endsWith('.css')) {
          cssChunks.push(
            typeof item.source === 'string' ? item.source : new TextDecoder().decode(item.source),
          )
        }
      }
    }
  }
  return cssChunks.join('\n')
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()
    if (dir && fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true })
    }
  }
})

describe('extractVarletImports', () => {
  it('extracts named imports and aliases', () => {
    const result = extractVarletImports(
      `import { Button, Dialog as MyDialog, snackbar } from '@clencat/varlet-react'`,
      defaultPackages,
    )
    expect(result.wildcard).toBe(false)
    expect([...result.symbols].sort()).toEqual(['Button', 'Dialog', 'snackbar'])
  })

  it('skips top-level import type and export type', () => {
    const result = extractVarletImports(
      `
      import type { ButtonProps } from '@clencat/varlet-react'
      export type { DialogProps } from '@clencat/varlet-react'
      `,
      defaultPackages,
    )
    expect(result).toEqual({ symbols: [], wildcard: false })
  })

  it('skips inline type specifiers', () => {
    const result = extractVarletImports(
      `import { type ButtonProps, Button, type DialogOptions as Opts } from '@clencat/varlet-react'`,
      defaultPackages,
    )
    expect(result).toEqual({ symbols: ['Button'], wildcard: false })
  })

  it('supports multi-line imports and ignores comments', () => {
    const result = extractVarletImports(
      `
      // import { Result } from '@clencat/varlet-react'
      /*
        import * as Varlet from '@clencat/varlet-react'
      */
      import {
        Button,
        // ShimmerText is commented out
        type ButtonProps,
        Card as MyCard,
      } from '@clencat/varlet-react'
      `,
      defaultPackages,
    )
    expect(result.wildcard).toBe(false)
    expect([...result.symbols].sort()).toEqual(['Button', 'Card'])
  })

  it('preserves comment-like sequences inside strings', () => {
    const result = extractVarletImports(
      `
      const url = "https://example.com/*"
      import { Button } from '@clencat/varlet-react'
      const tail = "*/"
      `,
      defaultPackages,
    )
    expect(result).toEqual({ symbols: ['Button'], wildcard: false })
  })

  it('extracts export { ... } from statements', () => {
    const result = extractVarletImports(
      `export { Alert, Badge as AppBadge, type AlertProps } from '@clencat/varlet-react'`,
      defaultPackages,
    )
    expect(result.wildcard).toBe(false)
    expect([...result.symbols].sort()).toEqual(['Alert', 'Badge'])
  })

  it('flags namespace and wildcard re-export as wildcard', () => {
    expect(
      extractVarletImports(`import * as Varlet from '@clencat/varlet-react'`, defaultPackages)
        .wildcard,
    ).toBe(true)
    expect(
      extractVarletImports(`export * from '@clencat/varlet-react'`, defaultPackages).wildcard,
    ).toBe(true)
  })

  it('flags default import as wildcard', () => {
    const result = extractVarletImports(
      `import Varlet from '@clencat/varlet-react'`,
      defaultPackages,
    )
    expect(result.wildcard).toBe(true)
  })

  it('supports custom packageName sets', () => {
    const result = extractVarletImports(
      `
      import { Result } from '@clencat/varlet-react'
      import { Button } from 'custom-varlet'
      `,
      new Set(['custom-varlet']),
    )
    expect(result).toEqual({ symbols: ['Button'], wildcard: false })
  })
})

describe('varletReact Vite plugin e2e', () => {
  const baseHtml = `<!doctype html>
<html>
  <head><meta charset="utf-8" /></head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
`

  const buttonAppFiles = {
    'index.html': baseHtml,
    'src/main.js': `
      import './style.css'
      import { Button } from '@clencat/varlet-react'
      console.log(Button)
    `,
    'src/style.css': `@import '${tailwindCssPath}';\n@import '@clencat/varlet-react/styles.css';\n`,
  }

  it('tree-shakes CSS with [varletReact(), tailwindcss()]', async () => {
    const root = createTempApp(buttonAppFiles)
    const css = await buildAppAndReadCss(root, [varletReact(), tailwindcss()])
    const fullRoot = createTempApp(buttonAppFiles)
    const fullCss = await buildAppAndReadCss(fullRoot, [
      varletReact({ mode: 'full' }),
      tailwindcss(),
    ])

    expect(css).toContain('.bg-primary{')
    expect(css).toContain('.var-state-layer{')
    expect(css).toContain('.h-9{')
    expect(css).not.toContain('.var-shimmer-text{')
    expect(css).not.toContain('.var-result-sweep{')
    expect(css.length).toBeLessThan(fullCss.length * 0.4)
  })

  it('tree-shakes CSS with [tailwindcss(), varletReact()]', async () => {
    const root = createTempApp(buttonAppFiles)
    const css = await buildAppAndReadCss(root, [tailwindcss(), varletReact()])

    expect(css).toContain('.bg-primary{')
    expect(css).toContain('.var-state-layer{')
    expect(css).toContain('.h-9{')
    expect(css).not.toContain('.var-shimmer-text{')
    expect(css).not.toContain('.var-result-sweep{')
  })

  it('honors include option for component slugs', async () => {
    const root = createTempApp(buttonAppFiles)
    const css = await buildAppAndReadCss(root, [
      varletReact({ include: ['shimmer-text'] }),
      tailwindcss(),
    ])

    expect(css).toContain('.bg-primary{')
    expect(css).toContain('.var-shimmer-text{')
    expect(css).not.toContain('.var-result-sweep{')
  })

  it('falls back to full CSS on namespace import', async () => {
    const root = createTempApp({
      'index.html': baseHtml,
      'src/main.js': `
        import './style.css'
        import * as Varlet from '@clencat/varlet-react'
        console.log(Varlet.Button)
      `,
      'src/style.css': `@import '${tailwindCssPath}';\n@import '@clencat/varlet-react/styles.css';\n`,
    })
    const css = await buildAppAndReadCss(root, [varletReact(), tailwindcss()])

    expect(css).toContain('.bg-primary{')
    expect(css).toContain('.var-shimmer-text{')
  })
})
