import fs from 'node:fs'
import path from 'node:path'
import { detectReactFeatureFlags, listReactSourceFiles } from './lib/react-parity.mjs'
import {
  build as buildTwValues,
  normalizeValue,
  resolveValue,
  valuesEqual,
} from './lib/tw-resolve.mjs'

const repoRoot = path.resolve(import.meta.dirname, '..')
const reactComponentsRoot = path.join(repoRoot, 'packages/varlet-react/src/components')
const specsVueRoot = path.join(repoRoot, 'specs/vue')
const globalsPath = path.join(specsVueRoot, '_globals.json')
const deviationsPath = path.join(repoRoot, 'specs/deviations.json')
const migratedPath = path.join(repoRoot, 'specs/parity-migrated.json')

const ALLOWED_DEVIATION_KINDS = new Set([
  'token-unported',
  'value',
  'flag',
  'utility',
  'transition',
])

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

// Token suffix → CSS property (checked in order, so longer suffixes win).
const PROPERTY_SUFFIX_MAP = [
  ['-min-height', ['min-height']],
  ['-max-width', ['max-width']],
  ['-line-height', ['line-height']],
  ['-font-size', ['font-size']],
  ['-font-weight', ['font-weight']],
  ['-border-radius', ['border-radius']],
  ['-border-color', ['border-color']],
  ['-text-color', ['color']],
  ['-icon-color', ['color']],
  ['-padding', ['padding']],
  ['-margin', ['margin']],
  ['-height', ['height']],
  ['-width', ['width']],
  ['-gap', ['gap']],
  ['-size', ['width', 'height']],
  ['-opacity', ['opacity']],
  ['-color', ['background-color']],
]

function relPath(filePath) {
  return path.relative(repoRoot, filePath).replace(/\\/g, '/')
}

function parseJsonFile(filePath, label) {
  let text
  try {
    text = fs.readFileSync(filePath, 'utf8')
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error)
    console.error(`Unable to read ${label} (${relPath(filePath)}): ${detail}`)
    process.exit(1)
  }
  try {
    return JSON.parse(text)
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error)
    console.error(`Unable to parse ${label} (${relPath(filePath)}): ${detail}`)
    process.exit(1)
  }
}

function loadDeviations() {
  if (!fs.existsSync(deviationsPath)) {
    return []
  }
  const entries = parseJsonFile(deviationsPath, 'deviation registry')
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
      console.error(
        `${relPath(deviationsPath)} entry ${index} is invalid; expected { id, slug, kind (${[...ALLOWED_DEVIATION_KINDS].join(' | ')}), key, reason }`,
      )
      process.exit(1)
    }
  }
  return entries
}

function loadMigratedSlugs() {
  if (!fs.existsSync(migratedPath)) {
    return new Set()
  }
  const entries = parseJsonFile(migratedPath, 'parity migration list')
  if (!Array.isArray(entries) || entries.some((slug) => typeof slug !== 'string')) {
    console.error(`${relPath(migratedPath)} must contain an array of component slugs`)
    process.exit(1)
  }
  return new Set(entries)
}

function loadGlobals() {
  if (!fs.existsSync(globalsPath)) {
    return null
  }
  return parseJsonFile(globalsPath, 'Vue globals snapshot')
}

function buildVueVarMaps(spec, globals) {
  const globalsLight = {
    ...globals?.lessRootTokens,
    ...globals?.md3LightTokens,
  }
  const globalsDark = { ...globalsLight, ...globals?.md3DarkTokens }
  const componentLight = {
    ...spec.lessRootTokens,
    ...spec.md3LightTokens,
  }
  const componentDark = { ...componentLight, ...spec.md3DarkTokens }
  return {
    light: { ...globalsLight, ...componentLight },
    dark: { ...globalsDark, ...componentDark },
  }
}

function extractStringLiterals(code) {
  const literals = []
  let i = 0
  while (i < code.length) {
    const ch = code[i]
    if (ch !== "'" && ch !== '"' && ch !== '`') {
      i += 1
      continue
    }
    let j = i + 1
    let value = ''
    while (j < code.length) {
      if (code[j] === '\\' && j + 1 < code.length) {
        value += code[j + 1]
        j += 2
        continue
      }
      if (code[j] === ch) {
        break
      }
      value += code[j]
      j += 1
    }
    literals.push(value)
    i = j + 1
  }
  return literals
}

const VUE_COMMENT_RE = /\/\/\s*vue:\s*(.*)$/

