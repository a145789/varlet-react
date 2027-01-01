import fs from 'node:fs'
import path from 'node:path'
import { detectReactFeatureFlags, listReactSourceFiles } from './lib/react-parity.mjs'

const repoRoot = path.resolve(import.meta.dirname, '..')
const srcRoot = path.join(repoRoot, 'packages/varlet-react/src')
const reactComponentsRoot = path.join(srcRoot, 'components')
const specsVueRoot = path.join(repoRoot, 'specs/vue')
const themeCssPath = path.join(srcRoot, 'styles/theme.css')
const tokensTsPath = path.join(srcRoot, 'tokens/tokens.ts')
const deviationsPath = path.join(repoRoot, 'specs/deviations.json')
const migratedPath = path.join(repoRoot, 'specs/parity-migrated.json')

const ALLOWED_DEVIATION_KINDS = new Set([
  'token-value',
  'token-missing',
  'flag',
  'utility',
  'transition',
])

const CSS_VAR_REFERENCE_RE =
  /var\(\s*(--[a-z0-9-]+)|(?<![A-Za-z0-9_])\((?:(?:[a-z-]+):)?(--[a-z0-9-]+)\)/g

const TRANSITION_DEFAULT_PROPERTIES = [
  'color',
  'background-color',
  'border-color',
  'outline-color',
  'text-decoration-color',
  'fill',
  'stroke',
  'opacity',
  'box-shadow',
  'transform',
  'translate',
  'scale',
  'rotate',
  'filter',
  'backdrop-filter',
]

const TRANSITION_PROPERTY_GROUPS = {
  colors: [
    'color',
    'background-color',
    'border-color',
    'outline-color',
    'text-decoration-color',
    'fill',
    'stroke',
  ],
  opacity: ['opacity'],
  shadow: ['box-shadow'],
  transform: ['transform', 'translate', 'scale', 'rotate'],
  all: ['all'],
  none: [],
}

function relPath(filePath) {
  return path.relative(repoRoot, filePath).replace(/\\/g, '/')
}

function normalizeWhitespace(value) {
  return value.replace(/\s+/g, ' ').trim()
}

function getLineNumber(text, index) {
  let line = 1
  for (let i = 0; i < index; i += 1) {
    if (text[i] === '\n') {
      line += 1
    }
  }
  return line
}

function parseCssBlockVars(css, selectorHeader) {
  const normalizedCss = css.replace(/\r\n/g, '\n')
  const escaped = selectorHeader.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = normalizedCss.match(new RegExp(`(?:^|\\n)${escaped}\\s*\\{([\\s\\S]*?)\\n\\}`))
  if (!match) {
    throw new Error(`CSS block not found in theme.css: ${selectorHeader}`)
  }
  const body = match[1].replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '))
  const values = new Map()
  const lines = new Map()
  const bodyStart = match.index + match[0].indexOf('{') + 1
  for (const declaration of body.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    values.set(declaration[1], normalizeWhitespace(declaration[2]))
    lines.set(declaration[1], getLineNumber(normalizedCss, bodyStart + declaration.index))
  }
  return { values, lines }
}

function parseTokensTsObject(source, constName) {
  const re = new RegExp(`export const ${constName}[^=]*=\\s*\\{([\\s\\S]*?)\\n\\}`)
  const match = source.match(re)
  if (!match) {
    throw new Error(`Exported object not found in tokens.ts: ${constName}`)
  }
  const map = new Map()
  const body = match[1]
  if (body.includes('...INVARIANT_TOKENS')) {
    const invariantMatch = source.match(/const INVARIANT_TOKENS\s*=\s*\{([\s\S]*?)\n\}\s*as const/)
    if (!invariantMatch) {
      throw new Error('INVARIANT_TOKENS block not found in tokens.ts')
    }
    for (const pair of invariantMatch[1].matchAll(/'(--[a-z0-9-]+)'\s*:\s*'([^']*)'/g)) {
      map.set(pair[1], pair[2])
    }
  }
  for (const pair of body.matchAll(/'(--[a-z0-9-]+)'\s*:\s*'([^']*)'/g)) {
    map.set(pair[1], pair[2])
  }
  return map
}

function walkFiles(dir, predicate) {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, predicate))
    } else if (entry.isFile() && predicate(full)) {
      results.push(full)
    }
  }
  return results.sort()
}

