import fs from 'node:fs'
import path from 'node:path'

const vueUiRoot = 'd:/work_space/fork/varlet/packages/varlet-ui/src'
const md3LightDir = path.join(vueUiRoot, 'themes/md3-light')
const md3DarkDir = path.join(vueUiRoot, 'themes/md3-dark')

/**
 * Companion Vue directories for React components that consolidate sub-items
 * or use a slightly different folder name in vue-varlet.
 */
const vueDirAliases = {
  breadcrumbs: ['breadcrumbs', 'breadcrumb'],
  'bottom-navigation': ['bottom-navigation', 'bottom-navigation-item'],
  'rail-navigation': ['rail-navigation', 'rail-navigation-item'],
  collapse: ['collapse', 'collapse-item'],
  tabs: ['tabs', 'tab', 'tabs-items', 'tab-item'],
  'segmented-buttons': ['segmented-buttons', 'segmented-button'],
  steps: ['steps', 'step'],
  swipe: ['swipe', 'swipe-item'],
  'index-bar': ['index-bar', 'index-anchor'],
  layout: ['row', 'col'],
  select: ['select', 'option'],
  'menu-select': ['menu-select', 'menu-option'],
  form: ['form', 'form-details'],
}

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
  const regex = /['"](--[a-zA-Z0-9-]+)['"]\s*:\s*(['"`])((?:\\.|(?!\2).)*)\2/g
  let match = regex.exec(source)
  while (match !== null) {
    tokens.set(match[1], match[3])
    match = regex.exec(source)
  }
  return tokens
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

function detectFlags(files) {
  let hasRipple = false
  const rippleFiles = new Set()
  let hasHoverOverlay = false
  const hoverDetails = new Set()
  let hasElevation = false
  const elevationDetails = new Set()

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
  }
}

function formatSpecForSlug(slug) {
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
  for (const lessPath of uniqueLessFiles) {
    const cleanCss = stripComments(fs.readFileSync(lessPath, 'utf8'))
    const relLess = path.relative(vueUiRoot, lessPath).replace(/\\/g, '/')
    for (const tr of extractTransitions(cleanCss)) {
      allTransitions.push({ ...tr, file: relLess })
    }
    for (const kf of extractKeyframes(cleanCss)) {
      allKeyframes.push({ ...kf, file: relLess })
    }
  }

  const flags = detectFlags(uniqueSourceFiles)
  const relLessList = uniqueLessFiles.map((f) => path.relative(vueUiRoot, f).replace(/\\/g, '/'))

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

const slugs = process.argv.slice(2).filter((arg) => !arg.startsWith('--'))
if (slugs.length === 0) {
  console.error('Usage: node scripts/extract-vue-spec.mjs <component-slug> [...]')
  process.exit(1)
}

if (!fs.existsSync(vueUiRoot)) {
  console.error(`Vue Varlet reference repo not found at: ${vueUiRoot}`)
  process.exit(1)
}

const outputs = slugs.map((slug) => formatSpecForSlug(slug))
console.log(outputs.join('\n\n---\n\n'))
