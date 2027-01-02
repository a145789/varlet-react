import fs from 'node:fs'
import path from 'node:path'

type Lang = 'zh' | 'en'

interface HookSlugMeta {
  file: string
  dtsFile: string
  exportName: string
  cssNote: string
  cssNoteZh: string
}

interface ContextPattern {
  re: RegExp
  label: string
  labelZh: string
}

interface CleanJsDocResult {
  description: string
  defaultVal: string
}

interface InterfaceProp {
  name: string
  optional: boolean
  typeText: string
  description: string
  defaultVal: string
}

interface InterfaceMethod {
  name: string
  optional: boolean
  signature: string
  description: string
}

interface InterfaceDeclaration {
  kind: 'interface'
  name: string
  typeParams: string
  heritage: string | null
  props: InterfaceProp[]
  methods: InterfaceMethod[]
  rawText: string
  jsdoc: CleanJsDocResult
}

interface TypeDeclaration {
  kind: 'type'
  name: string
  rawText: string
  jsdoc: CleanJsDocResult
}

interface FunctionDeclaration {
  kind: 'function'
  name: string
  rawText: string
  jsdoc: CleanJsDocResult
}

type Declaration = InterfaceDeclaration | TypeDeclaration | FunctionDeclaration

interface SymbolSource {
  orig: string
  dtsPath: string
  rel: string
}

interface SlugEntry {
  slug: string
  valueExports: string[]
  typeExports: string[]
  dtsFiles: Set<string>
  symbolSources: Map<string, SymbolSource>
}

interface SlugMetadata {
  primitives: string[]
  contexts: ContextPattern[]
  compoundParts: Map<string, string[]>
}

interface SlugTypeBuckets {
  propsTypes: string[]
  optionsTypes: string[]
  handleTypes: string[]
  imperativeTypes: string[]
  classNamesTypes: string[]
  helperTypes: string[]
}

interface StyleManifest {
  sources: Record<string, string[]>
}

interface ParsedInterfaceBody {
  props: InterfaceProp[]
  methods: InterfaceMethod[]
}

export interface GenerateVarletApiOptions {
  /** Output directory for generated fragments. @default apps/docs/.rspress/generated-api */
  outDir?: string
}

export interface GenerateVarletApiResult {
  slugs: string[]
  filesWritten: number
  totalFiles: number
}

const repoRoot = path.resolve(import.meta.dirname, '../../..')
const pkgRoot = path.join(repoRoot, 'packages/varlet-react')
const srcRoot = path.join(pkgRoot, 'src')
const distRoot = path.join(pkgRoot, 'dist')
const distManifestPath = path.join(distRoot, 'style-manifest.json')
const distIndexPath = path.join(distRoot, 'index.d.ts')
const zhDescPath = path.join(import.meta.dirname, 'zh-descriptions.json')
const defaultOutDir = path.resolve(import.meta.dirname, '../.rspress/generated-api')

const HOOK_SLUGS: Record<string, HookSlugMeta> = {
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

const CONTEXT_PATTERNS: ContextPattern[] = [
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

function ensureDistFile(filePath: string): void {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing ${filePath}. Run "vp run build" first.`)
  }
}

function loadStyleManifest(): StyleManifest {
  ensureDistFile(distManifestPath)
  return JSON.parse(fs.readFileSync(distManifestPath, 'utf8')) as StyleManifest
}

function loadZhDescriptions(): Record<string, Record<string, string>> {
  if (!fs.existsSync(zhDescPath)) {
    return {}
  }
  return JSON.parse(fs.readFileSync(zhDescPath, 'utf8')) as Record<string, Record<string, string>>
}

function escapeTableCell(str: string | null | undefined): string {
  return String(str ?? '')
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\|/g, '\\|')
}

function formatCodeCell(str: string | null | undefined): string {
  const cleaned = String(str ?? '')
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!cleaned) return '-'
  return `\`${cleaned.replace(/\|/g, '\\|').replace(/`/g, "'")}\``
}

