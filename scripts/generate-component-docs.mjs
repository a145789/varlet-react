import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(__dirname, '..')
const pkgRoot = path.join(repoRoot, 'packages/varlet-react')
const srcRoot = path.join(pkgRoot, 'src')
const distRoot = path.join(pkgRoot, 'dist')
const distManifestPath = path.join(distRoot, 'style-manifest.json')
const docsZhDir = path.join(repoRoot, 'apps/docs/docs/zh/components')
const docsEnDir = path.join(repoRoot, 'apps/docs/docs/en/components')
const zhDescPath = path.join(__dirname, 'docs-recipes/zh-descriptions.json')

const isCheckMode = process.argv.includes('--check')

const HOOK_SLUGS = {
  ripple: {
    file: 'hooks/use-ripple.ts',
    dtsFile: 'hooks/use-ripple.d.ts',
    exportName: 'useRipple',
    cssNote:
      'uses `var-ripple` utility from `theme.css` / `animations.css` (no separate `styles/<slug>.css`)',
    cssNoteZh:
      '依赖 `theme.css` / `animations.css` 中的 `var-ripple` 工具类（无独立 `styles/<slug>.css`）',
  },
  lazy: {
    file: 'hooks/use-in-view.ts',
    dtsFile: 'hooks/use-in-view.d.ts',
    exportName: 'useInView',
    cssNote: 'none (pure JS hook, no CSS required)',
    cssNoteZh: '无需额外 CSS（纯 JS Hook）',
  },
  hover: {
    file: 'hooks/use-hover.ts',
    dtsFile: 'hooks/use-hover.d.ts',
    exportName: 'useHover',
    cssNote: 'none (pure JS hook, no CSS required)',
    cssNoteZh: '无需额外 CSS（纯 JS Hook）',
  },
}

const IMPERATIVE_HOST_SLUGS = new Set([
  'dialog',
  'snackbar',
  'action-sheet',
  'image-preview',
  'loading-bar',
  'picker',
])

const CONTEXT_PATTERNS = [
  {
    re: /\busePortalContainer\b/,
    label:
      '`usePortalContainer()` (inherits nearest `<VarletProvider>` theme & `<StyleProvider displayContents>` vars)',
    labelZh:
      '`usePortalContainer()`（自动继承最近的 `<VarletProvider>` 主题与 `<StyleProvider displayContents>` 变量）',
  },
  {
    re: /\buseLocale\b/,
    label: '`useLocale()` (reads `<VarletProvider>` locale)',
    labelZh: '`useLocale()`（读取 `<VarletProvider>` 国际化文案）',
  },
  {
    re: /\buseTheme\b/,
    label: '`useTheme()` (reads `<VarletProvider>` resolved theme)',
    labelZh: '`useTheme()`（读取 `<VarletProvider>` 当前主题）',
  },
  {
    re: /\buseVarletContext\b/,
    label: '`useVarletContext()` (reads `<VarletProvider>` theme/locale/ripple/defaults)',
    labelZh: '`useVarletContext()`（读取 `<VarletProvider>` 主题/语言/水波纹/默认值）',
  },
  {
    re: /\buseFormContext\b/,
    label: '`useFormContext()` (inherits `disabled`/`readOnly` from `<Form>`)',
    labelZh: '`useFormContext()`（继承 `<Form>` 的 `disabled`/`readOnly`）',
  },
  {
    re: /\buseButtonGroupContext\b/,
    label:
      '`useButtonGroupContext()` (inherits `variant`/`color`/`size`/`elevation` from `<ButtonGroup>`)',
    labelZh:
      '`useButtonGroupContext()`（继承 `<ButtonGroup>` 的 `variant`/`color`/`size`/`elevation`）',
  },
  {
    re: /\buseAvatarGroupContext\b/,
    label: '`AvatarGroup` context',
    labelZh: '`AvatarGroup` 上下文',
  },
  {
    re: /\buseRipple\b/,
    label: '`useRipple()` (honors `<VarletProvider ripple>`)',
    labelZh: '`useRipple()`（遵循 `<VarletProvider ripple>` 全局开关）',
  },
]

const SKIP_HELPER_TYPES = new Set([
  'ReactNode',
  'ReactElement',
  'Ref',
  'RefObject',
  'CSSProperties',
  'HTMLAttributes',
  'ButtonHTMLAttributes',
  'InputHTMLAttributes',
  'TextareaHTMLAttributes',
  'AnchorHTMLAttributes',
  'ImgHTMLAttributes',
  'TableHTMLAttributes',
  'TdHTMLAttributes',
  'ThHTMLAttributes',
  'TrHTMLAttributes',
  'FormEventHandler',
  'MouseEvent',
  'MouseEventHandler',
  'KeyboardEvent',
  'PointerEvent',
  'FocusEvent',
  'ChangeEvent',
  'UIEvent',
  'DragEvent',
  'WheelEvent',
  'HTMLElement',
  'HTMLDivElement',
  'HTMLButtonElement',
  'HTMLInputElement',
  'HTMLTextAreaElement',
  'HTMLAnchorElement',
  'HTMLImageElement',
  'HTMLSpanElement',
  'HTMLTableElement',
  'HTMLCanvasElement',
  'HTMLFormElement',
  'Element',
  'Node',
  'Window',
  'File',
  'Blob',
  'Promise',
  'Record',
  'Partial',
  'Required',
  'Readonly',
  'Pick',
  'Omit',
  'Exclude',
  'Extract',
  'NonNullable',
  'ComponentType',
  'ComponentProps',
  'ComponentPropsWithoutRef',
  'JSX',
  'Date',
  'RegExp',
  'Error',
  'Map',
  'Set',
  'Array',
  'ReadonlyArray',
  'VarletLocale',
  'VarletTheme',
  'ResolvedVarletTheme',
  'VarletTokenName',
])