function stripCommentsPreservingLines(source) {
  let result = ''
  let i = 0
  let inString = null

  while (i < source.length) {
    const ch = source[i]
    const next = source[i + 1]

    if (inString) {
      result += ch
      if (ch === '\\' && next !== undefined) {
        result += next
        i += 2
        continue
      }
      if (ch === inString) {
        inString = null
      }
      i += 1
      continue
    }

    if (ch === '"' || ch === "'" || ch === '`') {
      inString = ch
      result += ch
      i += 1
      continue
    }

    if (ch === '/' && next === '*') {
      const end = source.indexOf('*/', i + 2)
      if (end === -1) {
        break
      }
      result += source.slice(i, end + 2).replace(/[^\n]/g, ' ')
      i = end + 2
      continue
    }

    if (ch === '/' && next === '/') {
      const prev = i > 0 ? source[i - 1] : ''
      if (prev !== ':') {
        const end = source.indexOf('\n', i + 2)
        if (end === -1) {
          break
        }
        i = end
        continue
      }
    }

    result += ch
    i += 1
  }

  return result
}

function loadDeviations() {
  if (!fs.existsSync(deviationsPath)) {
    return []
  }
  let entries
  try {
    entries = JSON.parse(fs.readFileSync(deviationsPath, 'utf8'))
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error)
    console.error(`Unable to parse ${relPath(deviationsPath)}: ${detail}`)
    process.exit(1)
  }
  if (!Array.isArray(entries)) {
    console.error(`${relPath(deviationsPath)} must contain an array of deviation entries`)
    process.exit(1)
  }
  for (const [index, entry] of entries.entries()) {
    const valid =
      entry &&
      typeof entry === 'object' &&
      typeof entry.id === 'string' &&
      entry.id.trim().length > 0 &&
      typeof entry.slug === 'string' &&
      entry.slug.trim().length > 0 &&
      ALLOWED_DEVIATION_KINDS.has(entry.kind) &&
      typeof entry.key === 'string' &&
      entry.key.trim().length > 0 &&
      typeof entry.reason === 'string' &&
      entry.reason.trim().length > 0
    if (!valid) {
      console.error(`${relPath(deviationsPath)} entry ${index} is invalid`)
      process.exit(1)
    }
  }
  return entries
}

function loadMigratedSlugs() {
  if (!fs.existsSync(migratedPath)) {
    return new Set()
  }
  let entries
  try {
    entries = JSON.parse(fs.readFileSync(migratedPath, 'utf8'))
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error)
    console.error(`Unable to parse ${relPath(migratedPath)}: ${detail}`)
    process.exit(1)
  }
  if (!Array.isArray(entries) || entries.some((slug) => typeof slug !== 'string')) {
    console.error(`${relPath(migratedPath)} must contain an array of component slugs`)
    process.exit(1)
  }
  return new Set(entries)
}

function collectReferencedVars() {
  const referenced = new Set()
  const files = walkFiles(
    srcRoot,
    (file) =>
      !file.includes('.test.') &&
      !file.includes('.spec.') &&
      /\.(tsx?|css)$/.test(file) &&
      file !== themeCssPath &&
      file !== tokensTsPath,
  )
  for (const file of files) {
    const clean = stripCommentsPreservingLines(fs.readFileSync(file, 'utf8'))
    for (const match of clean.matchAll(/\bgetPropertyValue\(\s*['"](--[a-z0-9-]+)['"]/g)) {
      referenced.add(match[1])
    }
    for (const match of clean.matchAll(CSS_VAR_REFERENCE_RE)) {
      referenced.add(match[1] ?? match[2])
    }
  }
  return referenced
}

function normalizeDuration(rawValue) {
  const value = rawValue.trim().replace(/_/g, ' ')
  const seconds = value.match(/^(\d*\.?\d+)s$/)
  if (seconds) {
    return `${Number(seconds[1]) * 1000}ms`
  }
  const milliseconds = value.match(/^(\d*\.?\d+)ms$/)
  if (milliseconds) {
    return `${Number(milliseconds[1])}ms`
  }
  return value
}

function compareDurations(a, b) {
  const aMs = /^\d*\.?\d+ms$/.test(a) ? Number.parseFloat(a) : Number.POSITIVE_INFINITY
  const bMs = /^\d*\.?\d+ms$/.test(b) ? Number.parseFloat(b) : Number.POSITIVE_INFINITY
  return aMs - bMs || a.localeCompare(b)
}

function extractVueTransitions(spec) {
  const properties = new Set()
  const durations = new Set()
  for (const transition of spec.transitions ?? []) {
    if (transition.property && transition.property !== '-') {
      for (const property of transition.property.split(',')) {
        const trimmed = property.trim()
        if (trimmed) {
          properties.add(trimmed)
        }
      }
    }
    if (transition.duration && transition.duration !== '-') {
      durations.add(normalizeDuration(transition.duration))
    }
  }
  return { properties, durations }
}

function extractReactTransitions(files) {
  const properties = new Set()
  const durations = new Set()
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8')
    for (const match of content.matchAll(/(?<![A-Za-z0-9_-])transition-\[([^\]]+)\]/g)) {
      for (const property of match[1].split(',')) {
        const trimmed = property.trim().replace(/_/g, ' ')
        if (trimmed) {
          properties.add(trimmed)
        }
      }
    }
    for (const match of content.matchAll(
      /(?<![A-Za-z0-9_-])transition-(colors|opacity|shadow|transform|all|none)(?![A-Za-z0-9_-])/g,
    )) {
      for (const property of TRANSITION_PROPERTY_GROUPS[match[1]]) {
        properties.add(property)
      }
    }
    if (/(?<![A-Za-z0-9_-])transition(?![A-Za-z0-9_-])/.test(content)) {
      for (const property of TRANSITION_DEFAULT_PROPERTIES) {
        properties.add(property)
      }
    }
    for (const match of content.matchAll(/(?<![A-Za-z0-9_-])duration-(\d+)(?![A-Za-z0-9_-])/g)) {
      durations.add(`${match[1]}ms`)
    }
    for (const match of content.matchAll(/(?<![A-Za-z0-9_-])duration-\[([^\]]+)\]/g)) {
      durations.add(normalizeDuration(match[1]))
    }
  }
  return { properties, durations }
}

