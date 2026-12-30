import fs from 'node:fs'
import path from 'node:path'

const repoRoot = path.resolve(import.meta.dirname, '..')
const reactComponentsRoot = path.join(repoRoot, 'packages/varlet-react/src/components')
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
    if (content.includes('cubic-bezier(') || content.includes('var(--cubic-bezier)')) {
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

  return {
    vueRepoAvailable: vueExists,
    totalComponents: reactSlugs.length,
    summary: {
      placeholderAnims: allPlaceholderAnims.length,
      tailwindShadows: allTailwindShadows.length,
      abruptUnmounts: allAbruptUnmounts.length,
      missingRipple: allMissingRipple.length,
      missingMotion: allMissingMotion.length,
    },
    details: {
      placeholderAnims: allPlaceholderAnims,
      tailwindShadows: allTailwindShadows,
      abruptUnmounts: allAbruptUnmounts,
      missingRipple: allMissingRipple,
      missingMotion: allMissingMotion,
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
}

const report = buildReport()
if (jsonMode) {
  console.log(JSON.stringify(report, null, 2))
} else {
  printMarkdown(report)
}
