import fs from 'node:fs'
import path from 'node:path'

const repoRoot = path.resolve(import.meta.dirname, '..')
const srcRoot = path.join(repoRoot, 'packages/varlet-react/src')
const componentsRoot = path.join(srcRoot, 'components')
const themeCssPath = path.join(srcRoot, 'styles/theme.css')
const tokensTsPath = path.join(srcRoot, 'tokens/tokens.ts')

const RUNTIME_VAR_ALLOWLIST = new Set([
  '--accordion-panel-height',
  '--collapsible-panel-height',
  '--anchor-width',
  '--transform-origin',
  '--active-tab-left',
  '--active-tab-top',
  '--active-tab-width',
  '--active-tab-height',
  '--shimmer-text-angle',
])

const ALLOWED_DURATIONS = new Set(['150', '200', '250', '300'])

const CANONICAL_PX_TO_SCALE = new Map([
  ['0', '0'],
  ['1', 'px'],
  ['2', '0.5'],
  ['4', '1'],
  ['6', '1.5'],
  ['8', '2'],
  ['10', '2.5'],
  ['12', '3'],
  ['14', '3.5'],
  ['16', '4'],
  ['20', '5'],
  ['24', '6'],
  ['28', '7'],
  ['32', '8'],
  ['36', '9'],
  ['40', '10'],
  ['44', '11'],
  ['48', '12'],
  ['56', '14'],
  ['64', '16'],
  ['80', '20'],
  ['96', '24'],
])

const CANONICAL_TEXT_PX = new Map([
  ['10', 'text-var-xs'],
  ['12', 'text-var-sm'],
  ['14', 'text-md'],
  ['16', 'text-var-lg'],
])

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
      const chunk = source.slice(i, end + 2)
      result += chunk.replace(/[^\n]/g, ' ')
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

function getLineNumber(text, index) {
  let line = 1
  for (let i = 0; i < index; i += 1) {
    if (text[i] === '\n') {
      line += 1
    }
  }
  return line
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

function parseCssBlockVars(css, selectorHeader) {
  const escaped = selectorHeader.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = css.match(new RegExp(`(?:^|\\n)${escaped}\\s*\\{([\\s\\S]*?)\\n\\}`))
  if (!match) {
    throw new Error(`CSS block not found in theme.css: ${selectorHeader}`)
  }
  const body = match[1].replace(/\/\*[\s\S]*?\*\//g, '')
  const vars = new Map()
  const declRe = /(--[a-z0-9-]+)\s*:\s*([^;]+);/g
  let m = declRe.exec(body)
  while (m !== null) {
    const normalized = m[2]
      .replace(/\s+/g, ' ')
      .replace(/\(\s+/g, '(')
      .replace(/\s+\)/g, ')')
      .trim()
    vars.set(m[1], normalized)
    m = declRe.exec(body)
  }
  return vars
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
    const invMatch = source.match(/const INVARIANT_TOKENS\s*=\s*\{([\s\S]*?)\n\}\s*as const/)
    if (!invMatch) {
      throw new Error('INVARIANT_TOKENS block not found in tokens.ts')
    }
    for (const pair of invMatch[1].matchAll(/'(--[a-z0-9-]+)'\s*:\s*'([^']*)'/g)) {
      map.set(pair[1], pair[2])
    }
  }
  for (const pair of body.matchAll(/'(--[a-z0-9-]+)'\s*:\s*'([^']*)'/g)) {
    map.set(pair[1], pair[2])
  }
  return map
}

function relPath(filePath) {
  return path.relative(repoRoot, filePath).replace(/\\/g, '/')
}

const violations = []
function addViolation(rule, file, line, message) {
  violations.push({ rule, file, line, message })
}

