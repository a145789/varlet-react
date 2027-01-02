import fs from 'node:fs'
import path from 'node:path'
import { buildTokenMaps, loadThemeModel, renderTwMergeThemeTs } from './lib/theme-model.mjs'

const repoRoot = path.resolve(import.meta.dirname, '..')
const themeCssPath = path.join(repoRoot, 'packages/varlet-react/src/styles/theme.css')
const tokensTsPath = path.join(repoRoot, 'packages/varlet-react/src/tokens/tokens.ts')
const twMergeThemePath = path.join(
  repoRoot,
  'packages/varlet-react/src/utils/tw-merge-theme.generated.ts',
)
const checkOnly = process.argv.includes('--check')

const model = loadThemeModel(themeCssPath)
const { light, dark } = buildTokenMaps(model)
const globalNames = [
  ...new Set([...model.baseVars.keys(), ...model.lightColors.keys(), ...model.darkColors.keys()]),
].sort()

function quote(value) {
  return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`
}

function renderUnion(name, keys) {
  if (keys.length === 0) {
    return `export type ${name} = never`
  }
  const singleLine = `export type ${name} = ${keys.map(quote).join(' | ')}`
  if (singleLine.length <= 100) {
    return singleLine
  }
  return [`export type ${name} =`, ...keys.map((key) => `  | ${quote(key)}`)].join('\n')
}

function renderObject(name, map) {
  const entries = [...map.entries()].sort(([a], [b]) => a.localeCompare(b))
  const lines = entries.map(([key, value]) => {
    const declaration = `  ${quote(key)}: ${quote(value)},`
    return declaration.length > 100 ? `  ${quote(key)}:\n    ${quote(value)},` : declaration
  })
  return `export const ${name}: Readonly<Record<VarletTokenName, string>> = {\n${lines.join('\n')}\n}`
}

const tokensOutput = `// AUTO-GENERATED from packages/varlet-react/src/styles/theme.css.
// Do not edit manually. Run \`node scripts/generate-tokens.mjs\`.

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

const twMergeThemeOutput = renderTwMergeThemeTs(model)

function readNormalized(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n') : ''
}

if (checkOnly) {
  const outOfSync = []
  if (readNormalized(tokensTsPath) !== tokensOutput) {
    outOfSync.push('packages/varlet-react/src/tokens/tokens.ts')
  }
  if (readNormalized(twMergeThemePath) !== twMergeThemeOutput) {
    outOfSync.push('packages/varlet-react/src/utils/tw-merge-theme.generated.ts')
  }
  if (outOfSync.length > 0) {
    console.error(
      `Generated token artifacts are out of sync with theme.css: ${outOfSync.join(', ')}. Run \`node scripts/generate-tokens.mjs\`.`,
    )
    process.exit(1)
  }
  console.log(
    `Generated tokens and tw-merge theme are in sync: ${light.size} light tokens, ${dark.size} dark tokens.`,
  )
  process.exit(0)
}

fs.writeFileSync(tokensTsPath, tokensOutput, 'utf8')
fs.writeFileSync(twMergeThemePath, twMergeThemeOutput, 'utf8')
console.log(
  `Generated tokens.ts and tw-merge-theme.generated.ts: ${light.size} light tokens, ${dark.size} dark tokens.`,
)
