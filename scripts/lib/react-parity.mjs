import fs from 'node:fs'
import path from 'node:path'

/**
 * Lists non-test React component source files in stable order.
 */
export function listReactSourceFiles(compDir) {
  const results = []
  const entries = fs.readdirSync(compDir, { withFileTypes: true })
  for (const entry of entries) {
    const full = path.join(compDir, entry.name)
    if (entry.isDirectory()) {
      results.push(...listReactSourceFiles(full))
    } else if (
      entry.isFile() &&
      !entry.name.includes('.test.') &&
      !entry.name.includes('.spec.') &&
      (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx') || entry.name.endsWith('.css'))
    ) {
      results.push(full)
    }
  }
  return results.sort()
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

function findClosingParen(source, openIndex) {
  let depth = 0
  let i = openIndex
  while (i < source.length) {
    const ch = source[i]
    if (ch === '"' || ch === "'" || ch === '`') {
      i = skipQuoted(source, i)
      continue
    }
    if (ch === '(') {
      depth += 1
    } else if (ch === ')') {
      depth -= 1
      if (depth === 0) {
        return i
      }
    }
    i += 1
  }
  return -1
}

function splitTopLevelArgs(source) {
  const args = []
  let current = ''
  let depth = 0
  let i = 0
  while (i < source.length) {
    const ch = source[i]
    if (ch === '"' || ch === "'" || ch === '`') {
      const end = skipQuoted(source, i)
      current += source.slice(i, end)
      i = end
      continue
    }
    if (ch === '(' || ch === '[' || ch === '{') {
      depth += 1
    } else if (ch === ')' || ch === ']' || ch === '}') {
      depth = Math.max(0, depth - 1)
    }
    if (ch === ',' && depth === 0) {
      args.push(current.trim())
      current = ''
    } else {
      current += ch
    }
    i += 1
  }
  if (current.trim()) {
    args.push(current.trim())
  }
  return args
}

function collectFormatElevationLevels(content, levels) {
  const marker = 'formatElevation'
  let index = 0
  while ((index = content.indexOf(marker, index)) !== -1) {
    const before = content[index - 1]
    if (before && /[A-Za-z0-9_$]/.test(before)) {
      index += marker.length
      continue
    }
    let openIndex = index + marker.length
    while (/\s/.test(content[openIndex] ?? '')) {
      openIndex += 1
    }
    if (content[openIndex] !== '(') {
      index += marker.length
      continue
    }
    const closeIndex = findClosingParen(content, openIndex)
    if (closeIndex === -1) {
      break
    }
    const args = splitTopLevelArgs(content.slice(openIndex + 1, closeIndex))
    if (args[0] && /^\d+$/.test(args[0])) {
      levels.add(args[0])
    } else {
      const level = args.length > 1 ? args[1] : '2'
      if (/^\d+$/.test(level)) {
        levels.add(level)
      }
    }
    index = closeIndex + 1
  }
}

function hasHoverStateLayer(content) {
  // Accept the shared state-layer utility, runtime hover overlays, and existing hover/highlight
  // background layers. Incorrect hover opacities are tracked separately by the Rule 8 baseline.
  return (
    /\bvar-state-layer\b/.test(content) ||
    /\buseHover\b/.test(content) ||
    /\bhover:bg-/.test(content) ||
    /\bhover:before:opacity-\[var\(--opacity-hover\)\]/.test(content) ||
    /\bdata-\[highlighted\]:bg-/.test(content)
  )
}

/**
 * Detects Vue-parity feature flags in React component sources.
 */
export function detectReactFeatureFlags(files) {
  let hasRipple = false
  let hasHoverOverlay = false
  let hasVarElevation = false
  const elevationLevels = new Set()

  for (const filePath of files) {
    const content = fs.readFileSync(filePath, 'utf8')
    if (/\buseRipple\b|<Ripple\b/.test(content)) {
      hasRipple = true
    }
    if (hasHoverStateLayer(content)) {
      hasHoverOverlay = true
    }
    if (/\bshadow-elevation-\d+\b|\bformatElevation\b/.test(content)) {
      hasVarElevation = true
    }
    for (const match of content.matchAll(/(?<![\w:-])shadow-elevation-(\d+)(?!\d)/g)) {
      elevationLevels.add(match[1])
    }
    collectFormatElevationLevels(content, elevationLevels)
  }

  return {
    hasRipple,
    hasHoverOverlay,
    hasVarElevation,
    elevationLevels: [...elevationLevels].sort((a, b) => Number(a) - Number(b)),
  }
}