const themeCss = fs.readFileSync(themeCssPath, 'utf8')
const invariantVars = parseCssBlockVars(themeCss, ':root')
const lightVars = parseCssBlockVars(themeCss, ":root,\n[data-theme='light']")
const darkVars = parseCssBlockVars(themeCss, "[data-theme='dark'],\n.dark")
const themeInlineVars = parseCssBlockVars(themeCss, '@theme inline')

const allDefinedThemeVars = new Set([
  ...invariantVars.keys(),
  ...lightVars.keys(),
  ...darkVars.keys(),
])
const themeInlineColors = new Set()
for (const key of themeInlineVars.keys()) {
  if (key.startsWith('--color-')) {
    themeInlineColors.add(key.slice('--color-'.length))
  }
}

const allSrcFiles = walkFiles(
  srcRoot,
  (f) => !f.includes('.test.') && !f.includes('.spec.') && /\.(tsx?|css)$/.test(f),
)
const componentTsFiles = walkFiles(
  componentsRoot,
  (f) => !f.includes('.test.') && !f.includes('.spec.') && /\.(tsx?)$/.test(f),
)
const componentStyleFiles = componentTsFiles.filter((f) => f.endsWith('.styles.ts'))

// Pre-collect locally declared CSS custom properties per component directory (and globally for animations.css)
const localVarsByDir = new Map()
const allLocalVars = new Set()
for (const f of allSrcFiles) {
  if (f === themeCssPath || f === tokensTsPath) {
    continue
  }
  const relToComp = path.relative(componentsRoot, f)
  const dirKey = relToComp.startsWith('..') ? path.dirname(f) : relToComp.split(path.sep)[0]
  if (!localVarsByDir.has(dirKey)) {
    localVarsByDir.set(dirKey, new Set())
  }
  const set = localVarsByDir.get(dirKey)
  const clean = stripCommentsPreservingLines(fs.readFileSync(f, 'utf8'))
  for (const m of clean.matchAll(
    /['"](--[a-z0-9-]+)['"](?:\s+as\s+[A-Za-z0-9_<>|]+)?\s*[\])]?\s*:/g,
  )) {
    set.add(m[1])
    allLocalVars.add(m[1])
  }
  for (const m of clean.matchAll(/\bsetProperty\(\s*['"](--[a-z0-9-]+)['"]/g)) {
    set.add(m[1])
    allLocalVars.add(m[1])
  }
}

// Track all var(--*) references across src (excluding theme.css & tokens.ts) for Rule 6 dead-token check
const referencedVars = new Set()

// Rule 1: No raw color literals in *.styles.ts
const rawColorRe = /#[0-9a-fA-F]{3,8}\b|\brgba?\([^)]+\)|\bhsla?\([^)]+\)/g
for (const f of componentStyleFiles) {
  const clean = stripCommentsPreservingLines(fs.readFileSync(f, 'utf8'))
  for (const m of clean.matchAll(rawColorRe)) {
    addViolation('Rule 1', relPath(f), getLineNumber(clean, m.index), `Raw color literal: ${m[0]}`)
  }
}

// Rule 2: No Tailwind default color palette classes in components/**/*.{ts,tsx}
const twDefaultColorRe =
  /\b(?:bg|text|border|ring|fill|stroke|from|to|via|divide|outline|decoration|accent|caret|shadow)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black)(?:-\d+)?(?:\/\d+)?(?=$|[\s'"`,:;)}>\]])/g

// Rule 3: Semantic color tokens must exist in @theme inline
const semanticColorRe =
  /\b(?:bg|text|border|ring|fill|stroke|outline|divide|from|to|via)-((?:surface|on-surface|inverse-surface|inverse-on-surface|outline|disabled|text-disabled|primary|on-primary|info|on-info|success|on-success|warning|on-warning|danger|on-danger|scrim|state|media)(?:-[a-z0-9]+)*)(?:\/\d+|\/\[[^\]]+\])?(?=$|[\s'"`,:;)}>\]])/g

// Rule 5: No improvised motion / shape / shadow / animation / z-index utilities
const forbiddenEaseRe = /\bease-(?:\[[^\]]+\]|in-out|in|out)(?=$|[\s'"`,:;)}>\]])/g
const forbiddenDurationArbRe = /\bduration-\[[^\]]+\]/g
const forbiddenDurationNumRe = /\bduration-(\d+)(?=$|[\s'"`,:;)}>\]])/g
const forbiddenRoundedArbRe = /\brounded(?:-[tblr]{1,2})?-\[(?:4|8|12|16|20|28)px\]/g
const forbiddenRoundedTwRe =
  /\brounded(?:-[tblr]{1,2})?-(?:sm|md|lg|xl|2xl|3xl)(?=$|[\s'"`,:;)}>\]])/g
const forbiddenShadowRe = /\bshadow-(?:sm|md|lg|xl|2xl)(?=$|[\s'"`,:;)}>\]])/g
const forbiddenAnimRe = /\banimate-(?:pulse|bounce|spin)(?=$|[\s'"`,:;)}>\]])/g
const forbiddenZArbRe = /\bz-\[\d+\]/g

// Rule 7: No reducible arbitrary [Npx] spacing / sizing / inset / text / leading classes
const reducibleSpacingRe =
  /(?:^|[\s'"`,:;({[])(-?(?:m|mt|mr|mb|ml|mx|my|ms|me|p|pt|pr|pb|pl|px|py|ps|pe|gap|gap-x|gap-y|space-x|space-y|w|h|size|min-w|min-h|max-w|max-h|top|right|bottom|left|inset|inset-x|inset-y))-\[(\d+)px\](?=$|[\s'"`,:;)}\]])/g
const reducibleTextPxRe = /(?:^|[\s'"`,:;({[])text-\[(10|12|14|16)px\](?=$|[\s'"`,:;)}\]])/g
const reducibleLeadingPxRe =
  /(?:^|[\s'"`,:;({[])leading-\[(12|16|20|24|28|32|36|40|44|48)px\](?=$|[\s'"`,:;)}\]])/g

for (const f of componentTsFiles) {
  const clean = stripCommentsPreservingLines(fs.readFileSync(f, 'utf8'))
  const file = relPath(f)

  for (const m of clean.matchAll(twDefaultColorRe)) {
    addViolation('Rule 2', file, getLineNumber(clean, m.index), `Tailwind default color: ${m[0]}`)
  }

  for (const m of clean.matchAll(semanticColorRe)) {
    const token = m[1]
    // Ignore non-color Tailwind border/outline width/style utilities like outline-none / outline-offset-2 / outline-solid
    if (token === 'outline' && /^(?:outline|border)$/.test(m[0])) {
      continue
    }
    if (!themeInlineColors.has(token)) {
      addViolation(
        'Rule 3',
        file,
        getLineNumber(clean, m.index),
        `Undefined @theme inline color token "${token}" (${m[0]})`,
      )
    }
  }

  for (const m of clean.matchAll(forbiddenEaseRe)) {
    addViolation('Rule 5', file, getLineNumber(clean, m.index), `Non-standard easing: ${m[0]}`)
  }
  for (const m of clean.matchAll(forbiddenDurationArbRe)) {
    addViolation('Rule 5', file, getLineNumber(clean, m.index), `Arbitrary duration: ${m[0]}`)
  }
  for (const m of clean.matchAll(forbiddenDurationNumRe)) {
    if (!ALLOWED_DURATIONS.has(m[1])) {
      addViolation(
        'Rule 5',
        file,
        getLineNumber(clean, m.index),
        `Non-scale duration "${m[0]}" (allowed: 150, 200, 250, 300)`,
      )
    }
  }
  for (const m of clean.matchAll(forbiddenRoundedArbRe)) {
    addViolation(
      'Rule 5',
      file,
      getLineNumber(clean, m.index),
      `Arbitrary MD3 radius "${m[0]}" (use rounded-shape-*)`,
    )
  }
  for (const m of clean.matchAll(forbiddenRoundedTwRe)) {
    addViolation(
      'Rule 5',
      file,
      getLineNumber(clean, m.index),
      `Default Tailwind radius "${m[0]}" (use rounded-shape-*)`,
    )
  }
  for (const m of clean.matchAll(forbiddenShadowRe)) {
    addViolation(
      'Rule 5',
      file,
      getLineNumber(clean, m.index),
      `Tailwind shadow "${m[0]}" (use var-elevation-{0..24})`,
    )
  }
  for (const m of clean.matchAll(forbiddenAnimRe)) {
    addViolation(
      'Rule 5',
      file,
      getLineNumber(clean, m.index),
      `Placeholder animation "${m[0]}" (use var-* keyframe)`,
    )
  }
  for (const m of clean.matchAll(forbiddenZArbRe)) {
    addViolation(
      'Rule 5',
      file,
      getLineNumber(clean, m.index),
      `Arbitrary numeric z-index "${m[0]}" (use z-[var(--z-*)] or z-0/z-10/z-20)`,
    )
  }

  for (const m of clean.matchAll(reducibleSpacingRe)) {
    const prefix = m[1]
    const px = m[2]
    const canonical = CANONICAL_PX_TO_SCALE.get(px)
    if (canonical !== undefined) {
      addViolation(
        'Rule 7',
        file,
        getLineNumber(clean, m.index),
        `Reducible arbitrary class "${prefix}-[${px}px]" (use "${prefix}-${canonical}")`,
      )
    }
  }
  for (const m of clean.matchAll(reducibleTextPxRe)) {
    const px = m[1]
    const canonical = CANONICAL_TEXT_PX.get(px)
    if (canonical) {
      addViolation(
        'Rule 7',
        file,
        getLineNumber(clean, m.index),
        `Reducible font-size "text-[${px}px]" (use "${canonical}")`,
      )
    }
  }
  for (const m of clean.matchAll(reducibleLeadingPxRe)) {
    const px = m[1]
    addViolation(
      'Rule 7',
      file,
      getLineNumber(clean, m.index),
      `Reducible line-height "leading-[${px}px]" (use "leading-${Number(px) / 4}")`,
    )
  }
}

// Rule 4: Every var(--*) used in src must be defined in theme.css, locally, or allowlisted
for (const f of allSrcFiles) {
  if (f === tokensTsPath) {
    continue
  }
  const clean = stripCommentsPreservingLines(fs.readFileSync(f, 'utf8'))
  const file = relPath(f)
  const relToComp = path.relative(componentsRoot, f)
  const dirKey = relToComp.startsWith('..') ? path.dirname(f) : relToComp.split(path.sep)[0]
  const localVars = f.endsWith('animations.css')
    ? allLocalVars
    : (localVarsByDir.get(dirKey) ?? new Set())

  for (const m of clean.matchAll(/\bgetPropertyValue\(\s*['"](--[a-z0-9-]+)['"]/g)) {
    referencedVars.add(m[1])
  }

  for (const m of clean.matchAll(/var\((--[a-z0-9-]+)/g)) {
    const varName = m[1]
    if (f !== themeCssPath) {
      referencedVars.add(varName)
    }
    if (
      f === themeCssPath ||
      allDefinedThemeVars.has(varName) ||
      localVars.has(varName) ||
      RUNTIME_VAR_ALLOWLIST.has(varName)
    ) {
      continue
    }
    addViolation('Rule 4', file, getLineNumber(clean, m.index), `Undefined CSS var: ${varName}`)
  }
}

// Rule 6: theme.css structural integrity & tokens.ts sync
const lightHslKeys = [...lightVars.keys()].filter((k) => k.startsWith('--hsl-')).sort()
const darkHslKeys = [...darkVars.keys()].filter((k) => k.startsWith('--hsl-')).sort()
for (const hslKey of lightHslKeys) {
  const colorKey = hslKey.replace('--hsl-', '--color-')
  if (!lightVars.has(colorKey)) {
    addViolation('Rule 6', relPath(themeCssPath), 1, `Light ${hslKey} missing ${colorKey}`)
  }
  if (!darkVars.has(hslKey)) {
    addViolation('Rule 6', relPath(themeCssPath), 1, `Dark missing ${hslKey}`)
  }
}
for (const hslKey of darkHslKeys) {
  const colorKey = hslKey.replace('--hsl-', '--color-')
  if (!darkVars.has(colorKey)) {
    addViolation('Rule 6', relPath(themeCssPath), 1, `Dark ${hslKey} missing ${colorKey}`)
  }
  if (!lightVars.has(hslKey)) {
    addViolation('Rule 6', relPath(themeCssPath), 1, `Light missing ${hslKey}`)
  }
}

for (const key of lightVars.keys()) {
  if (!darkVars.has(key)) {
    addViolation('Rule 6', relPath(themeCssPath), 1, `Dark theme block missing key: ${key}`)
  }
}
for (const key of darkVars.keys()) {
  if (!lightVars.has(key)) {
    addViolation('Rule 6', relPath(themeCssPath), 1, `Light theme block missing key: ${key}`)
  }
}

// Tier 2 dead-token check: component tokens (not --color-*, --hsl-*, or invariant tokens) must be referenced
for (const key of lightVars.keys()) {
  if (key.startsWith('--color-') || key.startsWith('--hsl-') || key === '--color-scheme') {
    continue
  }
  if (!referencedVars.has(key)) {
    addViolation(
      'Rule 6',
      relPath(themeCssPath),
      1,
      `Dead Tier 2 component token (unreferenced in src): ${key}`,
    )
  }
}

// Sync check with tokens.ts
const tokensSource = fs.readFileSync(tokensTsPath, 'utf8')
const tsLight = parseTokensTsObject(tokensSource, 'md3LightTokens')
const tsDark = parseTokensTsObject(tokensSource, 'md3DarkTokens')
const expectedLight = new Map([...invariantVars, ...lightVars])
const expectedDark = new Map([...invariantVars, ...darkVars])

for (const [k, v] of expectedLight) {
  if (!tsLight.has(k)) {
    addViolation('Rule 6', relPath(tokensTsPath), 1, `md3LightTokens missing key: ${k}`)
  } else if (tsLight.get(k) !== v) {
    addViolation(
      'Rule 6',
      relPath(tokensTsPath),
      1,
      `md3LightTokens mismatch for ${k}: expected "${v}", got "${tsLight.get(k)}"`,
    )
  }
}
for (const k of tsLight.keys()) {
  if (!expectedLight.has(k)) {
    addViolation('Rule 6', relPath(tokensTsPath), 1, `md3LightTokens extra key: ${k}`)
  }
}
for (const [k, v] of expectedDark) {
  if (!tsDark.has(k)) {
    addViolation('Rule 6', relPath(tokensTsPath), 1, `md3DarkTokens missing key: ${k}`)
  } else if (tsDark.get(k) !== v) {
    addViolation(
      'Rule 6',
      relPath(tokensTsPath),
      1,
      `md3DarkTokens mismatch for ${k}: expected "${v}", got "${tsDark.get(k)}"`,
    )
  }
}
for (const k of tsDark.keys()) {
  if (!expectedDark.has(k)) {
    addViolation('Rule 6', relPath(tokensTsPath), 1, `md3DarkTokens extra key: ${k}`)
  }
}

if (violations.length > 0) {
  console.error(`Token check failed with ${violations.length} violation(s):\n`)
  for (const v of violations) {
    console.error(`  [${v.rule}] ${v.file}:${v.line} — ${v.message}`)
  }
  process.exit(1)
}

console.log(
  `Token check passed: ${allDefinedThemeVars.size} tokens, ${componentTsFiles.length} component files, 0 violations.`,
)
