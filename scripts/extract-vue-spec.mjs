import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { vueDirAliases } from './lib/vue-dir-aliases.mjs'

const repoRoot = path.resolve(import.meta.dirname, '..')
const reactComponentsRoot = path.join(repoRoot, 'packages/varlet-react/src/components')
const specsVueRoot = path.join(repoRoot, 'specs/vue')
const vueUiRoot = 'd:/work_space/fork/varlet/packages/varlet-ui/src'
const vueRepoRoot = path.resolve(vueUiRoot, '../../..')
const md3LightDir = path.join(vueUiRoot, 'themes/md3-light')
const md3DarkDir = path.join(vueUiRoot, 'themes/md3-dark')
const md3LightIndexPath = path.join(md3LightDir, 'index.ts')
const md3DarkIndexPath = path.join(md3DarkDir, 'index.ts')
const commonLessPath = path.join(vueUiRoot, 'styles/common.less')
const JSON_PRINT_WIDTH = 100

function kebabToCamel(value) {
  return value.replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase())
}

function readTextIfExists(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : null
}

function parseThemeTokens(source) {
  const tokens = new Map()
  if (!source) {
    return tokens
  }
  const regex = /['"](--[a-zA-Z0-9-]+)['"]\s*:\s*(['"`])((?:\\.|(?!\2).)*)\2/gs
  let match = regex.exec(source)
  while (match !== null) {
    tokens.set(match[1], match[3])
    match = regex.exec(source)
  }
  return tokens
}

function compareStrings(a, b) {
  if (a < b) {
    return -1
  }
  return a > b ? 1 : 0
}

function toSortedRecord(map) {
  const record = {}
  for (const key of [...map.keys()].sort(compareStrings)) {
    record[key] = map.get(key)
  }
  return record
}

function toSortedUnique(values) {
  return [...new Set(values)].sort(compareStrings)
}

function stripComments(source) {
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

    if (ch === '"' || ch === "'") {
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
      const newlines = source.slice(i, end + 2).match(/\n/g)
      if (newlines) {
        result += '\n'.repeat(newlines.length)
      }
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

function skipQuoted(source, index) {
  const quote = source[index]
  let i = index + 1
  while (i < source.length) {
    if (source[i] === '\\') {
      i += 2
      continue
    }
    if (source[i] === quote) {
      return i + 1
    }
    i += 1
  }
  return i
}

function findClosingBrace(source, openIndex) {
  let depth = 0
  let i = openIndex
  while (i < source.length) {
    const ch = source[i]
    if (ch === '"' || ch === "'") {
      i = skipQuoted(source, i)
      continue
    }
    if (ch === '{') {
      depth += 1
    } else if (ch === '}') {
      depth -= 1
      if (depth === 0) {
        return i
      }
    }
    i += 1
  }
  return -1
}

function splitCssDeclarations(block) {
  const declarations = []
  let current = ''
  let quote = null
  let escaped = false
  let parenDepth = 0

  for (const ch of block) {
    if (quote) {
      current += ch
      if (escaped) {
        escaped = false
      } else if (ch === '\\') {
        escaped = true
      } else if (ch === quote) {
        quote = null
      }
      continue
    }

    if (ch === '"' || ch === "'") {
      quote = ch
      current += ch
      continue
    }

    if (ch === '(') {
      parenDepth += 1
    } else if (ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1)
    }

    if (ch === ';' && parenDepth === 0) {
      declarations.push(current)
      current = ''
    } else {
      current += ch
    }
  }

  if (current.trim()) {
    declarations.push(current)
  }
  return declarations
}

function extractLessRootTokens(cleanCss) {
  const tokens = new Map()
  let segmentStart = 0
  let i = 0

  while (i < cleanCss.length) {
    const ch = cleanCss[i]
    if (ch === '"' || ch === "'") {
      i = skipQuoted(cleanCss, i)
      continue
    }
    if (ch === ';') {
      segmentStart = i + 1
      i += 1
      continue
    }
    if (ch !== '{') {
      i += 1
      continue
    }

    const selector = cleanCss.slice(segmentStart, i).trim()
    const end = findClosingBrace(cleanCss, i)
    if (end === -1) {
      break
    }
    if (selector === ':root') {
      for (const declaration of splitCssDeclarations(cleanCss.slice(i + 1, end))) {
        const colonIndex = declaration.indexOf(':')
        if (colonIndex === -1) {
          continue
        }
        const name = declaration.slice(0, colonIndex).trim()
        if (!/^--[a-zA-Z0-9-]+$/.test(name)) {
          continue
        }
        const value = declaration
          .slice(colonIndex + 1)
          .replace(/\s+/g, ' ')
          .trim()
        tokens.set(name, value)
      }
    }
    i = end + 1
    segmentStart = i
  }

  return tokens
}

function extractKeyframes(cleanCss) {
  const frames = []
  const seen = new Set()
  const regex = /@keyframes\s+([a-zA-Z0-9_-]+)\s*\{/g
  let match = regex.exec(cleanCss)

  while (match !== null) {
    const name = match[1]
    const startBrace = match.index + match[0].length - 1
    let depth = 0
    let end = startBrace

    for (let i = startBrace; i < cleanCss.length; i += 1) {
      if (cleanCss[i] === '{') {
        depth += 1
      } else if (cleanCss[i] === '}') {
        depth -= 1
        if (depth === 0) {
          end = i
          break
        }
      }
    }

    const body = cleanCss.slice(match.index, end + 1).trim()
    const key = `${name}:${body.replace(/\s+/g, ' ')}`
    if (!seen.has(key)) {
      seen.add(key)
      frames.push({ name, body: normalizeIndent(body) })
    }
    regex.lastIndex = end + 1
    match = regex.exec(cleanCss)
  }

  return frames
}

function normalizeIndent(block) {
  const lines = block.split('\n').map((line) => line.replace(/\r$/, ''))
  if (lines.length <= 1) {
    return block
  }
  const restIndents = lines
    .slice(1)
    .filter((line) => line.trim().length > 0)
    .map((line) => line.match(/^ */)[0].length)
  const minIndent = restIndents.length > 0 ? Math.min(...restIndents) : 0
  return [
    lines[0].trim(),
    ...lines.slice(1).map((line) => (line.trim().length === 0 ? '' : line.slice(minIndent))),
  ].join('\n')
}

function splitTopLevelCommas(value) {
  const parts = []
  let current = ''
  let parenDepth = 0

  for (const ch of value) {
    if (ch === '(') {
      parenDepth += 1
    } else if (ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1)
    }
    if (ch === ',' && parenDepth === 0) {
      if (current.trim()) {
        parts.push(current.trim())
      }
      current = ''
    } else {
      current += ch
    }
  }
  if (current.trim()) {
    parts.push(current.trim())
  }
  return parts
}

function splitTopLevelSpaces(value) {
  const tokens = []
  let current = ''
  let parenDepth = 0

  for (const ch of value) {
    if (ch === '(') {
      parenDepth += 1
    } else if (ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1)
    }
    if (/\s/.test(ch) && parenDepth === 0) {
      if (current) {
        tokens.push(current)
        current = ''
      }
    } else {
      current += ch
    }
  }
  if (current) {
    tokens.push(current)
  }
  return tokens
}

function parseShorthandTransition(rawValue) {
  const segments = splitTopLevelCommas(rawValue)
  return segments.map((segment) => {
    const tokens = splitTopLevelSpaces(segment)
    const timeRegex = /^-?\d*\.?\d+(ms|s)$/
    const timingKeywordRegex =
      /^(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end|cubic-bezier\(|steps\(|var\(--cubic-bezier)/

    let property = '-'
    let duration = '-'
    let timing = '-'
    let delay = null

    for (const token of tokens) {
      if (timeRegex.test(token)) {
        if (duration === '-') {
          duration = token
        } else {
          delay = token
        }
      } else if (timingKeywordRegex.test(token)) {
        timing = token
      } else if (property === '-') {
        property = token
      } else {
        property = `${property} ${token}`
      }
    }

    return {
      property,
      duration,
      timing: delay ? `${timing} (delay ${delay})` : timing,
      raw: segment,
    }
  })
}

function extractTransitions(cleanCss) {
  const transitions = []
  const seen = new Set()
  const selectorStack = []
  let buffer = ''
  let i = 0

  const recordDecl = (decl) => {
    const trimmed = decl.trim()
    const match = trimmed.match(
      /^(transition(?:-property|-duration|-timing-function|-delay)?)\s*:\s*([\s\S]+)$/,
    )
    if (!match) {
      return
    }
    const prop = match[1]
    const value = match[2].replace(/\s+/g, ' ').trim()
    const selector =
      selectorStack
        .filter((s) => s && !s.startsWith('@keyframes'))
        .join(' ')
        .trim() || '(root)'

    if (prop === 'transition') {
      for (const parsed of parseShorthandTransition(value)) {
        const key = `${selector}|transition|${parsed.raw}`
        if (!seen.has(key)) {
          seen.add(key)
          transitions.push({
            selector,
            kind: prop,
            property: parsed.property,
            duration: parsed.duration,
            timing: parsed.timing,
          })
        }
      }
    } else {
      const key = `${selector}|${prop}|${value}`
      if (!seen.has(key)) {
        seen.add(key)
        transitions.push({
          selector,
          kind: prop,
          property: prop === 'transition-property' ? value : '-',
          duration: prop === 'transition-duration' || prop === 'transition-delay' ? value : '-',
          timing: prop === 'transition-timing-function' ? value : '-',
        })
      }
    }
  }

  while (i < cleanCss.length) {
    const ch = cleanCss[i]
    if (ch === '{') {
      const sel = buffer.replace(/\s+/g, ' ').trim()
      selectorStack.push(sel)
      buffer = ''
    } else if (ch === '}') {
      if (buffer.trim()) {
        recordDecl(buffer)
      }
      selectorStack.pop()
      buffer = ''
    } else if (ch === ';') {
      if (buffer.trim()) {
        recordDecl(buffer)
      }
      buffer = ''
    } else {
      buffer += ch
    }
    i += 1
  }

  return transitions
}

function findLessFiles(dirName) {
  const compDir = path.join(vueUiRoot, dirName)
  if (!fs.existsSync(compDir)) {
    return []
  }

  const preferred = [`${dirName}.less`, `${kebabToCamel(dirName)}.less`]
  for (const fileName of preferred) {
    const fullPath = path.join(compDir, fileName)
    if (fs.existsSync(fullPath)) {
      return [fullPath]
    }
  }

  return fs
    .readdirSync(compDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.less'))
    .map((entry) => path.join(compDir, entry.name))
    .sort()
}

function findSourceFiles(dirName) {
  const compDir = path.join(vueUiRoot, dirName)
  if (!fs.existsSync(compDir)) {
    return []
  }
  return fs
    .readdirSync(compDir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        (entry.name.endsWith('.vue') ||
          entry.name.endsWith('.tsx') ||
          entry.name.endsWith('.ts') ||
          entry.name.endsWith('.less')),
    )
    .map((entry) => path.join(compDir, entry.name))
    .sort()
}

function relVuePath(filePath) {
  return path.relative(vueUiRoot, filePath).replace(/\\/g, '/')
}

function parseLessFile(lessPath) {
  const relLess = relVuePath(lessPath)
  const cleanCss = stripComments(fs.readFileSync(lessPath, 'utf8'))
  return {
    relLess,
    lessRootTokens: extractLessRootTokens(cleanCss),
    transitions: extractTransitions(cleanCss).map((tr) => ({ ...tr, file: relLess })),
    keyframes: extractKeyframes(cleanCss).map((kf) => ({ ...kf, file: relLess })),
  }
}

function detectFlags(files) {
  let hasRipple = false
  const rippleFiles = new Set()
  let hasHoverOverlay = false
  const hoverDetails = new Set()
  let hasElevation = false
  const elevationDetails = new Set()
  const elevationClasses = new Set()

  for (const filePath of files) {
    const content = fs.readFileSync(filePath, 'utf8')
    const baseName = path.basename(filePath)

    if (/\bv-ripple\b/.test(content)) {
      hasRipple = true
      rippleFiles.add(baseName)
    }

    if (/\bvar-hover-overlay\b/.test(content) || /\bhover-overlay\b/.test(content)) {
      hasHoverOverlay = true
      hoverDetails.add(`var-hover-overlay (${baseName})`)
    }
    if (/\bv-hover\b/.test(content)) {
      hasHoverOverlay = true
      hoverDetails.add(`v-hover (${baseName})`)
    }

    const explicitElev = content.match(/\bvar-elevation--\d+\b/g)
    if (explicitElev) {
      hasElevation = true
      for (const hit of explicitElev) {
        elevationDetails.add(`${hit} (${baseName})`)
        elevationClasses.add(hit)
      }
    }
    if (/\bvar-elevation\b/.test(content) && !explicitElev) {
      hasElevation = true
      elevationDetails.add(`var-elevation (${baseName})`)
    }

    const formatMatches = content.matchAll(/\bformatElevation\s*\([^,)]+(?:,\s*([^)]+))?\)/g)
    for (const match of formatMatches) {
      hasElevation = true
      const level = match[1]?.trim()
      if (level && /^\d+$/.test(level)) {
        elevationClasses.add(`var-elevation--${level}`)
      }
      elevationDetails.add(
        level ? `formatElevation default=${level} (${baseName})` : `formatElevation (${baseName})`,
      )
    }
  }

  return {
    hasRipple,
    rippleFiles: [...rippleFiles].sort(),
    hasHoverOverlay,
    hoverDetails: [...hoverDetails].sort(),
    hasElevation,
    elevationDetails: [...elevationDetails].sort(),
    elevationClasses: [...elevationClasses].sort(),
  }
}

function collectSpecForSlug(slug) {
  const candidateDirs = vueDirAliases[slug] ?? [slug]
  const lightTokens = new Map()
  const darkTokens = new Map()
  const lightSources = []
  const darkSources = []
  const lessFiles = []
  const sourceFiles = []

  for (const dirName of candidateDirs) {
    const camel = kebabToCamel(dirName)
    const lightPath = path.join(md3LightDir, `${camel}.ts`)
    const darkPath = path.join(md3DarkDir, `${camel}.ts`)

    const lightContent = readTextIfExists(lightPath)
    if (lightContent !== null) {
      lightSources.push(`themes/md3-light/${camel}.ts`)
      for (const [k, v] of parseThemeTokens(lightContent)) {
        lightTokens.set(k, v)
      }
    }

    const darkContent = readTextIfExists(darkPath)
    if (darkContent !== null) {
      darkSources.push(`themes/md3-dark/${camel}.ts`)
      for (const [k, v] of parseThemeTokens(darkContent)) {
        darkTokens.set(k, v)
      }
    }

    lessFiles.push(...findLessFiles(dirName))
    sourceFiles.push(...findSourceFiles(dirName))
  }

  const uniqueLessFiles = [...new Set(lessFiles)]
  const uniqueSourceFiles = [...new Set(sourceFiles)]

  const allTransitions = []
  const allKeyframes = []
  const lessRootTokens = new Map()
  for (const lessPath of uniqueLessFiles) {
    const parsed = parseLessFile(lessPath)
    for (const [token, value] of parsed.lessRootTokens) {
      lessRootTokens.set(token, value)
    }
    for (const tr of parsed.transitions) {
      allTransitions.push(tr)
    }
    for (const kf of parsed.keyframes) {
      allKeyframes.push(kf)
    }
  }

  const flags = detectFlags(uniqueSourceFiles)
  const relLessList = uniqueLessFiles.map((f) => path.relative(vueUiRoot, f).replace(/\\/g, '/'))

  return {
    slug,
    lightTokens,
    darkTokens,
    lightSources,
    darkSources,
    relLessList,
    lessRootTokens,
    allTransitions,
    allKeyframes,
    flags,
  }
}

function formatMarkdown(spec) {
  const {
    slug,
    lightTokens,
    darkTokens,
    lightSources,
    darkSources,
    relLessList,
    allTransitions,
    allKeyframes,
    flags,
  } = spec
  const lines = []
  lines.push(`## ${slug}`)
  lines.push('')
  lines.push(
    `- **MD3 Light**: ${lightSources.length > 0 ? lightSources.map((s) => `\`${s}\``).join(', ') : '_not found_'}`,
  )
  lines.push(
    `- **MD3 Dark**: ${darkSources.length > 0 ? darkSources.map((s) => `\`${s}\``).join(', ') : '_not found_'}`,
  )
  lines.push(
    `- **Less**: ${relLessList.length > 0 ? relLessList.map((s) => `\`${s}\``).join(', ') : '_not found_'}`,
  )
  lines.push('')

  lines.push('### Feature Flags')
  lines.push('')
  lines.push('| Flag | Present | Details |')
  lines.push('| --- | --- | --- |')
  lines.push(
    `| \`v-ripple\` | ${flags.hasRipple ? 'yes' : 'no'} | ${flags.rippleFiles.length > 0 ? flags.rippleFiles.join(', ') : '-'} |`,
  )
  lines.push(
    `| \`var-hover-overlay\` | ${flags.hasHoverOverlay ? 'yes' : 'no'} | ${flags.hoverDetails.length > 0 ? flags.hoverDetails.join(', ') : '-'} |`,
  )
  lines.push(
    `| \`var-elevation\` | ${flags.hasElevation ? 'yes' : 'no'} | ${flags.elevationDetails.length > 0 ? flags.elevationDetails.join(', ') : '-'} |`,
  )
  lines.push('')

  lines.push('### MD3 Light Tokens')
  lines.push('')
  if (lightTokens.size === 0) {
    lines.push('_None._')
  } else {
    lines.push('| Token | Value |')
    lines.push('| --- | --- |')
    for (const [token, value] of lightTokens) {
      lines.push(`| \`${token}\` | \`${value}\` |`)
    }
  }
  lines.push('')

  lines.push('### MD3 Dark Token Diffs')
  lines.push('')
  if (darkTokens.size === 0 && lightTokens.size === 0) {
    lines.push('_No MD3 theme files._')
  } else if (darkTokens.size === 0) {
    lines.push('_No MD3 Dark theme file._')
  } else {
    const diffs = []
    for (const [token, darkVal] of darkTokens) {
      if (!lightTokens.has(token)) {
        diffs.push({ token, lightVal: '_(missing)_', darkVal })
      } else if (lightTokens.get(token) !== darkVal) {
        diffs.push({ token, lightVal: lightTokens.get(token), darkVal })
      }
    }
    for (const [token, lightVal] of lightTokens) {
      if (!darkTokens.has(token)) {
        diffs.push({ token, lightVal, darkVal: '_(removed)_' })
      }
    }

    if (diffs.length === 0) {
      lines.push('_Identical to MD3 Light._')
    } else {
      lines.push('| Token | Light | Dark |')
      lines.push('| --- | --- | --- |')
      for (const diff of diffs) {
        const l = diff.lightVal.startsWith('_(') ? diff.lightVal : `\`${diff.lightVal}\``
        const d = diff.darkVal.startsWith('_(') ? diff.darkVal : `\`${diff.darkVal}\``
        lines.push(`| \`${diff.token}\` | ${l} | ${d} |`)
      }
    }
  }
  lines.push('')

  lines.push('### CSS Transitions')
  lines.push('')
  if (allTransitions.length === 0) {
    lines.push('_None found._')
  } else {
    lines.push('| Selector | Kind | Property | Duration | Timing |')
    lines.push('| --- | --- | --- | --- | --- |')
    for (const tr of allTransitions) {
      const sel = tr.selector.replace(/\|/g, '\\|')
      lines.push(
        `| \`${sel}\` | \`${tr.kind}\` | \`${tr.property}\` | \`${tr.duration}\` | \`${tr.timing}\` |`,
      )
    }
  }
  lines.push('')

  lines.push('### `@keyframes`')
  lines.push('')
  if (allKeyframes.length === 0) {
    lines.push('_None found._')
  } else {
    for (const kf of allKeyframes) {
      lines.push(`#### \`${kf.name}\` (\`${kf.file}\`)`)
      lines.push('')
      lines.push('```css')
      lines.push(kf.body)
      lines.push('```')
      lines.push('')
    }
  }

  return lines.join('\n').trimEnd()
}