function parseAnnotatedLine(rawLine) {
  const match = rawLine.match(VUE_COMMENT_RE)
  if (!match) {
    return null
  }
  const commentStart = match.index
  const annotations = match[1]
    .trim()
    .split(/\s+/)
    .filter((entry) => entry.length > 0)
  if (annotations.length === 0) {
    return null
  }
  const classes = []
  for (const literal of extractStringLiterals(rawLine.slice(0, commentStart))) {
    if (literal.includes('${')) {
      continue
    }
    for (const cls of literal.split(/\s+/)) {
      if (cls.length > 0 && !cls.includes('${')) {
        classes.push(cls)
      }
    }
  }
  return { annotations, classes }
}

function parseAnnotationToken(raw) {
  const atIndex = raw.indexOf('@')
  const token = atIndex === -1 ? raw : raw.slice(0, atIndex)
  const property = atIndex === -1 ? null : raw.slice(atIndex + 1)
  return { raw, token, property }
}

function propertiesForToken(token, explicitProperty) {
  if (explicitProperty) {
    return [explicitProperty]
  }
  for (const [suffix, properties] of PROPERTY_SUFFIX_MAP) {
    if (token.endsWith(suffix)) {
      return properties
    }
  }
  return null
}

function splitValueTokens(value) {
  const parts = []
  let current = ''
  let depth = 0
  for (const ch of value.trim()) {
    if (ch === '(') {
      depth += 1
    } else if (ch === ')') {
      depth = Math.max(0, depth - 1)
    }
    if (/\s/.test(ch) && depth === 0) {
      if (current.length > 0) {
        parts.push(current)
        current = ''
      }
    } else {
      current += ch
    }
  }
  if (current.length > 0) {
    parts.push(current)
  }
  return parts
}

function expandFourSides(base, value) {
  const parts = splitValueTokens(value)
  if (parts.length === 1) {
    const [all] = parts
    return {
      [`${base}-top`]: all,
      [`${base}-right`]: all,
      [`${base}-bottom`]: all,
      [`${base}-left`]: all,
    }
  }
  let top
  let right
  let bottom
  let left
  if (parts.length === 2) {
    ;[top, right] = parts
    bottom = top
    left = right
  } else if (parts.length === 3) {
    ;[top, right, bottom] = parts
    left = right
  } else {
    ;[top, right, bottom, left] = parts
  }
  return {
    [`${base}-top`]: top,
    [`${base}-right`]: right,
    [`${base}-bottom`]: bottom,
    [`${base}-left`]: left,
  }
}

function expectedLonghands(properties, resolvedValue) {
  if (properties.length === 1 && (properties[0] === 'padding' || properties[0] === 'margin')) {
    return expandFourSides(properties[0], resolvedValue)
  }
  const result = {}
  for (const property of properties) {
    result[property] = resolvedValue
  }
  return result
}

function mergeActual(classes, twValues, side) {
  const merged = {}
  for (const cls of classes) {
    // Utilities behind the dark: variant only apply under [data-theme='dark'] / .dark.
    if (side === 'light' && /(?:^|:)dark:/.test(cls)) {
      continue
    }
    const entry = twValues.get(cls)
    if (!entry) {
      continue
    }
    Object.assign(merged, entry[side] ?? {})
  }
  return merged
}

function isZeroLike(value) {
  return /^\s*-?0(?:\.0+)?(?:[a-z%]+)?\s*$/i.test(value)
}

function literalsEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') {
    return false
  }
  if (isZeroLike(a) && isZeroLike(b)) {
    return true
  }
  return valuesEqual(a, b)
}

function parsePx(value) {
  if (typeof value !== 'string') {
    return null
  }
  const match = value.trim().match(/^(-?\d*\.?\d+)px$/)
  return match ? Number(match[1]) : null
}

function isInfiniteRadius(value) {
  return typeof value === 'string' && /infinity/i.test(value)
}

// rounded-full resolves to calc(infinity * 1px). A pill radius is equivalent to any
// Vue radius that is at least as tall as the element it is applied to.
function valueMatches(property, expected, actual, context) {
  if (literalsEqual(expected, actual)) {
    return true
  }
  if (
    property === 'border-radius' &&
    isInfiniteRadius(actual) &&
    context.maxElementHeight !== null
  ) {
    const expectedPx = parsePx(normalizeValue(expected))
    if (expectedPx !== null && expectedPx >= context.maxElementHeight) {
      return true
    }
  }
  return false
}

function isColorProperty(property, ...values) {
  if (
    property === 'color' ||
    property === 'fill' ||
    property === 'stroke' ||
    property.endsWith('-color')
  ) {
    return true
  }
  return values.some(
    (value) =>
      typeof value === 'string' &&
      /(?:#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(|\bcolor-mix\(|\boklch\(|\blab\(|\btransparent\b)/i.test(
        value,
      ),
  )
}