function cleanJsDoc(raw: string): CleanJsDocResult {
  if (!raw) return { description: '', defaultVal: '' }
  const body = raw
    .replace(/^\/\*\*/, '')
    .replace(/\*\/$/, '')
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*\*\s?/, ''))

  const descLines: string[] = []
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
function findMatchingBrace(text: string, openIndex: number): number {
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
function findStatementEnd(text: string, startIndex: number): number {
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
function parseInterfaceBody(body: string): ParsedInterfaceBody {
  const props: InterfaceProp[] = []
  const methods: InterfaceMethod[] = []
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

function findMatchingAngle(text: string, openIndex: number): number {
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
function parseDtsFile(filePath: string): Map<string, Declaration> {
  const text = fs.readFileSync(filePath, 'utf8')
  const declarations = new Map<string, Declaration>()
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
      let heritage: string | null = null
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
function parseDistIndex(): Map<string, SlugEntry> {
  ensureDistFile(distIndexPath)
  const text = fs.readFileSync(distIndexPath, 'utf8')

  const localToSource = new Map<string, SymbolSource>()
  const importRe = /^import\s+\{([^}]+)\}\s+from\s+"(\.[^"]+)";$/gm
  let im: RegExpExecArray | null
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

  const bySlug = new Map<string, SlugEntry>()
  function ensureSlug(slug: string): SlugEntry {
    let entry = bySlug.get(slug)
    if (!entry) {
      entry = {
        slug,
        valueExports: [],
        typeExports: [],
        dtsFiles: new Set(),
        symbolSources: new Map(),
      }
      bySlug.set(slug, entry)
    }
    return entry
  }

  function recordExport(name: string, isType: boolean): void {
    const info = localToSource.get(name)
    if (!info) return
    const relPosix = info.rel.replace(/^\.\//, '')
    let slug: string | null = null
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
  let em: RegExpExecArray | null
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

function collectSlugSrcFiles(slug: string): string[] {
  const hookMeta = HOOK_SLUGS[slug]
  if (hookMeta) {
    return [path.join(srcRoot, hookMeta.file)]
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

function extractParamDefaultsFromSrc(slug: string): Map<string, Map<string, string>> {
  const files = collectSlugSrcFiles(slug)
  const map = new Map<string, Map<string, string>>()

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8')
    const fnRe = /export\s+function\s+([A-Z]\w*)\s*\(\s*\{([\s\S]*?)\}\s*:\s*([A-Za-z0-9_]+)/g
    let m: RegExpExecArray | null
    while ((m = fnRe.exec(content)) !== null) {
      const fnName = m[1]
      const destructured = m[2]
      const propsTypeName = m[3]
      const defs = new Map<string, string>()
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

function detectMetadata(slug: string): SlugMetadata {
  const files = collectSlugSrcFiles(slug)
  const primitives = new Set<string>()
  const contexts = new Set<ContextPattern>()
  const compoundParts = new Map<string, string[]>()

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8')
    const baseUiRe = /from\s+['"](@base-ui\/react\/[^'"]+)['"]/g
    let m: RegExpExecArray | null
    while ((m = baseUiRe.exec(content)) !== null) {
      primitives.add(m[1])
    }
    for (const pat of CONTEXT_PATTERNS) {
      if (pat.re.test(content)) {
        contexts.add(pat)
      }
    }
    const assignRe = /Object\.assign\(\s*([A-Z]\w*)\s*,\s*\{([\s\S]*?)\}\s*\)/g
    let am: RegExpExecArray | null
    while ((am = assignRe.exec(content)) !== null) {
      const compName = am[1]
      const body = am[2]
      const keys: string[] = []
      const keyRe = /^\s*([A-Z]\w*)\s*(?:[:,]|$)/gm
      let km: RegExpExecArray | null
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

function collectDeclarations(
  entry: SlugEntry,
  dtsCache: Map<string, Map<string, Declaration>>,
): Map<string, Declaration> {
  const declsByName = new Map<string, Declaration>()
  for (const dtsPath of entry.dtsFiles) {
    if (!fs.existsSync(dtsPath)) continue
    let fileDecls = dtsCache.get(dtsPath)
    if (!fileDecls) {
      fileDecls = parseDtsFile(dtsPath)
      dtsCache.set(dtsPath, fileDecls)
    }
    for (const [k, v] of fileDecls) {
      if (!declsByName.has(k)) declsByName.set(k, v)
    }
  }
  return declsByName
}

function classifySlugTypes(
  entry: SlugEntry,
  declsByName: Map<string, Declaration>,
): SlugTypeBuckets {
  const propsTypes: string[] = []
  const optionsTypes: string[] = []
  const handleTypes: string[] = []
  const imperativeTypes: string[] = []
  const classNamesTypes: string[] = []
  const helperTypes: string[] = []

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

  return {
    propsTypes,
    optionsTypes,
    handleTypes,
    imperativeTypes,
    classNamesTypes,
    helperTypes,
  }
}

function lookupZhDesc(
  zhMap: Record<string, string>,
  sectionKey: string,
  key: string,
  fallback: string,
  allowGlobalFallback = true,
): string {
  if (sectionKey && zhMap[`${sectionKey}::${key}`]) return zhMap[`${sectionKey}::${key}`]
  if (sectionKey && zhMap[`${sectionKey} Props::${key}`])
    return zhMap[`${sectionKey} Props::${key}`]
  if (allowGlobalFallback && zhMap[key]) return zhMap[key]
  return fallback || '-'
}

function normalizeDefault(val: string): string {
  if (!val) return '-'
  const trimmed = val.trim()
  if (trimmed === '-' || trimmed === 'undefined') return '-'
  // Skip bare internal constant names like DEFAULT_ANCHORS unless no JSDoc @default existed
  if (/^[A-Z][A-Z0-9_]+$/.test(trimmed)) return '-'
  return formatCodeCell(trimmed)
}

function renderPropsTable(
  props: InterfaceProp[],
  heritage: string | null,
  paramDefaults: Map<string, string> | null,
  zhMap: Record<string, string>,
  sectionKey: string,
  lang: Lang,
  allowGlobalFallback = true,
): string {
  const lines: string[] = []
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

function renderMethodsTable(
  methods: InterfaceMethod[],
  zhMap: Record<string, string>,
  sectionKey: string,
  lang: Lang,
): string {
  const lines: string[] = []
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

function renderClassNamesTable(
  props: InterfaceProp[],
  zhMap: Record<string, string>,
  lang: Lang,
  sectionKey: string,
): string {
  const lines: string[] = []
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

function renderQuickRef(
  slug: string,
  entry: SlugEntry,
  meta: SlugMetadata,
  buckets: SlugTypeBuckets,
  hookMeta: HookSlugMeta | undefined,
  styleManifest: StyleManifest,
  lang: Lang,
): string {
  const lines: string[] = []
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
    const extras: string[] = []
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

  const modes: string[] = []
  if (meta.compoundParts.size > 0) {
    for (const [comp, parts] of meta.compoundParts) {
      modes.push(
        `${lang === 'zh' ? '复合组件' : 'Compound'}: ${parts.map((p) => `\`${comp}.${p}\``).join(', ')}`,
      )
    }
  }
  if (buckets.imperativeTypes.length > 0) {
    const impName = entry.valueExports.find((v) => /^[a-z]/.test(v))
    if (impName) {
      modes.push(`${lang === 'zh' ? '命令式 API' : 'Imperative'}: \`${impName}\``)
    }
  }
  if (buckets.handleTypes.length > 0) {
    modes.push(
      `${lang === 'zh' ? 'Ref 句柄' : 'Ref Handle'}: ${buckets.handleTypes.map((h) => `\`${h}\``).join(', ')}`,
    )
  }
  if (modes.length > 0) {
    lines.push(`- **${lang === 'zh' ? '调用模式' : 'Modes'}**: ${modes.join(' | ')}`)
  }

  return `${lines.join('\n').trimEnd()}\n`
}

function renderApi(
  entry: SlugEntry,
  declsByName: Map<string, Declaration>,
  buckets: SlugTypeBuckets,
  paramDefaultsByType: Map<string, Map<string, string>>,
  zhMap: Record<string, string>,
  hookMeta: HookSlugMeta | undefined,
  lang: Lang,
): string {
  const lines: string[] = []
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

  for (const tName of [...buckets.propsTypes, ...buckets.optionsTypes]) {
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

  for (const tName of buckets.imperativeTypes) {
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

  for (const tName of buckets.handleTypes) {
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

  for (const tName of buckets.classNamesTypes) {
    const decl = declsByName.get(tName)
    if (!decl || decl.kind !== 'interface' || decl.props.length === 0) continue
    lines.push(`### ${lang === 'zh' ? `插槽类名（\`${tName}\`）` : `Slots (\`${tName}\`)`}`)
    lines.push('')
    lines.push(renderClassNamesTable(decl.props, zhMap, lang, tName))
    lines.push('')
  }

  const helperBlocks: string[] = []
  for (const tName of buckets.helperTypes) {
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

function writeIfChanged(filePath: string, content: string): boolean {
  const normalized = content.replace(/\r\n/g, '\n')
  if (fs.existsSync(filePath)) {
    const existing = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n')
    if (existing === normalized) return false
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, normalized, 'utf8')
  return true
}

function pruneStaleSlugs(langDir: string, validSlugs: Set<string>): void {
  if (!fs.existsSync(langDir)) return
  for (const name of fs.readdirSync(langDir)) {
    if (validSlugs.has(name)) continue
    fs.rmSync(path.join(langDir, name), { recursive: true, force: true })
  }
}

export function generateVarletApiFragments(
  options: GenerateVarletApiOptions = {},
): GenerateVarletApiResult {
  const outDir = options.outDir ?? defaultOutDir
  const styleManifest = loadStyleManifest()
  const zhDescs = loadZhDescriptions()
  const bySlug = parseDistIndex()
  const dtsCache = new Map<string, Map<string, Declaration>>()
  const slugs = [...bySlug.keys()].sort()
  const langOutputs: Lang[] = ['zh', 'en']
  let filesWritten = 0

  for (const slug of slugs) {
    const entry = bySlug.get(slug)
    if (!entry) continue
    const zhMap = zhDescs[slug] ?? {}
    const meta = detectMetadata(slug)
    const hookMeta = HOOK_SLUGS[slug]
    const paramDefaultsByType = extractParamDefaultsFromSrc(slug)
    const declsByName = collectDeclarations(entry, dtsCache)
    const buckets = classifySlugTypes(entry, declsByName)

    for (const lang of langOutputs) {
      const quickRef = renderQuickRef(slug, entry, meta, buckets, hookMeta, styleManifest, lang)
      const api = renderApi(entry, declsByName, buckets, paramDefaultsByType, zhMap, hookMeta, lang)
      const langDir = path.join(outDir, lang)
      const slugDir = path.join(langDir, slug)
      if (writeIfChanged(path.join(slugDir, 'quick-ref.mdx'), quickRef)) {
        filesWritten += 1
      }
      if (writeIfChanged(path.join(slugDir, 'api.mdx'), api)) {
        filesWritten += 1
      }
    }
  }

  const validSlugs = new Set(slugs)
  for (const lang of langOutputs) {
    pruneStaleSlugs(path.join(outDir, lang), validSlugs)
  }

  return {
    slugs,
    filesWritten,
    totalFiles: slugs.length * langOutputs.length * 2,
  }
}
