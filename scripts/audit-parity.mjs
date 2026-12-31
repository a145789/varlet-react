import fs from 'node:fs'
import path from 'node:path'

const repoRoot = path.resolve(import.meta.dirname, '..')
const reactComponentsRoot = path.join(repoRoot, 'packages/varlet-react/src/components')
const demosRoot = path.join(repoRoot, 'apps/docs/demos')
const reactAnimationsCssPath = path.join(
  repoRoot,
  'packages/varlet-react/src/styles/animations.css',
)
const vueUiRoot = 'd:/work_space/fork/varlet/packages/varlet-ui/src'

const jsonMode = process.argv.includes('--json')

const P2_COMPONENTS = [
  'pull-refresh',
  'swipe',
  'index-bar',
  'back-top',
  'breadcrumbs',
  'pagination',
  'data-table',
  'table',
  'tree-menu',
  'countdown',
  'count-to',
  'watermark',
  'signature',
  'drag',
  'paper',
  'image',
  'link',
  'code',
  'ellipsis',
  'loading-bar',
  'sticky',
  'space',
  'layout',
]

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

function getLineNumber(text, index) {
  let line = 1
  for (let i = 0; i < index; i += 1) {
    if (text[i] === '\n') {
      line += 1
    }
  }
  return line
}

function listReactSourceFiles(compDir) {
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

function listVueSourceFiles(slug) {
  const dirs = vueDirAliases[slug] ?? [slug]
  const files = []
  for (const dirName of dirs) {
    const dir = path.join(vueUiRoot, dirName)
    if (!fs.existsSync(dir)) {
      continue
    }
    const entries = fs.readdirSync(dir, { withFileTypes: true })
    for (const entry of entries) {
      if (
        entry.isFile() &&
        (entry.name.endsWith('.vue') ||
          entry.name.endsWith('.tsx') ||
          entry.name.endsWith('.ts') ||
          entry.name.endsWith('.less'))
      ) {
        files.push(path.join(dir, entry.name))
      }
    }
  }
  return files.sort()
}

function analyzeVueComponent(slug) {
  const files = listVueSourceFiles(slug)
  let hasRipple = false
  let hasHoverOverlay = false
  let hasElevation = false
  let hasTransition = false
  let hasEasing = false
  let hasKeyframes = false
  const elevationLevels = new Set()

  for (const filePath of files) {
    const content = fs.readFileSync(filePath, 'utf8')
    if (/\bv-ripple\b/.test(content)) {
      hasRipple = true
    }
    if (/\b(var-hover-overlay|hover-overlay|v-hover)\b/.test(content)) {
      hasHoverOverlay = true
    }
    if (/\bvar-elevation\b/.test(content) || /\bformatElevation\s*\(/.test(content)) {
      hasElevation = true
      for (const match of content.matchAll(/\bformatElevation\s*\([^,)]+,\s*(\d+)\)/g)) {
        elevationLevels.add(match[1])
      }
    }
    if (filePath.endsWith('.less') && /\btransition(?:-property|-duration)?\s*:/.test(content)) {
      hasTransition = true
    }
    if (filePath.endsWith('.less') && /cubic-bezier\(|var\(--cubic-bezier\)/.test(content)) {
      hasEasing = true
    }
    if (filePath.endsWith('.vue') && /<transition\b/.test(content)) {
      hasTransition = true
      hasEasing = true
    }
    if (filePath.endsWith('.less') && /@keyframes\s+[a-zA-Z0-9_-]+/.test(content)) {
      hasKeyframes = true
    }
  }

  return {
    exists: files.length > 0,
    hasRipple,
    hasHoverOverlay,
    hasElevation,
    elevationLevels: [...elevationLevels].sort(),
    hasTransition,
    hasEasing,
    hasKeyframes,
  }
}

function loadAnimationTokens() {
  const tokens = new Set()
  if (!fs.existsSync(reactAnimationsCssPath)) {
    return tokens
  }
  const css = fs.readFileSync(reactAnimationsCssPath, 'utf8')
  for (const match of css.matchAll(/@keyframes\s+(var-[a-zA-Z0-9_-]+)/g)) {
    tokens.add(match[1])
  }
  for (const match of css.matchAll(
    /\.(var-[a-zA-Z0-9_-]+)(?:::?\w+)?\s*\{[^}]*animation\s*:\s*var-/g,
  )) {
    tokens.add(match[1])
  }
  // Support Tailwind v4 `@utility var-* { ... }` blocks with nested selectors / @media rules
  const utilityRe = /@utility\s+(var-[a-zA-Z0-9_-]+)\s*\{/g
  let m = utilityRe.exec(css)
  while (m !== null) {
    let depth = 1
    let idx = m.index + m[0].length
    while (idx < css.length && depth > 0) {
      if (css[idx] === '{') {
        depth += 1
      } else if (css[idx] === '}') {
        depth -= 1
      }
      idx += 1
    }
    const body = css.slice(m.index + m[0].length, idx - 1)
    if (/animation\s*:\s*var-/.test(body)) {
      tokens.add(m[1])
    }
    m = utilityRe.exec(css)
  }
  return tokens
}

function analyzeReactComponent(slug, animationTokens) {
  const compDir = path.join(reactComponentsRoot, slug)
  const files = listReactSourceFiles(compDir)

  const placeholderAnims = []
  const tailwindShadows = []
  const abruptUnmounts = []

  let hasRipple = false
  let hasStartingStyle = false
  let hasEndingStyle = false
  let hasCubicBezier = false
  let hasVarKeyframe = false
  let hasVarElevation = false
  let isOverlayOrAnimated = false

  for (const filePath of files) {
    const content = fs.readFileSync(filePath, 'utf8')
    const relPath = path.relative(repoRoot, filePath).replace(/\\/g, '/')

    if (/\buseRipple\b|<Ripple\b/.test(content)) {
      hasRipple = true
    }
    if (content.includes('data-[starting-style]') || /\bstarting:/.test(content)) {
      hasStartingStyle = true
    }
    if (content.includes('data-[ending-style]')) {
      hasEndingStyle = true
    }
    if (
      content.includes('cubic-bezier(') ||
      content.includes('var(--cubic-bezier)') ||
      content.includes('ease-standard') ||
      content.includes('ease-ripple')
    ) {
      hasCubicBezier = true
    }
    for (const token of animationTokens) {
      if (content.includes(token)) {
        hasVarKeyframe = true
        break
      }
    }
    if (/\bvar-elevation-\d+\b|\bformatElevation\b/.test(content)) {
      hasVarElevation = true
    }

    if (
      /data-\[open\]|data-open/.test(content) ||
      /@base-ui\/react\/(dialog|alert-dialog|menu|popover|tooltip|select|combobox|accordion|collapsible|toast)/.test(
        content,
      )
    ) {
      isOverlayOrAnimated = true
    }

    // (a) Tailwind animate-pulse / animate-bounce / animate-spin
    if (filePath.endsWith('.styles.ts') || filePath.endsWith('.tsx')) {
      for (const match of content.matchAll(/\banimate-(pulse|bounce|spin)\b/g)) {
        const line = getLineNumber(content, match.index)
        placeholderAnims.push({ file: relPath, line, match: match[0] })
      }
    }

    // (b) Tailwind shadow-(sm|md|lg|xl|2xl)
    if (filePath.endsWith('.styles.ts') || filePath.endsWith('.tsx')) {
      for (const match of content.matchAll(/\bshadow-(sm|md|lg|xl|2xl)\b/g)) {
        const line = getLineNumber(content, match.index)
        tailwindShadows.push({ file: relPath, line, match: match[0] })
      }
    }

    // (c) Abrupt `if (!open) return null` / `if (!show) return null` (including multiline braces)
    if (filePath.endsWith('.tsx')) {
      const unmountRegex =
        /\bif\s*\(\s*!([^)]*\b(?:open|show|visible|isOpen)\b[^)]*)\)\s*(?:\{\s*)?return\s+null\b/g
      for (const match of content.matchAll(unmountRegex)) {
        const line = getLineNumber(content, match.index)
        const snippet = match[0].replace(/\s+/g, ' ').trim()
        abruptUnmounts.push({ file: relPath, line, match: snippet })
      }
    }
  }

  return {
    slug,
    placeholderAnims,
    tailwindShadows,
    abruptUnmounts,
    hasRipple,
    hasStartingStyle,
    hasEndingStyle,
    hasCubicBezier,
    hasVarKeyframe,
    hasVarElevation,
    isOverlayOrAnimated,
  }
}

const GENERIC_TYPE_WRAPPER_RE =
  /^(?:Pick|Omit|Record|Extract|Exclude|Partial|Required|ReturnType)\s*</

function stripComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function hasLiteralValue(text, value) {
  if (!text) {
    return false
  }
  const escaped = escapeRegExp(value)
  const re = new RegExp(`(['"\`])${escaped}\\1|(?:^|[{,\\s])${escaped}\\s*:`)
  return re.test(text)
}

function parseVueStringUnions(content) {
  const results = []
  const re =
    /export\s+type\s+(\w+)\s*=\s*([\s\S]*?)(?=\r?\n\r?\n|\r?\nexport\b|\r?\nconst\b|\r?\ninterface\b|\r?\nfunction\b|\r?\n\/\/\s*internal\b|;|$)/g

  for (const match of content.matchAll(re)) {
    const name = match[1]
    const body = stripComments(match[2]).trim()
    if (!body || GENERIC_TYPE_WRAPPER_RE.test(body)) {
      continue
    }

    const parts = []
    let current = ''
    let depth = 0
    for (const ch of body) {
      if (ch === '<' || ch === '(' || ch === '{' || ch === '[') {
        depth += 1
      } else if (ch === '>' || ch === ')' || ch === '}' || ch === ']') {
        depth = Math.max(0, depth - 1)
      }
      if (ch === '|' && depth === 0) {
        parts.push(current.trim())
        current = ''
      } else {
        current += ch
      }
    }
    if (current.trim()) {
      parts.push(current.trim())
    }

    const values = []
    for (const part of parts) {
      const literal = part.match(/^['"]([^'"]+)['"]$/)
      if (literal) {
        values.push(literal[1])
      }
    }

    const uniqueValues = [...new Set(values)]
    if (uniqueValues.length >= 2) {
      results.push({ name, values: uniqueValues })
    }
  }

  return results
}

function resolveLocalModulePath(fromDir, specifier) {
  if (!specifier.startsWith('.')) {
    return null
  }
  const base = path.resolve(fromDir, specifier)
  const candidates = [
    base,
    `${base}.ts`,
    `${base}.tsx`,
    path.join(base, 'index.ts'),
    path.join(base, 'index.tsx'),
  ]
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate
    }
  }
  return null
}