const violations = []
const warnings = []
const deviations = loadDeviations()
const migratedSlugs = loadMigratedSlugs()

function isSuppressed(kind, slug, keys) {
  const candidates = Array.isArray(keys) ? keys : [keys]
  return deviations.some(
    (entry) =>
      entry.kind === kind &&
      (entry.slug === slug || entry.slug === '*') &&
      (entry.key === '*' || candidates.includes(entry.key)),
  )
}

function addViolation(kind, file, line, slug, keys, message) {
  if (isSuppressed(kind, slug, keys)) {
    return
  }
  violations.push({ kind, file, line, message })
}

function addWarning(file, message) {
  warnings.push({ file, message })
}

function snapshotTokenNames(spec) {
  const names = new Set()
  for (const tokens of [spec.lessRootTokens, spec.md3LightTokens, spec.md3DarkTokens]) {
    for (const name of Object.keys(tokens ?? {})) {
      names.add(name)
    }
  }
  return names
}

const themeCss = fs.readFileSync(themeCssPath, 'utf8')
const themeLightBlock = parseCssBlockVars(themeCss, ":root,\n[data-theme='light']")
const themeDarkBlock = parseCssBlockVars(themeCss, "[data-theme='dark'],\n.dark")
const tokensSource = fs.readFileSync(tokensTsPath, 'utf8')
const tsLight = parseTokensTsObject(tokensSource, 'md3LightTokens')
const tsDark = parseTokensTsObject(tokensSource, 'md3DarkTokens')
const relTheme = relPath(themeCssPath)
const relTokens = relPath(tokensTsPath)

const snapshotFiles = fs.existsSync(specsVueRoot)
  ? fs
      .readdirSync(specsVueRoot, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith('.json'))
      .map((entry) => entry.name)
      .sort()
  : []

const mirroredTokenNames = new Set()
let checkedComponents = 0