function formatJsonSpec(spec, vueCommit) {
  return {
    slug: spec.slug,
    vueCommit,
    sources: {
      md3Light: toSortedUnique(spec.lightSources),
      md3Dark: toSortedUnique(spec.darkSources),
      less: toSortedUnique(spec.relLessList),
    },
    lessRootTokens: toSortedRecord(spec.lessRootTokens),
    md3LightTokens: toSortedRecord(spec.lightTokens),
    md3DarkTokens: toSortedRecord(spec.darkTokens),
    transitions: spec.allTransitions.map(({ selector, property, duration, timing }) => ({
      selector,
      property,
      duration,
      timing,
    })),
    keyframes: spec.allKeyframes.map(({ name, body }) => ({ name, body })),
    flags: {
      ripple: spec.flags.hasRipple,
      hoverOverlay: spec.flags.hasHoverOverlay,
      elevation: [...spec.flags.elevationClasses],
    },
  }
}

function collectGlobalsSpec() {
  const lightSource = readTextIfExists(md3LightIndexPath)
  const darkSource = readTextIfExists(md3DarkIndexPath)
  const commonLess = fs.existsSync(commonLessPath) ? parseLessFile(commonLessPath) : null

  return {
    md3LightSources: lightSource === null ? [] : [relVuePath(md3LightIndexPath)],
    md3DarkSources: darkSource === null ? [] : [relVuePath(md3DarkIndexPath)],
    lessSources: commonLess === null ? [] : [commonLess.relLess],
    lessRootTokens: commonLess === null ? new Map() : commonLess.lessRootTokens,
    md3LightTokens: parseThemeTokens(lightSource),
    md3DarkTokens: parseThemeTokens(darkSource),
  }
}