function extractExportedTypeDef(filePath, typeName, visited = new Set(), depth = 0) {
  const visitKey = `${filePath}::${typeName}`
  if (depth > 4 || visited.has(visitKey) || !fs.existsSync(filePath)) {
    return ''
  }
  visited.add(visitKey)

  const content = fs.readFileSync(filePath, 'utf8')
  const escaped = escapeRegExp(typeName)
  const defRe = new RegExp(
    `export\\s+type\\s+${escaped}\\s*=\\s*([\\s\\S]*?)(?=\\r?\\n\\r?\\n|\\r?\\nexport\\b|\\r?\\nconst\\b|\\r?\\ninterface\\b|\\r?\\nfunction\\b|;|$)`,
  )
  const defMatch = content.match(defRe)
  if (defMatch) {
    const rhs = stripComments(defMatch[1]).trim()
    // Follow direct type alias like `export type InputVariant = FieldVariant`
    if (/^[A-Za-z_]\w*$/.test(rhs)) {
      const aliasImportRe = new RegExp(
        `import\\s+(?:type\\s+)?\\{[^}]*\\b${escapeRegExp(rhs)}\\b[^}]*\\}\\s+from\\s+['"]([^'"]+)['"]`,
      )
      const aliasImport = content.match(aliasImportRe)
      if (aliasImport) {
        const nextFile = resolveLocalModulePath(path.dirname(filePath), aliasImport[1])
        if (nextFile) {
          return `${defMatch[0]}\n${extractExportedTypeDef(nextFile, rhs, visited, depth + 1)}`
        }
      }
    }
    return defMatch[0]
  }

  // Follow barrel re-exports like `export type { DatePickerType } from './date-picker'`
  const reExportRe = /export\s+(?:type\s+)?\{([^}]+)\}\s+from\s+['"]([^'"]+)['"]/g
  for (const match of content.matchAll(reExportRe)) {
    const specifiers = match[1].split(',').map((item) => item.replace(/^type\s+/, '').trim())
    for (const spec of specifiers) {
      const [origName, localAlias] = spec.split(/\s+as\s+/).map((part) => part.trim())
      if ((localAlias ?? origName) === typeName) {
        const nextFile = resolveLocalModulePath(path.dirname(filePath), match[2])
        if (nextFile) {
          return extractExportedTypeDef(nextFile, origName, visited, depth + 1)
        }
      }
    }
  }

  return ''
}

