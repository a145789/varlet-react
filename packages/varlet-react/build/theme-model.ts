import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export interface ThemeModel {
  readonly baseVars: Map<string, string>
  readonly lightColors: Map<string, string>
  readonly darkColors: Map<string, string>
}

export interface TokenMaps {
  readonly light: Map<string, string>
  readonly dark: Map<string, string>
}

export interface TwMergeThemeExtension {
  readonly text: readonly string[]
  readonly radius: readonly string[]
  readonly shadow: readonly string[]
  readonly ease: readonly string[]
}

export type TwMergeThemeScales = TwMergeThemeExtension

export interface SyncTokensOptions {
  readonly packageRoot?: string
  readonly checkOnly?: boolean
}

export interface SyncTokensResult {
  readonly inSync: boolean
  readonly outOfSync: readonly string[]
  readonly lightCount: number
  readonly darkCount: number
  readonly updated: readonly string[]
}

export const DARK_THEME_SELECTOR: string = "[data-theme='dark'], .dark"
export const NESTED_LIGHT_THEME_SELECTOR: string =
  ":where([data-theme='dark'], .dark) [data-theme='light']"

export function normalizeCssValue(value: string): string {
  return value.replace(/\s+/g, ' ').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').trim()
}

function stripCssComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, '')
}

function extractAtRuleBlocks(css: string, pattern: RegExp): string[] {
  const blocks: string[] = []
  for (const match of css.matchAll(pattern)) {
    let index = match.index + match[0].length
    while (index < css.length && /\s/.test(css[index] ?? '')) {
      index += 1
    }
    if (css[index] !== '{') {
      continue
    }

    let depth = 0
    let quote: string | null = null
    for (let cursor = index; cursor < css.length; cursor += 1) {
      const char = css[cursor]
      if (quote) {
        if (char === '\\') {
          cursor += 1
        } else if (char === quote) {
          quote = null
        }
        continue
      }
      if (char === '"' || char === "'") {
        quote = char
      } else if (char === '{') {
        depth += 1
      } else if (char === '}') {
        depth -= 1
        if (depth === 0) {
          blocks.push(css.slice(index + 1, cursor))
          break
        }
      }
    }
  }
  return blocks
}

function parseDeclarations(body: string): Map<string, string> {
  const values = new Map<string, string>()
  for (const match of body.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    values.set(match[1], normalizeCssValue(match[2]))
  }
  return values
}

export function parseThemeModel(source: string): ThemeModel {
  const css = stripCssComments(source.replace(/\r\n/g, '\n'))
  const themeBlocks = extractAtRuleBlocks(css, /@theme\s*/g)
  if (themeBlocks.length !== 1) {
    throw new Error(`Expected exactly one @theme block, found ${themeBlocks.length}`)
  }

  const baseVars = parseDeclarations(themeBlocks[0])
  const lightColors = new Map<string, string>()
  const darkColors = new Map<string, string>()

  for (const layerBody of extractAtRuleBlocks(css, /@layer\s+base\s*/g)) {
    for (const rule of layerBody.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const selector = rule[1].replace(/\s+/g, ' ').trim()
      const vars = parseDeclarations(rule[2])
      if (vars.size === 0) {
        continue
      }
      if (selector === NESTED_LIGHT_THEME_SELECTOR) {
        for (const [key, value] of vars) {
          lightColors.set(key, value)
        }
      } else if (selector === DARK_THEME_SELECTOR) {
        for (const [key, value] of vars) {
          darkColors.set(key, value)
        }
      } else {
        throw new Error(`Unrecognized theme selector in @layer base: ${selector}`)
      }
    }
  }

  return { baseVars, lightColors, darkColors }
}

export function buildTokenMaps(model: ThemeModel): TokenMaps {
  const light = new Map([...model.baseVars, ...model.lightColors])
  const dark = new Map([...model.baseVars, ...model.darkColors])
  return { light, dark }
}

export function extractTwMergeTheme(model: ThemeModel): TwMergeThemeExtension {
  const text: string[] = []
  const radius: string[] = []
  const shadow: string[] = []
  const ease: string[] = []

  for (const key of model.baseVars.keys()) {
    if (key.startsWith('--text-')) {
      text.push(key.slice('--text-'.length))
    } else if (key.startsWith('--radius-')) {
      radius.push(key.slice('--radius-'.length))
    } else if (key.startsWith('--shadow-') && !key.startsWith('--shadow-key-')) {
      shadow.push(key.slice('--shadow-'.length))
    } else if (key.startsWith('--ease-')) {
      ease.push(key.slice('--ease-'.length))
    }
  }

  return { text, radius, shadow, ease }
}