function formatGlobalsSpec(globals, vueCommit) {
  return {
    vueCommit,
    sources: {
      md3Light: toSortedUnique(globals.md3LightSources),
      md3Dark: toSortedUnique(globals.md3DarkSources),
      less: toSortedUnique(globals.lessSources),
    },
    lessRootTokens: toSortedRecord(globals.lessRootTokens),
    md3LightTokens: toSortedRecord(globals.md3LightTokens),
    md3DarkTokens: toSortedRecord(globals.md3DarkTokens),
  }
}

function stringifyJson(value, indentLevel = 0, linePrefixLength = indentLevel, suffixLength = 0) {
  if (Array.isArray(value)) {
    const pad = ' '.repeat(indentLevel)
    if (value.length === 0) {
      return '[]'
    }

    const inlineItems = value.every((item) => item === null || typeof item !== 'object')
    if (inlineItems) {
      const inline = `[${value.map((item) => JSON.stringify(item)).join(', ')}]`
      if (linePrefixLength + inline.length + suffixLength <= JSON_PRINT_WIDTH) {
        return inline
      }
    }

    const itemPad = ' '.repeat(indentLevel + 2)
    const lines = value.map((item, index) => {
      const suffix = index < value.length - 1 ? ',' : ''
      const rendered = stringifyJson(item, indentLevel + 2, itemPad.length, suffix.length)
      return `${itemPad}${rendered}${suffix}`
    })
    return `[\n${lines.join('\n')}\n${pad}]`
  }

  if (value && typeof value === 'object') {
    const pad = ' '.repeat(indentLevel)
    const entries = Object.entries(value)
    if (entries.length === 0) {
      return '{}'
    }

    const propertyPad = ' '.repeat(indentLevel + 2)
    const lines = entries.map(([key, entryValue], index) => {
      const prefix = `${propertyPad}${JSON.stringify(key)}: `
      const suffix = index < entries.length - 1 ? ',' : ''
      const rendered = stringifyJson(entryValue, indentLevel + 2, prefix.length, suffix.length)
      return `${prefix}${rendered}${suffix}`
    })
    return `{\n${lines.join('\n')}\n${pad}}`
  }

  return JSON.stringify(value)
}

