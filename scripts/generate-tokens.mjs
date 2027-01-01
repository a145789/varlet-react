import fs from 'node:fs'
import path from 'node:path'
import { buildTokenMaps, loadThemeModel } from './lib/theme-model.mjs'

const repoRoot = path.resolve(import.meta.dirname, '..')
const themeCssPath = path.join(repoRoot, 'packages/varlet-react/src/styles/theme.css')
const tokensTsPath = path.join(repoRoot, 'packages/varlet-react/src/tokens/tokens.ts')
const checkOnly = process.argv.includes('--check')

const model = loadThemeModel(themeCssPath)
const { light, dark } = buildTokenMaps(model)
const globalNames = [
  ...new Set([...model.baseVars.keys(), ...model.lightColors.keys(), ...model.darkColors.keys()]),
].sort()
const componentNames = [
  ...new Set([...model.legacyLight.keys(), ...model.legacyDark.keys()]),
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

const output = `// AUTO-GENERATED from packages/varlet-react/src/styles/theme.css.
// Do not edit manually. Run \`node scripts/generate-tokens.mjs\`.

${renderUnion('VarletGlobalTokenName', globalNames)}

${renderUnion('VarletComponentTokenName', componentNames)}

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

if (checkOnly) {
  const current = fs.existsSync(tokensTsPath) ? fs.readFileSync(tokensTsPath, 'utf8') : ''
  if (current !== output) {
    console.error(
      'tokens.ts is out of sync with theme.css. Run `node scripts/generate-tokens.mjs`.',
    )
    process.exit(1)
  }
  console.log(`Generated tokens are in sync: ${light.size} light tokens, ${dark.size} dark tokens.`)
  process.exit(0)
}

fs.writeFileSync(tokensTsPath, output, 'utf8')
console.log(`Generated tokens.ts: ${light.size} light tokens, ${dark.size} dark tokens.`)