function collectReactTypeContext(compDir) {
  const files = listReactSourceFiles(compDir).filter(
    (filePath) => filePath.endsWith('.ts') || filePath.endsWith('.tsx'),
  )
  const chunks = []
  const importedDefs = []
  const visited = new Set()

  for (const filePath of files) {
    const content = fs.readFileSync(filePath, 'utf8')
    chunks.push(content)
    const fileDir = path.dirname(filePath)
    const importRe = /import\s+(?:type\s+)?\{([^}]+)\}\s+from\s+['"]([^'"]+)['"]/g
    for (const match of content.matchAll(importRe)) {
      const targetFile = resolveLocalModulePath(fileDir, match[2])
      if (!targetFile) {
        continue
      }
      const specifiers = match[1].split(',').map((item) => item.replace(/^type\s+/, '').trim())
      for (const spec of specifiers) {
        const origName = spec.split(/\s+as\s+/)[0].trim()
        if (!origName) {
          continue
        }
        const def = extractExportedTypeDef(targetFile, origName, visited, 0)
        if (def) {
          importedDefs.push(def)
        }
      }
    }
  }

  return `${chunks.join('\n')}\n${importedDefs.join('\n')}`
}

function readDemoSourceText(slug) {
  const dir = path.join(demosRoot, slug)
  if (!fs.existsSync(dir)) {
    return ''
  }
  const chunks = []
  const stack = [dir]
  while (stack.length > 0) {
    const current = stack.pop()
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name)
      if (entry.isDirectory()) {
        stack.push(full)
      } else if (entry.isFile() && (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx'))) {
        chunks.push(fs.readFileSync(full, 'utf8'))
      }
    }
  }
  return chunks.join('\n')
}