function getVueCommit() {
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd: vueRepoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim()
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error)
    console.error(`Unable to read Vue commit at ${vueRepoRoot}: ${detail}`)
    process.exit(1)
  }
}

function listReactComponentSlugs() {
  return fs
    .readdirSync(reactComponentsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort(compareStrings)
}

function hasVueCounterpart(slug) {
  const candidateDirs = vueDirAliases[slug] ?? [slug]
  return candidateDirs.some((dirName) => {
    const dirPath = path.join(vueUiRoot, dirName)
    return fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()
  })
}

const args = process.argv.slice(2)
const jsonMode = args.includes('--json')
const writeMode = args.includes('--write')
const allMode = args.includes('--all')
const requestedSlugs = args.filter((arg) => !arg.startsWith('--'))
const requestedGlobals = requestedSlugs.includes('_globals')
let slugs = requestedSlugs.filter((slug) => slug !== '_globals')

if (allMode) {
  const allSlugs = listReactComponentSlugs().filter(hasVueCounterpart)
  slugs = [...new Set([...allSlugs, ...slugs])]
}

if (slugs.length === 0 && !(writeMode && requestedGlobals)) {
  console.error(
    'Usage: node scripts/extract-vue-spec.mjs <component-slug> [...] [--json] [--write] [--all]',
  )
  process.exit(1)
}

if (!fs.existsSync(vueUiRoot)) {
  console.error(`Vue Varlet reference repo not found at: ${vueUiRoot}`)
  process.exit(1)
}

const specs = slugs.map((slug) => collectSpecForSlug(slug))
const needsJson = jsonMode || writeMode
const vueCommit = needsJson ? getVueCommit() : null
const jsonSpecs = needsJson ? specs.map((spec) => formatJsonSpec(spec, vueCommit)) : null
const globalsSpec = writeMode ? formatGlobalsSpec(collectGlobalsSpec(), vueCommit) : null

if (writeMode) {
  fs.mkdirSync(specsVueRoot, { recursive: true })
  for (let index = 0; index < specs.length; index += 1) {
    const filePath = path.join(specsVueRoot, `${specs[index].slug}.json`)
    fs.writeFileSync(filePath, `${stringifyJson(jsonSpecs[index])}\n`)
  }
  fs.writeFileSync(path.join(specsVueRoot, '_globals.json'), `${stringifyJson(globalsSpec)}\n`)
}

if (jsonMode) {
  console.log(stringifyJson(jsonSpecs.length === 1 ? jsonSpecs[0] : jsonSpecs))
} else if (writeMode) {
  console.log(
    `Wrote ${specs.length} Vue spec snapshot${specs.length === 1 ? '' : 's'} and _globals.json to specs/vue`,
  )
} else {
  console.log(specs.map((spec) => formatMarkdown(spec)).join('\n\n---\n\n'))
}