function quote(value: string): string {
  return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`
}

function renderScaleProperty(name: string, values: readonly string[]): string {
  const singleLine = `  ${name}: [${values.map(quote).join(', ')}],`
  if (singleLine.length <= 100) {
    return singleLine
  }
  return [`  ${name}: [`, ...values.map((value) => `    ${quote(value)},`), '  ],'].join('\n')
}

export function renderTwMergeThemeTs(model: ThemeModel): string {
  const scales = extractTwMergeTheme(model)
  return `// AUTO-GENERATED from packages/varlet-react/src/styles/theme.css.
// Do not edit manually. Run \`vp run generate:tokens\`.

export interface TwMergeThemeExtension {
  readonly text: readonly string[]
  readonly radius: readonly string[]
  readonly shadow: readonly string[]
  readonly ease: readonly string[]
}

export const twMergeTheme: TwMergeThemeExtension = {
${renderScaleProperty('text', scales.text)}
${renderScaleProperty('radius', scales.radius)}
${renderScaleProperty('shadow', scales.shadow)}
${renderScaleProperty('ease', scales.ease)}
}
`
}

export function loadThemeModel(themeCssPath: string): ThemeModel {
  return parseThemeModel(fs.readFileSync(themeCssPath, 'utf8'))
}

function renderUnion(name: string, keys: readonly string[]): string {
  if (keys.length === 0) {
    return `export type ${name} = never`
  }
  const singleLine = `export type ${name} = ${keys.map(quote).join(' | ')}`
  if (singleLine.length <= 100) {
    return singleLine
  }
  return [`export type ${name} =`, ...keys.map((key) => `  | ${quote(key)}`)].join('\n')
}

function renderObject(name: string, map: Map<string, string>): string {
  const entries = [...map.entries()].sort(([a], [b]) => a.localeCompare(b))
  const lines = entries.map(([key, value]) => {
    const declaration = `  ${quote(key)}: ${quote(value)},`
    return declaration.length > 100 ? `  ${quote(key)}:\n    ${quote(value)},` : declaration
  })
  return `export const ${name}: Readonly<Record<VarletTokenName, string>> = {\n${lines.join('\n')}\n}`
}

export function renderTokensTs(model: ThemeModel): string {
  const { light, dark } = buildTokenMaps(model)
  const globalNames = [
    ...new Set([...model.baseVars.keys(), ...model.lightColors.keys(), ...model.darkColors.keys()]),
  ].sort()

  return `// AUTO-GENERATED from packages/varlet-react/src/styles/theme.css.
// Do not edit manually. Run \`vp run generate:tokens\`.

${renderUnion('VarletGlobalTokenName', globalNames)}

export type VarletComponentTokenName = never

export type VarletTokenName = VarletGlobalTokenName | VarletComponentTokenName

/**
 * Complete Material Design 3 Light token map generated from \`src/styles/theme.css\`.
 */
${renderObject('md3LightTokens', light)}

/**
 * Complete Material Design 3 Dark token map generated from \`src/styles/theme.css\`.
 */
${renderObject('md3DarkTokens', dark)}
`
}

function readNormalized(filePath: string): string {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n') : ''
}

export function syncTokens(options: SyncTokensOptions = {}): SyncTokensResult {
  const packageRoot = options.packageRoot ?? path.resolve(import.meta.dirname, '..')
  const checkOnly = options.checkOnly ?? false
  const themeCssPath = path.join(packageRoot, 'src/styles/theme.css')
  const tokensTsPath = path.join(packageRoot, 'src/tokens/tokens.ts')
  const twMergeThemePath = path.join(packageRoot, 'src/utils/tw-merge-theme.generated.ts')

  const model = loadThemeModel(themeCssPath)
  const { light, dark } = buildTokenMaps(model)
  const tokensOutput = renderTokensTs(model)
  const twMergeThemeOutput = renderTwMergeThemeTs(model)

  const outputs: ReadonlyArray<{
    readonly label: string
    readonly filePath: string
    readonly content: string
  }> = [
    { label: 'src/tokens/tokens.ts', filePath: tokensTsPath, content: tokensOutput },
    {
      label: 'src/utils/tw-merge-theme.generated.ts',
      filePath: twMergeThemePath,
      content: twMergeThemeOutput,
    },
  ]

  const outOfSync: string[] = []
  const updated: string[] = []
  for (const output of outputs) {
    if (readNormalized(output.filePath) !== output.content) {
      outOfSync.push(output.label)
      if (!checkOnly) {
        fs.writeFileSync(output.filePath, output.content, 'utf8')
        updated.push(output.label)
      }
    }
  }

  return {
    inSync: outOfSync.length === 0,
    outOfSync,
    lightCount: light.size,
    darkCount: dark.size,
    updated,
  }
}

const isMain: boolean =
  process.argv[1] !== undefined && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)

if (isMain) {
  if (process.argv.includes('--check')) {
    const result = syncTokens({ checkOnly: true })
    if (!result.inSync) {
      console.error(
        `Generated token artifacts are out of sync with theme.css: ${result.outOfSync.join(', ')}. Run \`vp run generate:tokens\`.`,
      )
      process.exit(1)
    }
    console.log(
      `Generated tokens and tw-merge theme are in sync: ${result.lightCount} light tokens, ${result.darkCount} dark tokens.`,
    )
    process.exit(0)
  }

  const result = syncTokens()
  if (result.updated.length > 0) {
    console.log(
      `Generated tokens.ts and tw-merge-theme.generated.ts: ${result.lightCount} light tokens, ${result.darkCount} dark tokens.`,
    )
  } else {
    console.log(
      `Generated tokens and tw-merge theme are already in sync: ${result.lightCount} light tokens, ${result.darkCount} dark tokens.`,
    )
  }
}