function loadStyleManifest() {
  if (!fs.existsSync(distManifestPath)) {
    throw new Error(`Missing ${distManifestPath}. Run "vp run build" first.`)
  }
  return JSON.parse(fs.readFileSync(distManifestPath, 'utf8'))
}

function loadZhDescriptions() {
  if (!fs.existsSync(zhDescPath)) {
    return {}
  }
  return JSON.parse(fs.readFileSync(zhDescPath, 'utf8'))
}

async function loadRecipes() {
  const recipeFiles = [
    'basic.mjs',
    'display-layout.mjs',
    'navigation.mjs',
    'hooks.mjs',
    'feedback-pickers.mjs',
    'form.mjs',
  ]
  const recipes = {}
  for (const file of recipeFiles) {
    const full = path.join(__dirname, 'docs-recipes', file)
    if (!fs.existsSync(full)) {
      continue
    }
    const mod = await import(`file://${full.replace(/\\/g, '/')}`)
    const data = mod.default ?? mod.recipes ?? {}
    Object.assign(recipes, data)
  }
  return recipes
}

function escapeTableCell(str) {
  return String(str ?? '')
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\|/g, '\\|')
}

function formatCodeCell(str) {
  const cleaned = String(str ?? '')
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!cleaned) return '-'
  return `\`${cleaned.replace(/\|/g, '\\|').replace(/`/g, "'")}\``
}

function cleanJsDoc(raw) {
  if (!raw) return { description: '', defaultVal: '' }
  const body = raw
    .replace(/^\/\*\*/, '')
    .replace(/\*\/$/, '')
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*\*\s?/, ''))

  const descLines = []
  let defaultVal = ''
  for (const line of body) {
    const defMatch = line.match(/^@default\s+(.+)$/)
    if (defMatch) {
      defaultVal = defMatch[1].trim()
      continue
    }
    if (line.startsWith('@')) continue
    descLines.push(line.trim())
  }
  return {
    description: descLines.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim(),
    defaultVal,
  }
}

/**
 * Finds the matching closing brace index starting at `openIndex` (`{`),
 * skipping strings, line comments, and block comments.
 */
function findMatchingBrace(text, openIndex) {
  let depth = 0
  let i = openIndex
  const len = text.length
  while (i < len) {
    const ch = text[i]
    const next = text[i + 1]
    if (ch === '/' && next === '/') {
      i += 2
      while (i < len && text[i] !== '\n') i += 1
      continue
    }
    if (ch === '/' && next === '*') {
      i += 2
      while (i < len && !(text[i] === '*' && text[i + 1] === '/')) i += 1
      i += 2
      continue
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      const q = ch
      i += 1
      while (i < len) {
        if (text[i] === '\\') {
          i += 2
          continue
        }
        if (text[i] === q) {
          i += 1
          break
        }
        i += 1
      }
      continue
    }
    if (ch === '{') depth += 1
    else if (ch === '}') {
      depth -= 1
      if (depth === 0) return i
    }
    i += 1
  }
  return -1
}

/**
 * Finds the end of a top-level statement terminated by `;` (at bracket depth 0).
 */
function findStatementEnd(text, startIndex) {
  let paren = 0
  let brace = 0
  let angle = 0
  let bracket = 0
  let i = startIndex
  const len = text.length
  while (i < len) {
    const ch = text[i]
    const next = text[i + 1]
    if (ch === '/' && next === '/') {
      i += 2
      while (i < len && text[i] !== '\n') i += 1
      continue
    }
    if (ch === '/' && next === '*') {
      i += 2
      while (i < len && !(text[i] === '*' && text[i + 1] === '/')) i += 1
      i += 2
      continue
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      const q = ch
      i += 1
      while (i < len) {
        if (text[i] === '\\') {
          i += 2
          continue
        }
        if (text[i] === q) {
          i += 1
          break
        }
        i += 1
      }
      continue
    }
    if (ch === '(') paren += 1
    else if (ch === ')') paren -= 1
    else if (ch === '{') brace += 1
    else if (ch === '}') brace -= 1
    else if (ch === '[') bracket += 1
    else if (ch === ']') bracket -= 1
    else if (ch === '<') angle += 1
    else if (ch === '>' && text[i - 1] !== '=') angle = Math.max(0, angle - 1)
    else if (ch === ';' && paren === 0 && brace === 0 && bracket === 0 && angle === 0) {
      return i
    }
    i += 1
  }
  return len
}

/**
 * Parses members (properties and methods) from an interface body string.
 */