// --- transitions helpers (unchanged from the token-value parity model) ---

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

// --- check state ---

const violations = []
const warnings = []
const deviations = loadDeviations()
const migratedSlugs = loadMigratedSlugs()
const globals = loadGlobals()

if (migratedSlugs.size > 0 && globals === null) {
  console.error(
    `Missing Vue globals snapshot ${relPath(globalsPath)}; run "node scripts/extract-vue-spec.mjs --all --write"`,
  )
  process.exit(1)
}

function isSuppressed(kind, slug, keys) {
  const candidates = Array.isArray(keys) ? keys : [keys]
  return deviations.some(
    (entry) =>
      entry.kind === kind &&
      (entry.slug === slug || entry.slug === '*') &&
      (entry.key === '*' || candidates.includes(entry.key)),
  )
}

function hasDeviationEntry(slug, keys) {
  const candidates = Array.isArray(keys) ? keys : [keys]
  return deviations.some(
    (entry) =>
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

const candidates = new Set()
const slugContexts = []

for (const slug of [...migratedSlugs].sort()) {
  const componentDir = path.join(reactComponentsRoot, slug)
  const specPath = path.join(specsVueRoot, `${slug}.json`)
  if (!fs.existsSync(componentDir) || !fs.statSync(componentDir).isDirectory()) {
    addViolation(
      'missing-component',
      relPath(componentDir),
      1,
      slug,
      [],
      `${slug}: parity-migrated.json lists this slug but the component directory does not exist`,
    )
    continue
  }
  if (!fs.existsSync(specPath)) {
    addViolation(
      'missing-spec',
      relPath(specPath),
      1,
      slug,
      [],
      `${slug}: parity-migrated.json lists this slug but specs/vue/${slug}.json does not exist`,
    )
    continue
  }
  const spec = parseJsonFile(specPath, `Vue spec for ${slug}`)
  const reactFiles = listReactSourceFiles(componentDir).filter(
    (file) => file.endsWith('.styles.ts') || file.endsWith('.tsx'),
  )
  const records = []
  for (const file of reactFiles) {
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/)
    for (let index = 0; index < lines.length; index += 1) {
      const parsed = parseAnnotatedLine(lines[index])
      if (!parsed) {
        continue
      }
      records.push({
        file: relPath(file),
        line: index + 1,
        annotations: parsed.annotations,
        classes: parsed.classes,
      })
      for (const cls of parsed.classes) {
        candidates.add(cls)
      }
    }
  }
  slugContexts.push({ slug, componentDir, reactFiles, spec, records })
}

// One batched Tailwind build for every candidate collected from annotated lines.
const twValues = candidates.size > 0 ? await buildTwValues([...candidates]) : new Map()

let checkedComponents = 0

for (const { slug, componentDir, reactFiles, spec, records } of slugContexts) {
  checkedComponents += 1
  const specTokenNames = snapshotTokenNames(spec)
  const vueVars = buildVueVarMaps(spec, globals ?? {})
  const annotatedTokens = new Set()
  // Largest concrete height implemented anywhere in the migrated component. Used to
  // decide whether a pill radius (rounded-full) is equivalent to the Vue radius value.
  let maxElementHeight = null
  for (const record of records) {
    const height = parsePx(mergeActual(record.classes, twValues, 'light').height)
    if (height !== null && (maxElementHeight === null || height > maxElementHeight)) {
      maxElementHeight = height
    }
  }
  const compareContext = { maxElementHeight }

  for (const record of records) {
    const actualLight = mergeActual(record.classes, twValues, 'light')
    const actualDark = mergeActual(record.classes, twValues, 'dark')

    for (const raw of record.annotations) {
      const { token, property } = parseAnnotationToken(raw)
      const tokenValid = /^--[a-z0-9-]+$/.test(token)
      const propertyValid = property === null || /^[a-z][a-z0-9-]*$/.test(property)
      if (!tokenValid || !propertyValid) {
        addViolation(
          'annotation',
          record.file,
          record.line,
          slug,
          [],
          `${slug}: malformed // vue: annotation "${raw}" (expected --token or --token@property)`,
        )
        continue
      }
      if (!specTokenNames.has(token)) {
        addViolation(
          'unknown-token',
          record.file,
          record.line,
          slug,
          [],
          `${slug}: annotation token ${token} is not in specs/vue/${slug}.json`,
        )
        continue
      }
      annotatedTokens.add(token)

      const properties = propertiesForToken(token, property)
      if (!properties) {
        addViolation(
          'annotation',
          record.file,
          record.line,
          slug,
          [],
          `${slug}: ${token} has no suffix property mapping; annotate it with an explicit @property (for example ${token}@background-color)`,
        )
        continue
      }

      const vueRawLight = vueVars.light[token] ?? vueVars.dark[token]
      const vueRawDark = vueVars.dark[token] ?? vueRawLight
      if (vueRawLight === undefined) {
        addViolation(
          'unknown-token',
          record.file,
          record.line,
          slug,
          [],
          `${slug}: annotation token ${token} cannot be resolved from specs/vue/${slug}.json or _globals.json`,
        )
        continue
      }

      const resolvedLight = resolveValue(vueRawLight, vueVars.light)
      const expectedLight = expectedLonghands(properties, resolvedLight)
      const lightColorCheck = Object.keys(expectedLight).some((prop) =>
        isColorProperty(prop, expectedLight[prop], actualLight[prop]),
      )

      for (const [prop, expected] of Object.entries(expectedLight)) {
        const actual = actualLight[prop]
        if (actual === undefined) {
          if (prop.startsWith('padding-') || prop.startsWith('margin-')) {
            if (!literalsEqual(expected, '0px')) {
              addViolation(
                'value',
                record.file,
                record.line,
                slug,
                [token],
                `${slug} (light) ${token} → ${prop}: Vue "${expected}", React class does not set ${prop} (0px)`,
              )
            }
            continue
          }
          addViolation(
            'value',
            record.file,
            record.line,
            slug,
            [token],
            `${slug} (light) ${token} → ${prop}: Vue "${expected}", React classes on this line do not set ${prop}`,
          )
          continue
        }
        if (!valueMatches(prop, expected, actual, compareContext)) {
          addViolation(
            'value',
            record.file,
            record.line,
            slug,
            [token],
            `${slug} (light) ${token} → ${prop}: Vue "${expected}", React "${actual}"`,
          )
        }
      }

      if (lightColorCheck) {
        const resolvedDark = resolveValue(vueRawDark, vueVars.dark)
        const expectedDark = expectedLonghands(properties, resolvedDark)
        for (const [prop, expected] of Object.entries(expectedDark)) {
          const actual = actualDark[prop]
          if (actual === undefined) {
            if (prop.startsWith('padding-') || prop.startsWith('margin-')) {
              if (!literalsEqual(expected, '0px')) {
                addViolation(
                  'value',
                  record.file,
                  record.line,
                  slug,
                  [token],
                  `${slug} (dark) ${token} → ${prop}: Vue "${expected}", React class does not set ${prop} (0px)`,
                )
              }
              continue
            }
            addViolation(
              'value',
              record.file,
              record.line,
              slug,
              [token],
              `${slug} (dark) ${token} → ${prop}: Vue "${expected}", React classes on this line do not set ${prop}`,
            )
            continue
          }
          if (!valueMatches(prop, expected, actual, compareContext)) {
            addViolation(
              'value',
              record.file,
              record.line,
              slug,
              [token],
              `${slug} (dark) ${token} → ${prop}: Vue "${expected}", React "${actual}"`,
            )
          }
        }
      }
    }
  }

  // Coverage: every resolved Vue token of the slug must be annotated or carry a deviation entry.
  for (const token of [...specTokenNames].sort()) {
    if (annotatedTokens.has(token) || hasDeviationEntry(slug, [token])) {
      continue
    }
    addViolation(
      'coverage',
      `specs/vue/${slug}.json`,
      1,
      slug,
      [token],
      `${slug}: Vue token ${token} is not annotated in any // vue: comment and has no deviation entry`,
    )
  }

  // Flags (error) — same logic as the previous parity model.
  const reactFlags = detectReactFeatureFlags(reactFiles)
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
      const reactClass = `shadow-elevation-${level}`
      addViolation(
        'flag',
        relPath(componentDir),
        1,
        slug,
        [`elevation:${level}`, 'elevation', elevation, reactClass],
        `${slug}: Vue elevation ${elevation} requires ${reactClass}, but React uses ${reactFlags.elevationLevels.length > 0 ? reactFlags.elevationLevels.map((item) => `shadow-elevation-${item}`).join(', ') : 'none'}`,
      )
    }
  }

  // Transitions (warning) — same logic as the previous parity model.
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
    addWarning(`specs/vue/${slug}.json`, `${slug}: ${transitionParts.join('; ')}`)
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
  `Vue parity check passed: ${checkedComponents} migrated component(s), 0 violations, ${warnings.length} warning(s).`,
)