function isIgnoredVueUnion(unionName) {
  // React Hook / Form validation idioms and internal keyboard helper unions
  return unionName.endsWith('ValidateTrigger') || /KeyArrow/.test(unionName)
}

function isIntentionalReactMapping(unionName, value, reactTypeContext) {
  if (value === 'error' && hasLiteralValue(reactTypeContext, 'danger')) {
    return true
  }
  if (value === 'normal' || value === 'default') {
    return true
  }
  if (
    unionName === 'CardVariant' &&
    value === 'standard' &&
    hasLiteralValue(reactTypeContext, 'elevated')
  ) {
    return true
  }
  return false
}

function analyzeVariantParity(slug) {
  const dirs = vueDirAliases[slug] ?? [slug]
  const compDir = path.join(reactComponentsRoot, slug)
  const reactTypeContext = collectReactTypeContext(compDir)
  const demoText = readDemoSourceText(slug)

  const vueExampleChunks = []
  for (const dirName of dirs) {
    const examplePath = path.join(vueUiRoot, dirName, 'example/index.vue')
    if (fs.existsSync(examplePath)) {
      vueExampleChunks.push(fs.readFileSync(examplePath, 'utf8'))
    }
  }
  const vueExampleText = vueExampleChunks.join('\n')

  let checkedUnions = 0
  const items = []

  for (const dirName of dirs) {
    const propsPath = path.join(vueUiRoot, dirName, 'props.ts')
    if (!fs.existsSync(propsPath)) {
      continue
    }
    const unions = parseVueStringUnions(fs.readFileSync(propsPath, 'utf8'))
    for (const union of unions) {
      if (isIgnoredVueUnion(union.name)) {
        continue
      }
      checkedUnions += 1

      const missingInComponent = []
      const missingInDemo = []

      for (const value of union.values) {
        if (isIntentionalReactMapping(union.name, value, reactTypeContext)) {
          continue
        }
        if (!hasLiteralValue(reactTypeContext, value)) {
          missingInComponent.push(value)
        }
        if (
          vueExampleText &&
          hasLiteralValue(vueExampleText, value) &&
          !hasLiteralValue(demoText, value)
        ) {
          missingInDemo.push(value)
        }
      }

      if (missingInComponent.length > 0 || missingInDemo.length > 0) {
        items.push({
          slug,
          vueFile: `${dirName}/props.ts`,
          unionName: union.name,
          vueValues: union.values,
          missingInComponent,
          missingInDemo,
        })
      }
    }
  }

  return { checkedUnions, items }
}