function parseInterfaceBody(body) {
  const props = []
  const methods = []
  let i = 0
  const len = body.length
  let pendingJsDoc = ''

  while (i < len) {
    // Skip whitespace
    while (i < len && /\s/.test(body[i])) i += 1
    if (i >= len) break

    // Capture JSDoc comment
    if (body[i] === '/' && body[i + 1] === '*') {
      const end = body.indexOf('*/', i + 2)
      if (end === -1) break
      const comment = body.slice(i, end + 2)
      if (comment.startsWith('/**')) pendingJsDoc = comment
      i = end + 2
      continue
    }
    if (body[i] === '/' && body[i + 1] === '/') {
      const nl = body.indexOf('\n', i + 2)
      i = nl === -1 ? len : nl + 1
      continue
    }

    // Read one member until top-level `;` or newline-separated end
    const start = i
    let paren = 0
    let brace = 0
    let bracket = 0
    let angle = 0
    while (i < len) {
      const ch = body[i]
      if (ch === "'" || ch === '"' || ch === '`') {
        const q = ch
        i += 1
        while (i < len) {
          if (body[i] === '\\') {
            i += 2
            continue
          }
          if (body[i] === q) {
            i += 1
            break
          }
          i += 1
        }
        continue
      }
      if (ch === '/' && body[i + 1] === '*') {
        const end = body.indexOf('*/', i + 2)
        i = end === -1 ? len : end + 2
        continue
      }
      if (ch === '/' && body[i + 1] === '/') {
        const nl = body.indexOf('\n', i + 2)
        i = nl === -1 ? len : nl + 1
        continue
      }
      if (ch === '(') paren += 1
      else if (ch === ')') paren -= 1
      else if (ch === '{') brace += 1
      else if (ch === '}') brace -= 1
      else if (ch === '[') bracket += 1
      else if (ch === ']') bracket -= 1
      else if (ch === '<') angle += 1
      else if (ch === '>' && body[i - 1] !== '=') angle = Math.max(0, angle - 1)
      else if (ch === ';' && paren === 0 && brace === 0 && bracket === 0 && angle === 0) {
        break
      }
      i += 1
    }

    const rawMember = body.slice(start, i).trim()
    if (body[i] === ';') i += 1

    if (!rawMember) {
      pendingJsDoc = ''
      continue
    }

    const { description, defaultVal } = cleanJsDoc(pendingJsDoc)
    pendingJsDoc = ''

    // Skip index signatures or call signatures
    if (rawMember.startsWith('[') || rawMember.startsWith('(')) continue

    // Check method signature: `foo<T>(...): Ret` or `foo(...): Ret`
    const methodMatch = rawMember.match(
      /^(?:readonly\s+)?(['"]?[\w$-]+['"]?)(\??)\s*(<[^>]+>)?\s*\(([\s\S]*)\)\s*:\s*([\s\S]+)$/,
    )
    const propMatch = rawMember.match(/^(?:readonly\s+)?(['"]?[\w$-]+['"]?)(\??)\s*:\s*([\s\S]+)$/)

    if (methodMatch && !rawMember.slice(0, rawMember.indexOf('(')).includes(':')) {
      const name = methodMatch[1].replace(/^['"]|['"]$/g, '')
      const typeParams = methodMatch[3] ? methodMatch[3].replace(/\s+/g, ' ').trim() : ''
      const params = methodMatch[4].replace(/\s+/g, ' ').trim()
      const ret = methodMatch[5].replace(/\s+/g, ' ').trim()
      methods.push({
        name,
        optional: methodMatch[2] === '?',
        signature: `${typeParams}(${params}) => ${ret}`,
        description,
      })
    } else if (propMatch) {
      const name = propMatch[1].replace(/^['"]|['"]$/g, '')
      const typeText = propMatch[3].replace(/\s+/g, ' ').trim()
      props.push({
        name,
        optional: propMatch[2] === '?',
        typeText,
        description,
        defaultVal,
      })
    }
  }

  return { props, methods }
}

function findMatchingAngle(text, openIndex) {
  let depth = 0
  let i = openIndex
  const len = text.length
  while (i < len) {
    const ch = text[i]
    if (ch === "'" || ch === '"' || ch === '`') {
      const q = ch
      i += 1
      while (i < len) {
        if (text[i] === '\\') {
          i += 2
          continue
        }
        if (text[i] === q) {
          i += 1
          break
        }
        i += 1
      }
      continue
    }
    if (ch === '<') depth += 1
    else if (ch === '>' && text[i - 1] !== '=') {
      depth -= 1
      if (depth === 0) return i
    }
    i += 1
  }
  return -1
}

/**
 * Extracts all exported interfaces, type aliases, and functions from a `.d.ts` file.
 */
function parseDtsFile(filePath) {
  const text = fs.readFileSync(filePath, 'utf8')
  const declarations = new Map()
  let i = 0
  const len = text.length
  let pendingJsDoc = ''

  while (i < len) {
    while (i < len && /\s/.test(text[i])) i += 1
    if (i >= len) break

    if (text[i] === '/' && text[i + 1] === '*') {
      const end = text.indexOf('*/', i + 2)
      if (end === -1) break
      const comment = text.slice(i, end + 2)
      if (comment.startsWith('/**')) pendingJsDoc = comment
      i = end + 2
      continue
    }
    if (text[i] === '/' && text[i + 1] === '/') {
      const nl = text.indexOf('\n', i + 2)
      i = nl === -1 ? len : nl + 1
      continue
    }

    const rest = text.slice(i)

    // Interface declaration (with balanced `<...>` generic parameter scanning)
    const ifaceHeader = rest.match(/^export\s+(?:declare\s+)?interface\s+([A-Za-z0-9_]+)/)
    if (ifaceHeader) {
      const name = ifaceHeader[1]
      let cursor = i + ifaceHeader[0].length
      while (cursor < len && /\s/.test(text[cursor])) cursor += 1
      let typeParams = ''
      if (text[cursor] === '<') {
        const angleEnd = findMatchingAngle(text, cursor)
        if (angleEnd === -1) break
        typeParams = text
          .slice(cursor, angleEnd + 1)
          .replace(/\s+/g, ' ')
          .trim()
        cursor = angleEnd + 1
      }
      while (cursor < len && /\s/.test(text[cursor])) cursor += 1
      let heritage = null
      if (text.slice(cursor).startsWith('extends ')) {
        const extStart = cursor + 'extends '.length
        // Scan until top-level `{`
        let hCursor = extStart
        let hAngle = 0
        let hParen = 0
        while (hCursor < len) {
          const ch = text[hCursor]
          if (ch === '<') hAngle += 1
          else if (ch === '>' && text[hCursor - 1] !== '=') hAngle = Math.max(0, hAngle - 1)
          else if (ch === '(') hParen += 1
          else if (ch === ')') hParen = Math.max(0, hParen - 1)
          else if (ch === '{' && hAngle === 0 && hParen === 0) break
          hCursor += 1
        }
        heritage = text.slice(extStart, hCursor).replace(/\s+/g, ' ').trim()
        cursor = hCursor
      }
      while (cursor < len && /\s/.test(text[cursor])) cursor += 1
      if (text[cursor] === '{') {
        const closeIdx = findMatchingBrace(text, cursor)
        if (closeIdx === -1) break
        const body = text.slice(cursor + 1, closeIdx)
        const rawText = text
          .slice(i, closeIdx + 1)
          .replace(/^export\s+declare\s+/, 'export ')
          .trim()
        const { props, methods } = parseInterfaceBody(body)
        declarations.set(name, {
          kind: 'interface',
          name,
          typeParams,
          heritage,
          props,
          methods,
          rawText,
          jsdoc: cleanJsDoc(pendingJsDoc),
        })
        pendingJsDoc = ''
        i = closeIdx + 1
        continue
      }
    }

    // Type alias declaration (balanced `<...>` generic scanning)
    const typeHeader = rest.match(/^export\s+(?:declare\s+)?type\s+([A-Za-z0-9_]+)/)
    if (typeHeader) {
      let tCursor = i + typeHeader[0].length
      while (tCursor < len && /\s/.test(text[tCursor])) tCursor += 1
      if (text[tCursor] === '<') {
        const angleEnd = findMatchingAngle(text, tCursor)
        if (angleEnd === -1) break
        tCursor = angleEnd + 1
      }
      while (tCursor < len && /\s/.test(text[tCursor])) tCursor += 1
      if (text[tCursor] === '=') {
        const name = typeHeader[1]
        const endIdx = findStatementEnd(text, tCursor + 1)
        const rawText = text
          .slice(i, endIdx)
          .replace(/^export\s+declare\s+/, 'export ')
          .trim()
        declarations.set(name, {
          kind: 'type',
          name,
          rawText,
          jsdoc: cleanJsDoc(pendingJsDoc),
        })
        pendingJsDoc = ''
        i = endIdx + 1
        continue
      }
    }

    // Function declaration (for hooks)
    const fnMatch = rest.match(/^export\s+declare\s+function\s+([A-Za-z0-9_]+)/)
    if (fnMatch) {
      const name = fnMatch[1]
      const endIdx = findStatementEnd(text, i)
      const rawText = text
        .slice(i, endIdx)
        .replace(/^export\s+declare\s+/, '')
        .trim()
      declarations.set(name, {
        kind: 'function',
        name,
        rawText,
        jsdoc: cleanJsDoc(pendingJsDoc),
      })
      pendingJsDoc = ''
      i = endIdx + 1
      continue
    }

    // Skip any other top-level statement
    pendingJsDoc = ''
    const nextStmtEnd = findStatementEnd(text, i)
    i = nextStmtEnd + 1
  }

  return declarations
}

/**
 * Parses `dist/index.d.ts` to map every slug to its exact value exports, type exports,
 * and source `.d.ts` file paths.
 */
function parseDistIndex() {
  const indexPath = path.join(distRoot, 'index.d.ts')
  const text = fs.readFileSync(indexPath, 'utf8')

  const localToSource = new Map()
  const importRe = /^import\s+\{([^}]+)\}\s+from\s+"(\.[^"]+)";$/gm
  let im
  while ((im = importRe.exec(text)) !== null) {
    const srcRel = im[2].replace(/\.js$/, '.d.ts')
    const abs = path.resolve(distRoot, srcRel)
    for (const part of im[1].split(',')) {
      const clean = part.trim()
      if (!clean) continue
      const asMatch = clean.match(/^(\w+)\s+as\s+(\w+)$/)
      const local = asMatch ? asMatch[2] : clean
      const orig = asMatch ? asMatch[1] : clean
      localToSource.set(local, { orig, dtsPath: abs, rel: srcRel })
    }
  }

  const bySlug = new Map()
  function ensureSlug(slug) {
    if (!bySlug.has(slug)) {
      bySlug.set(slug, {
        slug,
        valueExports: [],
        typeExports: [],
        dtsFiles: new Set(),
        symbolSources: new Map(),
      })
    }
    return bySlug.get(slug)
  }

  function recordExport(name, isType) {
    const info = localToSource.get(name)
    if (!info) return
    const relPosix = info.rel.replace(/^\.\//, '')
    let slug = null
    if (relPosix.startsWith('components/')) {
      slug = relPosix.split('/')[1]
    } else if (relPosix === 'hooks/use-ripple.d.ts') {
      slug = 'ripple'
    } else if (relPosix === 'hooks/use-in-view.d.ts') {
      slug = 'lazy'
    } else if (relPosix === 'hooks/use-hover.d.ts') {
      slug = 'hover'
    }
    if (!slug) return
    const entry = ensureSlug(slug)
    if (isType) {
      if (!entry.typeExports.includes(name)) entry.typeExports.push(name)
    } else {
      if (!entry.valueExports.includes(name)) entry.valueExports.push(name)
    }
    entry.dtsFiles.add(info.dtsPath)
    entry.symbolSources.set(name, info)
  }

  // Match `export { ... };` and `export type { ... };`
  const exportRe = /^export\s+(type\s+)?\{([\s\S]*?)\};$/gm
  let em
  while ((em = exportRe.exec(text)) !== null) {
    const isTypeBlock = Boolean(em[1])
    for (const part of em[2].split(',')) {
      const clean = part.trim()
      if (!clean) continue
      const typePrefix = clean.startsWith('type ')
      const name = clean
        .replace(/^type\s+/, '')
        .split(/\s+as\s+/)[0]
        .trim()
      recordExport(name, isTypeBlock || typePrefix)
    }
  }

  return bySlug
}

function collectSlugSrcFiles(slug) {
  if (HOOK_SLUGS[slug]) {
    return [path.join(srcRoot, HOOK_SLUGS[slug].file)]
  }
  const dir = path.join(srcRoot, 'components', slug)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter(
      (f) =>
        (f.endsWith('.ts') || f.endsWith('.tsx')) &&
        !f.endsWith('.test.tsx') &&
        !f.endsWith('.test.ts') &&
        !f.endsWith('.styles.ts'),
    )
    .sort()
    .map((f) => path.join(dir, f))
}

function extractParamDefaultsFromSrc(slug) {
  const files = collectSlugSrcFiles(slug)
  const map = new Map() // fnName -> Map<propName, defaultExpr>

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8')
    const fnRe = /export\s+function\s+([A-Z]\w*)\s*\(\s*\{([\s\S]*?)\}\s*:\s*([A-Za-z0-9_]+)/g
    let m
    while ((m = fnRe.exec(content)) !== null) {
      const fnName = m[1]
      const destructured = m[2]
      const propsTypeName = m[3]
      const defs = new Map()
      for (const rawPart of destructured.split(',')) {
        const part = rawPart.trim()
        if (!part || part.startsWith('...')) continue
        const eqIdx = part.indexOf('=')
        if (eqIdx === -1) continue
        const left = part.slice(0, eqIdx).trim()
        const right = part.slice(eqIdx + 1).trim()
        const propName = left.split(':')[0].trim()
        if (propName && right) {
          defs.set(propName, right.replace(/\s+/g, ' '))
        }
      }
      if (defs.size > 0) {
        map.set(propsTypeName, defs)
        map.set(fnName, defs)
      }
    }
  }
  return map
}

function detectMetadata(slug) {
  const files = collectSlugSrcFiles(slug)
  const primitives = new Set()
  const contexts = new Set()
  const compoundParts = new Map()

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8')
    const baseUiRe = /from\s+['"](@base-ui\/react\/[^'"]+)['"]/g
    let m
    while ((m = baseUiRe.exec(content)) !== null) {
      primitives.add(m[1])
    }
    for (const pat of CONTEXT_PATTERNS) {
      if (pat.re.test(content)) {
        contexts.add(pat)
      }
    }
    const assignRe = /Object\.assign\(\s*([A-Z]\w*)\s*,\s*\{([\s\S]*?)\}\s*\)/g
    let am
    while ((am = assignRe.exec(content)) !== null) {
      const compName = am[1]
      const body = am[2]
      const keys = []
      const keyRe = /^\s*([A-Z]\w*)\s*(?:[:,]|$)/gm
      let km
      while ((km = keyRe.exec(body)) !== null) {
        keys.push(km[1])
      }
      if (keys.length > 0) {
        compoundParts.set(compName, keys)
      }
    }
  }

  return {
    primitives: [...primitives].sort(),
    contexts: [...contexts],
    compoundParts,
  }
}

function lookupZhDesc(zhMap, sectionKey, key, fallback, allowGlobalFallback = true) {
  if (zhMap) {
    if (sectionKey && zhMap[`${sectionKey}::${key}`]) return zhMap[`${sectionKey}::${key}`]
    if (sectionKey && zhMap[`${sectionKey} Props::${key}`])
      return zhMap[`${sectionKey} Props::${key}`]
    if (allowGlobalFallback && zhMap[key]) return zhMap[key]
  }
  return fallback || '-'
}

function normalizeDefault(val) {
  if (!val) return '-'
  const trimmed = val.trim()
  if (trimmed === '-' || trimmed === 'undefined') return '-'
  // Skip bare internal constant names like DEFAULT_ANCHORS unless no JSDoc @default existed
  if (/^[A-Z][A-Z0-9_]+$/.test(trimmed)) return '-'
  return formatCodeCell(trimmed)
}

function formatComponentName(slug, entry, recipe) {
  if (recipe?.title) return recipe.title
  if (HOOK_SLUGS[slug]) return HOOK_SLUGS[slug].exportName
  const primary = entry.valueExports.find(
    (v) => /^[A-Z]/.test(v) && !v.endsWith('Host') && !v.endsWith('Context'),
  )
  return primary ?? slug
}

function renderPropsTable(
  props,
  heritage,
  paramDefaults,
  zhMap,
  sectionKey,
  lang,
  allowGlobalFallback = true,
) {
  const lines = []
  lines.push(
    lang === 'zh'
      ? '| 参数 | 类型 | 默认值 | 必填 | 说明 |'
      : '| Prop | Type | Default | Required | Description |',
  )
  lines.push('| --- | --- | --- | --- | --- |')
  for (const p of props) {
    const defRaw = p.defaultVal || paramDefaults?.get(p.name) || ''
    const defCell = normalizeDefault(defRaw)
    const reqCell = p.optional ? (lang === 'zh' ? '否' : 'No') : lang === 'zh' ? '是' : 'Yes'
    const descRaw =
      lang === 'zh'
        ? lookupZhDesc(zhMap, sectionKey, p.name, p.description, allowGlobalFallback)
        : p.description || '-'
    lines.push(
      `| \`${p.name}\` | ${formatCodeCell(p.typeText)} | ${defCell} | ${reqCell} | ${escapeTableCell(descRaw)} |`,
    )
  }
  if (heritage) {
    const desc =
      lang === 'zh'
        ? '其余属性透传至底层元素或 Base UI 原语'
        : 'Forwarded to the underlying element or Base UI primitive'
    lines.push(
      `| \`...rest\` | ${formatCodeCell(heritage)} | - | ${lang === 'zh' ? '否' : 'No'} | ${desc} |`,
    )
  }
  return lines.join('\n')
}

function renderMethodsTable(methods, zhMap, sectionKey, lang) {
  const lines = []
  lines.push(lang === 'zh' ? '| 方法 | 签名 | 说明 |' : '| Method | Signature | Description |')
  lines.push('| --- | --- | --- |')
  for (const m of methods) {
    const descRaw =
      lang === 'zh'
        ? lookupZhDesc(zhMap, sectionKey, m.name, m.description, false)
        : m.description || '-'
    lines.push(`| \`${m.name}\` | ${formatCodeCell(m.signature)} | ${escapeTableCell(descRaw)} |`)
  }
  return lines.join('\n')
}

function renderClassNamesTable(props, zhMap, lang, sectionKey) {
  const lines = []
  lines.push(
    lang === 'zh' ? '| 槽位 (`classNames`) | 说明 |' : '| Slot (`classNames`) | Description |',
  )
  lines.push('| --- | --- |')
  for (const p of props) {
    const descRaw =
      lang === 'zh'
        ? lookupZhDesc(zhMap, sectionKey, p.name, p.description, false)
        : p.description || '-'
    lines.push(`| \`${p.name}\` | ${escapeTableCell(descRaw)} |`)
  }
  return lines.join('\n')
}

function generateDocForSlug({ slug, entry, dtsCache, styleManifest, zhMap, recipe, lang }) {
  const meta = detectMetadata(slug)
  const title = formatComponentName(slug, entry, recipe)
  const hookMeta = HOOK_SLUGS[slug]
  const paramDefaultsByType = extractParamDefaultsFromSrc(slug)

  // Collect parsed declarations for all exported symbols of this slug
  const declsByName = new Map()
  for (const dtsPath of entry.dtsFiles) {
    if (!fs.existsSync(dtsPath)) continue
    if (!dtsCache.has(dtsPath)) {
      dtsCache.set(dtsPath, parseDtsFile(dtsPath))
    }
    const fileDecls = dtsCache.get(dtsPath)
    for (const [k, v] of fileDecls) {
      if (!declsByName.has(k)) declsByName.set(k, v)
    }
  }

  const propsTypes = []
  const optionsTypes = []
  const handleTypes = []
  const imperativeTypes = []
  const classNamesTypes = []
  const helperTypes = []

  for (const typeName of entry.typeExports) {
    const info = entry.symbolSources.get(typeName)
    const decl = declsByName.get(info?.orig ?? typeName)
    if (!decl) continue
    if (decl.kind === 'interface') {
      if (typeName.endsWith('Component')) continue
      if (typeName.endsWith('ClassNames')) classNamesTypes.push(typeName)
      else if (typeName.endsWith('ImperativeApi')) imperativeTypes.push(typeName)
      else if (typeName.endsWith('Handle') || typeName.endsWith('Ref')) handleTypes.push(typeName)
      else if (typeName.endsWith('Props')) propsTypes.push(typeName)
      else if (typeName.endsWith('Options') || typeName.endsWith('Config'))
        optionsTypes.push(typeName)
      else helperTypes.push(typeName)
    } else if (decl.kind === 'type') {
      if (typeName.endsWith('Props')) propsTypes.push(typeName)
      else helperTypes.push(typeName)
    }
  }

  const lines = []
  lines.push(`# ${title}`)
  lines.push('')
  const summary =
    recipe?.[lang]?.summary ??
    (lang === 'zh'
      ? `\`@clencat/varlet-react\` 导出的 \`${title}\` ${hookMeta ? 'Hook' : '组件'}。`
      : `\`${title}\` ${hookMeta ? 'hook' : 'component'} exported from \`@clencat/varlet-react\`.`)
  lines.push(summary)
  lines.push('')

  // Quick Reference
  lines.push(lang === 'zh' ? '## 快速参考' : '## Quick Reference')
  lines.push('')
  lines.push(
    `- **${lang === 'zh' ? '导入' : 'Import'}**: \`import { ${entry.valueExports.join(', ')} } from '@clencat/varlet-react'\``,
  )
  if (entry.typeExports.length > 0) {
    const preview = entry.typeExports.slice(0, 14).join(', ')
    const suffix = entry.typeExports.length > 14 ? ', ...' : ''
    lines.push(
      `- **${lang === 'zh' ? '类型导入' : 'Types'}**: \`import type { ${preview}${suffix} } from '@clencat/varlet-react'\``,
    )
  }

  if (hookMeta) {
    lines.push(
      `- **${lang === 'zh' ? 'CSS（手动按需引入）' : 'CSS (manual tree-shaking)'}**: ${lang === 'zh' ? hookMeta.cssNoteZh : hookMeta.cssNote}`,
    )
  } else if (styleManifest.sources[slug]) {
    const extras = []
    if (IMPERATIVE_HOST_SLUGS.has(slug)) {
      extras.push(
        lang === 'zh'
          ? '命令式调用需配合 `<VarletProvider>`（`styles/provider.css` 不包含按需挂载的宿主，手动裁剪模式下必须显式引入本清单）'
          : 'imperative calls require `<VarletProvider>` (`styles/provider.css` does not scan on-demand hosts; import this manifest explicitly in manual tree-shaking mode)',
      )
    }
    if (slug === 'icon') {
      extras.push(
        lang === 'zh'
          ? "字体图标另需 `@import '@clencat/varlet-react/icons.css';`"
          : "font icons also require `@import '@clencat/varlet-react/icons.css';`",
      )
    }
    const extraStr = extras.length > 0 ? ` — ${extras.join('; ')}` : ''
    lines.push(
      `- **${lang === 'zh' ? 'CSS（手动按需引入）' : 'CSS (manual tree-shaking)'}**: \`@import '@clencat/varlet-react/styles/${slug}.css';\`${extraStr}`,
    )
  }

  if (meta.primitives.length > 0) {
    lines.push(
      `- **${lang === 'zh' ? '底层原语' : 'Primitive'}**: ${meta.primitives.map((p) => `\`${p}\``).join(', ')}`,
    )
  } else if (!hookMeta) {
    lines.push(
      `- **${lang === 'zh' ? '底层原语' : 'Primitive'}**: ${lang === 'zh' ? '自定义实现（React 19 + Tailwind CSS v4）' : 'Custom (React 19 + Tailwind CSS v4)'}`,
    )
  }

  if (meta.contexts.length > 0) {
    lines.push(
      `- **${lang === 'zh' ? 'Context / Portal 集成' : 'Context / Portal'}**: ${meta.contexts.map((c) => (lang === 'zh' ? c.labelZh : c.label)).join('; ')}`,
    )
  }

  const modes = []
  if (meta.compoundParts.size > 0) {
    for (const [comp, parts] of meta.compoundParts) {
      modes.push(
        `${lang === 'zh' ? '复合组件' : 'Compound'}: ${parts.map((p) => `\`${comp}.${p}\``).join(', ')}`,
      )
    }
  }
  if (imperativeTypes.length > 0) {
    const impName = entry.valueExports.find((v) => /^[a-z]/.test(v))
    if (impName) {
      modes.push(`${lang === 'zh' ? '命令式 API' : 'Imperative'}: \`${impName}\``)
    }
  }
  if (handleTypes.length > 0) {
    modes.push(
      `${lang === 'zh' ? 'Ref 句柄' : 'Ref Handle'}: ${handleTypes.map((h) => `\`${h}\``).join(', ')}`,
    )
  }
  if (modes.length > 0) {
    lines.push(`- **${lang === 'zh' ? '调用模式' : 'Modes'}**: ${modes.join(' | ')}`)
  }
  lines.push('')

  // Usage Examples
  const examples = recipe?.[lang]?.examples ?? []
  if (examples.length > 0) {
    lines.push(lang === 'zh' ? '## 用法示例' : '## Usage')
    lines.push('')
    for (const ex of examples) {
      lines.push(`### ${ex.title}`)
      lines.push('')
      if (ex.description) {
        lines.push(ex.description)
        lines.push('')
      }
      lines.push(`\`\`\`${ex.lang ?? 'tsx'}`)
      lines.push(ex.code.trim())
      lines.push('```')
      lines.push('')
    }
  }

  // Behavior & Pitfalls
  const notes = recipe?.[lang]?.notes ?? []
  if (notes.length > 0) {
    lines.push(lang === 'zh' ? '## 行为说明与避坑' : '## Behavior & Pitfalls')
    lines.push('')
    for (const n of notes) {
      lines.push(`- ${n}`)
    }
    lines.push('')
  }

  // API Reference
  lines.push(lang === 'zh' ? '## API 参考' : '## API Reference')
  lines.push('')

  // Hook signature
  if (hookMeta) {
    const hookDecl = declsByName.get(hookMeta.exportName)
    if (hookDecl?.kind === 'function') {
      lines.push(`### \`${hookMeta.exportName}\``)
      lines.push('')
      lines.push('```ts')
      lines.push(hookDecl.rawText)
      lines.push('```')
      lines.push('')
    }
  }

  for (const tName of [...propsTypes, ...optionsTypes]) {
    const decl = declsByName.get(tName)
    if (!decl) continue
    if (decl.kind === 'interface') {
      const defaults = paramDefaultsByType.get(tName) ?? null
      lines.push(`### ${tName}`)
      lines.push('')
      if (decl.props.length > 0 || decl.heritage) {
        lines.push(
          renderPropsTable(
            decl.props,
            decl.heritage,
            defaults,
            zhMap,
            tName.replace(/Props$/, ''),
            lang,
          ),
        )
        lines.push('')
      }
      if (decl.methods.length > 0) {
        lines.push(renderMethodsTable(decl.methods, zhMap, tName, lang))
        lines.push('')
      }
    } else if (decl.kind === 'type') {
      lines.push(`### ${tName}`)
      lines.push('')
      lines.push('```ts')
      lines.push(decl.rawText)
      lines.push('```')
      lines.push('')
    }
  }

  for (const tName of imperativeTypes) {
    const decl = declsByName.get(tName)
    if (!decl || decl.kind !== 'interface') continue
    lines.push(`### ${lang === 'zh' ? `${tName}（命令式 API）` : `${tName} (Imperative API)`}`)
    lines.push('')
    if (decl.methods.length > 0) {
      lines.push(renderMethodsTable(decl.methods, zhMap, tName, lang))
      lines.push('')
    }
    if (decl.props.length > 0) {
      lines.push(renderPropsTable(decl.props, null, null, zhMap, tName, lang, false))
      lines.push('')
    }
  }

  for (const tName of handleTypes) {
    const decl = declsByName.get(tName)
    if (!decl || decl.kind !== 'interface') continue
    lines.push(`### ${lang === 'zh' ? `${tName}（ref 实例方法）` : `${tName} (ref Handle)`}`)
    lines.push('')
    if (decl.methods.length > 0) {
      lines.push(renderMethodsTable(decl.methods, zhMap, tName, lang))
      lines.push('')
    }
    if (decl.props.length > 0) {
      lines.push(renderPropsTable(decl.props, null, null, zhMap, tName, lang, false))
      lines.push('')
    }
  }

  for (const tName of classNamesTypes) {
    const decl = declsByName.get(tName)
    if (!decl || decl.kind !== 'interface' || decl.props.length === 0) continue
    lines.push(`### ${lang === 'zh' ? `插槽类名（\`${tName}\`）` : `Slots (\`${tName}\`)`}`)
    lines.push('')
    lines.push(renderClassNamesTable(decl.props, zhMap, lang, tName))
    lines.push('')
  }

  const helperBlocks = []
  for (const tName of helperTypes) {
    if (SKIP_HELPER_TYPES.has(tName)) continue
    const decl = declsByName.get(tName)
    if (!decl) continue
    helperBlocks.push(decl.rawText)
  }
  if (helperBlocks.length > 0) {
    lines.push(lang === 'zh' ? '### 导出类型' : '### Exported Types')
    lines.push('')
    lines.push('```ts')
    lines.push(helperBlocks.join('\n\n'))
    lines.push('```')
    lines.push('')
  }

  return `${lines.join('\n').trimEnd()}\n`
}

async function main() {
  const styleManifest = loadStyleManifest()
  const zhDescs = loadZhDescriptions()
  const recipes = await loadRecipes()
  const bySlug = parseDistIndex()
  const dtsCache = new Map()
  const slugs = [...bySlug.keys()].sort()

  const missingRecipes = slugs.filter((s) => !recipes[s])
  if (missingRecipes.length > 0) {
    console.warn(
      `[generate-component-docs] Missing recipes for ${missingRecipes.length} slugs: ${missingRecipes.join(', ')}`,
    )
  }

  const outOfSync = []
  let written = 0

  for (const slug of slugs) {
    const entry = bySlug.get(slug)
    const recipe = recipes[slug]
    const zhMap = zhDescs[slug] ?? {}

    for (const lang of ['zh', 'en']) {
      const targetDir = lang === 'zh' ? docsZhDir : docsEnDir
      const targetPath = path.join(targetDir, `${slug}.mdx`)
      const content = generateDocForSlug({
        slug,
        entry,
        dtsCache,
        styleManifest,
        zhMap,
        recipe,
        lang,
      })

      if (isCheckMode) {
        const existing = fs.existsSync(targetPath) ? fs.readFileSync(targetPath, 'utf8') : ''
        if (existing.replace(/\r\n/g, '\n') !== content.replace(/\r\n/g, '\n')) {
          outOfSync.push(path.relative(repoRoot, targetPath))
        }
      } else {
        fs.mkdirSync(targetDir, { recursive: true })
        fs.writeFileSync(targetPath, content, 'utf8')
        written += 1
      }
    }
  }

  if (isCheckMode) {
    if (outOfSync.length > 0) {
      console.error(
        `[generate-component-docs] Out of sync (${outOfSync.length}):\n  ${outOfSync.join('\n  ')}`,
      )
      process.exit(1)
    }
    console.log(`[generate-component-docs] All ${slugs.length * 2} component docs are in sync.`)
  } else {
    console.log(
      `[generate-component-docs] Generated ${written} component MDX files for ${slugs.length} slugs.`,
    )
  }
}

await main()