for (const fileName of snapshotFiles) {
  const slug = fileName.slice(0, -'.json'.length)
  const componentDir = path.join(reactComponentsRoot, slug)
  if (!fs.existsSync(componentDir) || !fs.statSync(componentDir).isDirectory()) {
    continue
  }

  const spec = JSON.parse(fs.readFileSync(path.join(specsVueRoot, fileName), 'utf8'))
  checkedComponents += 1
  const reactFiles = listReactSourceFiles(componentDir)
  const reactFlags = detectReactFeatureFlags(reactFiles)
  const resolvedLight = { ...spec.lessRootTokens, ...spec.md3LightTokens }
  const resolvedDark = { ...resolvedLight, ...spec.md3DarkTokens }
  for (const token of snapshotTokenNames(spec)) {
    mirroredTokenNames.add(token)
  }

  for (const [side, resolved, themeBlock] of [
    ['light', resolvedLight, themeLightBlock],
    ['dark', resolvedDark, themeDarkBlock],
  ]) {
    for (const [token, vueValue] of Object.entries(resolved)) {
      if (!themeBlock.values.has(token)) {
        continue
      }
      const expected = normalizeWhitespace(vueValue)
      const actual = normalizeWhitespace(themeBlock.values.get(token))
      if (expected !== actual) {
        addViolation(
          'token-value',
          relTheme,
          themeBlock.lines.get(token) ?? 1,
          slug,
          token,
          `${slug} (${side}) ${token}: Vue "${expected}", React "${actual}"`,
        )
      }
    }
  }

  if (migratedSlugs.has(slug)) {
    const resolvedTokens = new Set([...Object.keys(resolvedLight), ...Object.keys(resolvedDark)])
    for (const token of resolvedTokens) {
      for (const [label, hasToken, file] of [
        ['light theme.css', themeLightBlock.values.has(token), relTheme],
        ['dark theme.css', themeDarkBlock.values.has(token), relTheme],
        ['md3LightTokens', tsLight.has(token), relTokens],
        ['md3DarkTokens', tsDark.has(token), relTokens],
      ]) {
        if (!hasToken) {
          addViolation(
            'token-missing',
            file,
            1,
            slug,
            token,
            `${slug} ${token} from specs/vue/${fileName} is missing in ${label}`,
          )
        }
      }
    }
  }

  if (spec.flags?.ripple && !reactFlags.hasRipple) {
    addViolation(
      'flag',
      relPath(componentDir),
      1,
      slug,
      'ripple',
      `${slug}: Vue ripple=true but React does not use useRipple/<Ripple>`,
    )
  }
  if (spec.flags?.hoverOverlay && !reactFlags.hasHoverOverlay) {
    addViolation(
      'flag',
      relPath(componentDir),
      1,
      slug,
      'hoverOverlay',
      `${slug}: Vue hoverOverlay=true but React does not use the canonical hover state layer`,
    )
  }
  for (const elevation of spec.flags?.elevation ?? []) {
    const match = elevation.match(/(\d+)$/)
    if (!match) {
      continue
    }
    const level = match[1]
    if (!reactFlags.elevationLevels.includes(level)) {
      const reactClass = `var-elevation-${level}`
      addViolation(
        'flag',
        relPath(componentDir),
        1,
        slug,
        [`elevation:${level}`, 'elevation', elevation, reactClass],
        `${slug}: Vue elevation ${elevation} requires ${reactClass}, but React uses ${reactFlags.elevationLevels.length > 0 ? reactFlags.elevationLevels.map((item) => `var-elevation-${item}`).join(', ') : 'none'}`,
      )
    }
  }

  const vueTransitions = extractVueTransitions(spec)
  const reactTransitions = extractReactTransitions(reactFiles)
  const missingInReactProperties = [...vueTransitions.properties]
    .filter((property) => !reactTransitions.properties.has(property))
    .sort()
  const missingInVueProperties = [...reactTransitions.properties]
    .filter((property) => !vueTransitions.properties.has(property))
    .sort()
  const missingInReactDurations = [...vueTransitions.durations]
    .filter((duration) => !reactTransitions.durations.has(duration))
    .sort(compareDurations)
  const missingInVueDurations = [...reactTransitions.durations]
    .filter((duration) => !vueTransitions.durations.has(duration))
    .sort(compareDurations)

  const transitionParts = []
  if (missingInReactProperties.length > 0) {
    transitionParts.push(`Vue-only properties: ${missingInReactProperties.join(', ')}`)
  }
  if (missingInVueProperties.length > 0) {
    transitionParts.push(`React-only properties: ${missingInVueProperties.join(', ')}`)
  }
  if (missingInReactDurations.length > 0) {
    transitionParts.push(`Vue-only durations: ${missingInReactDurations.join(', ')}`)
  }
  if (missingInVueDurations.length > 0) {
    transitionParts.push(`React-only durations: ${missingInVueDurations.join(', ')}`)
  }
  if (transitionParts.length > 0) {
    addWarning(`specs/vue/${fileName}`, `${slug}: ${transitionParts.join('; ')}`)
  }
}

const referencedVars = collectReferencedVars()
for (const token of [...themeLightBlock.values.keys()].sort()) {
  if (token.startsWith('--color-') || token.startsWith('--hsl-') || token === '--color-scheme') {
    continue
  }
  if (mirroredTokenNames.has(token) && !referencedVars.has(token)) {
    addWarning(
      relTheme,
      `Mirrored Tier 2 token is unreferenced in src (customizing it has no effect): ${token}`,
    )
  }
}

for (const warning of warnings) {
  console.warn(`  [warning] ${warning.file} — ${warning.message}`)
}

if (violations.length > 0) {
  console.error(`Vue parity check failed with ${violations.length} violation(s):\n`)
  for (const violation of violations) {
    console.error(
      `  [${violation.kind}] ${violation.file}:${violation.line} — ${violation.message}`,
    )
  }
  process.exit(1)
}

console.log(
  `Vue parity check passed: ${checkedComponents} components, 0 violations, ${warnings.length} warning(s).`,
)