function buildReport() {
  const reactSlugs = fs
    .readdirSync(reactComponentsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()

  const vueExists = fs.existsSync(vueUiRoot)
  const animationTokens = loadAnimationTokens()
  const components = []

  const allPlaceholderAnims = []
  const allTailwindShadows = []
  const allAbruptUnmounts = []
  const allMissingRipple = []
  const allMissingMotion = []
  const allVariantParity = []
  let checkedVariantUnions = 0

  for (const slug of reactSlugs) {
    const react = analyzeReactComponent(slug, animationTokens)
    const vue = vueExists
      ? analyzeVueComponent(slug)
      : {
          exists: false,
          hasRipple: false,
          hasHoverOverlay: false,
          hasElevation: false,
          elevationLevels: [],
          hasTransition: false,
          hasEasing: false,
          hasKeyframes: false,
        }

    const missingRipple = vue.hasRipple && !react.hasRipple
    const needsMotion =
      react.isOverlayOrAnimated ||
      vue.hasEasing ||
      vue.hasKeyframes ||
      react.abruptUnmounts.length > 0
    const missingStartingStyle = !react.hasStartingStyle && !react.hasEndingStyle
    const missingCubicBezier = !react.hasCubicBezier
    const missingMotion =
      needsMotion && missingStartingStyle && missingCubicBezier && !react.hasVarKeyframe
    const missingElevation = vue.hasElevation && !react.hasVarElevation
    const variantResult = vueExists ? analyzeVariantParity(slug) : { checkedUnions: 0, items: [] }
    checkedVariantUnions += variantResult.checkedUnions
    allVariantParity.push(...variantResult.items)

    allPlaceholderAnims.push(...react.placeholderAnims.map((item) => ({ slug, ...item })))
    allTailwindShadows.push(...react.tailwindShadows.map((item) => ({ slug, ...item })))
    allAbruptUnmounts.push(...react.abruptUnmounts.map((item) => ({ slug, ...item })))
    if (missingRipple) {
      allMissingRipple.push(slug)
    }
    if (missingMotion) {
      allMissingMotion.push({
        slug,
        vueTransition: vue.hasTransition,
        vueKeyframes: vue.hasKeyframes,
        reactAnimated: react.isOverlayOrAnimated,
        abruptCount: react.abruptUnmounts.length,
      })
    }

    const gapCount =
      react.placeholderAnims.length +
      react.tailwindShadows.length +
      react.abruptUnmounts.length +
      (missingRipple ? 1 : 0) +
      (missingMotion ? 1 : 0)

    components.push({
      slug,
      isP2: P2_COMPONENTS.includes(slug),
      vue,
      react: {
        placeholderAnimCount: react.placeholderAnims.length,
        tailwindShadowCount: react.tailwindShadows.length,
        abruptUnmountCount: react.abruptUnmounts.length,
        hasRipple: react.hasRipple,
        hasStartingStyle: react.hasStartingStyle,
        hasEndingStyle: react.hasEndingStyle,
        hasCubicBezier: react.hasCubicBezier,
        hasVarKeyframe: react.hasVarKeyframe,
        hasVarElevation: react.hasVarElevation,
        isOverlayOrAnimated: react.isOverlayOrAnimated,
      },
      gaps: {
        missingRipple,
        missingMotion,
        missingElevation,
        total: gapCount,
      },
    })
  }

  const p2Summary = P2_COMPONENTS.map((slug) => {
    const found = components.find((item) => item.slug === slug)
    if (!found) {
      return {
        slug,
        exists: false,
        placeholderAnim: 0,
        shadow: 0,
        abrupt: 0,
        missingRipple: false,
        missingMotion: false,
        missingElevation: false,
        vueHoverOverlay: false,
        vueKeyframes: false,
        total: 0,
      }
    }
    return {
      slug,
      exists: true,
      placeholderAnim: found.react.placeholderAnimCount,
      shadow: found.react.tailwindShadowCount,
      abrupt: found.react.abruptUnmountCount,
      missingRipple: found.gaps.missingRipple,
      missingMotion: found.gaps.missingMotion,
      missingElevation: found.gaps.missingElevation,
      vueHoverOverlay: found.vue.hasHoverOverlay,
      vueKeyframes: found.vue.hasKeyframes,
      vueElevationLevels: found.vue.elevationLevels,
      total: found.gaps.total,
    }
  }).sort(
    (a, b) =>
      b.total - a.total ||
      Number(b.missingElevation) - Number(a.missingElevation) ||
      a.slug.localeCompare(b.slug),
  )

  const variantComponentGapCount = allVariantParity.filter(
    (item) => item.missingInComponent.length > 0,
  ).length
  const variantDemoGapCount = allVariantParity.filter(
    (item) => item.missingInDemo.length > 0,
  ).length

  return {
    vueRepoAvailable: vueExists,
    totalComponents: reactSlugs.length,
    summary: {
      placeholderAnims: allPlaceholderAnims.length,
      tailwindShadows: allTailwindShadows.length,
      abruptUnmounts: allAbruptUnmounts.length,
      missingRipple: allMissingRipple.length,
      missingMotion: allMissingMotion.length,
      variantParityUnions: checkedVariantUnions,
      variantParityComponentGaps: variantComponentGapCount,
      variantParityDemoGaps: variantDemoGapCount,
    },
    details: {
      placeholderAnims: allPlaceholderAnims,
      tailwindShadows: allTailwindShadows,
      abruptUnmounts: allAbruptUnmounts,
      missingRipple: allMissingRipple,
      missingMotion: allMissingMotion,
    },
    variantParity: {
      checkedUnions: checkedVariantUnions,
      componentGapCount: variantComponentGapCount,
      demoGapCount: variantDemoGapCount,
      items: allVariantParity,
    },
    p2Summary,
    components,
  }
}

function printMarkdown(report) {
  console.log('# varlet-react Visual & Motion Parity Audit')
  console.log('')
  console.log(
    `Scanned **${report.totalComponents}** React components` +
      (report.vueRepoAvailable
        ? ` vs Vue Varlet (\`${vueUiRoot}\`).`
        : ' _(Vue Varlet reference repo not found; Vue comparisons skipped)._'),
  )
  console.log('')
  console.log('## Summary')
  console.log('')
  console.log('| Category | Count |')
  console.log('| --- | ---: |')
  console.log(
    `| a) Placeholder animations (\`animate-pulse/bounce/spin\`) | ${report.summary.placeholderAnims} |`,
  )
  console.log(
    `| b) Tailwind shadows (\`shadow-sm/md/lg/xl/2xl\`) | ${report.summary.tailwindShadows} |`,
  )
  console.log(
    `| c) Abrupt unmounts (\`if (!open/show) return null\`) | ${report.summary.abruptUnmounts} |`,
  )
  console.log(`| d) Missing ripple vs Vue \`v-ripple\` | ${report.summary.missingRipple} |`)
  console.log(
    `| e) Missing \`data-[starting-style]\` / \`cubic-bezier\` | ${report.summary.missingMotion} |`,
  )
  console.log(
    `| g) Variant parity: unions w/ \`missingInComponent\` (${report.summary.variantParityUnions} checked) | ${report.summary.variantParityComponentGaps} |`,
  )
  console.log(
    `| g) Variant parity: unions w/ \`missingInDemo\` (${report.summary.variantParityUnions} checked) | ${report.summary.variantParityDemoGaps} |`,
  )
  console.log('')

  console.log('## a) Placeholder Animations (`animate-pulse` / `animate-bounce` / `animate-spin`)')
  console.log('')
  if (report.details.placeholderAnims.length === 0) {
    console.log('_None._')
  } else {
    console.log('| Component | Location | Match |')
    console.log('| --- | --- | --- |')
    for (const item of report.details.placeholderAnims) {
      console.log(`| \`${item.slug}\` | \`${item.file}:${item.line}\` | \`${item.match}\` |`)
    }
  }
  console.log('')

  console.log('## b) Tailwind Shadows (`shadow-sm|md|lg|xl|2xl`)')
  console.log('')
  if (report.details.tailwindShadows.length === 0) {
    console.log('_None._')
  } else {
    console.log('| Component | Location | Match |')
    console.log('| --- | --- | --- |')
    for (const item of report.details.tailwindShadows) {
      console.log(`| \`${item.slug}\` | \`${item.file}:${item.line}\` | \`${item.match}\` |`)
    }
  }
  console.log('')

  console.log('## c) Abrupt Unmounts (`if (!open/show/visible) return null`)')
  console.log('')
  if (report.details.abruptUnmounts.length === 0) {
    console.log('_None._')
  } else {
    console.log('| Component | Location | Snippet |')
    console.log('| --- | --- | --- |')
    for (const item of report.details.abruptUnmounts) {
      console.log(`| \`${item.slug}\` | \`${item.file}:${item.line}\` | \`${item.match}\` |`)
    }
  }
  console.log('')

  console.log('## d) Missing Ripple vs Vue `v-ripple`')
  console.log('')
  if (report.details.missingRipple.length === 0) {
    console.log('_None._')
  } else {
    console.log(report.details.missingRipple.map((slug) => `\`${slug}\``).join(', '))
  }
  console.log('')

  console.log('## e) Missing `data-[starting-style]` / `cubic-bezier` (Overlay / Animated)')
  console.log('')
  if (report.details.missingMotion.length === 0) {
    console.log('_None._')
  } else {
    console.log(
      '| Component | Vue transition | Vue `@keyframes` | React animated | Abrupt unmount |',
    )
    console.log('| --- | :---: | :---: | :---: | ---: |')
    for (const item of report.details.missingMotion) {
      console.log(
        `| \`${item.slug}\` | ${item.vueTransition ? 'yes' : '-'} | ${item.vueKeyframes ? 'yes' : '-'} | ${item.reactAnimated ? 'yes' : '-'} | ${item.abruptCount} |`,
      )
    }
  }
  console.log('')

  console.log('## f) P2 Remaining Components Spotlight (Prioritized for Wave 2)')
  console.log('')
  console.log(
    '| Component | Total Gaps | Anim | Shadow | Abrupt | Ripple | Motion | Elev Note | Vue Hints |',
  )
  console.log('| --- | ---: | ---: | ---: | ---: | :---: | :---: | :---: | --- |')
  for (const row of report.p2Summary) {
    if (!row.exists) {
      console.log(`| \`${row.slug}\` | - | - | - | - | - | - | - | _missing in React_ |`)
      continue
    }
    const hints = []
    if (row.vueHoverOverlay) {
      hints.push('hover-overlay')
    }
    if (row.vueKeyframes) {
      hints.push('@keyframes')
    }
    const elevNote = row.missingElevation
      ? row.vueElevationLevels?.length > 0
        ? `miss (${row.vueElevationLevels.join(',')})`
        : 'miss'
      : '-'
    console.log(
      `| \`${row.slug}\` | **${row.total}** | ${row.placeholderAnim || '-'} | ${row.shadow || '-'} | ${row.abrupt || '-'} | ${row.missingRipple ? 'miss' : '-'} | ${row.missingMotion ? 'miss' : '-'} | ${elevNote} | ${hints.join(', ') || '-'} |`,
    )
  }
  console.log('')

  console.log('## g) Variant & Demo Coverage Parity vs Vue `props.ts` / `example/index.vue`')
  console.log('')
  if (report.variantParity.items.length === 0) {
    console.log('_None._')
  } else {
    console.log('| Component | Vue Union | Missing in Component | Missing in Demo |')
    console.log('| --- | --- | --- | --- |')
    for (const item of report.variantParity.items) {
      const compMiss =
        item.missingInComponent.length > 0
          ? item.missingInComponent.map((v) => `\`${v}\``).join(', ')
          : '-'
      const demoMiss =
        item.missingInDemo.length > 0 ? item.missingInDemo.map((v) => `\`${v}\``).join(', ') : '-'
      console.log(`| \`${item.slug}\` | \`${item.unionName}\` | ${compMiss} | ${demoMiss} |`)
    }
  }
}

const report = buildReport()
if (jsonMode) {
  console.log(JSON.stringify(report, null, 2))
} else {
  printMarkdown(report)
}
