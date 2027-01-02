import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Options for the `@clencat/varlet-react/vite` automatic CSS tree-shaking plugin.
 */
export interface VarletVitePluginOptions {
  /**
   * Package name or list of package names whose imports should be scanned.
   * @default '@clencat/varlet-react'
   */
  packageName?: string | readonly string[]
  /**
   * Extra component slugs (e.g. `'dialog'`) or exported symbol names (e.g. `'Button'`, `'dialog'`)
   * to always include in the generated CSS manifest.
   * @default []
   */
  include?: readonly string[]
  /**
   * Directories relative to Vite `root` to scan for imports.
   * If none of these directories exist on disk, the plugin falls back to scanning `root`.
   * @default ['src']
   */
  scanDirs?: readonly string[]
  /**
   * File extensions to scan for imports.
   * @default ['.ts', '.tsx', '.js', '.jsx', '.mts', '.mjs', '.cts', '.cjs', '.mdx']
   */
  extensions?: readonly string[]
  /**
   * Path to the generated CSS manifest file (absolute or relative to Vite `root`).
   * @default '<root>/node_modules/.cache/varlet-react/styles.css'
   */
  cacheFile?: string
  /**
   * `'auto'` emits only `@source` entries for components actually imported.
   * `'full'` emits `@import` pointing to the full library `styles.css`.
   * @default 'auto'
   */
  mode?: 'auto' | 'full'
  /**
   * Enable or disable the plugin without removing it from `vite.config.ts`.
   * @default true
   */
  enabled?: boolean
}

/**
 * Structural subset of Vite's `Plugin` interface so `dist/vite/index.d.ts` has no
 * peer-type coupling across Vite 5/6/7/8 and vite-plus.
 */
export interface VarletVitePlugin {
  readonly name: string
  readonly enforce: 'pre'
  config: (userConfig: { root?: string }) =>
    | {
        resolve: {
          alias: Array<{ find: RegExp; replacement: string }>
        }
      }
    | undefined
  configResolved: (resolvedConfig: { root: string }) => void
  buildStart: () => void
  configureServer: (server: {
    watcher: {
      on: (event: 'add' | 'change' | 'unlink', listener: (filePath: string) => void) => unknown
    }
    moduleGraph: {
      idToModuleMap: Map<string, { id: string | null }>
    }
    reloadModule: (module: { id: string | null }) => Promise<unknown>
    ws?: {
      send: (payload: { type: 'full-reload'; path?: string }) => void
    }
  }) => void
}

/**
 * Result returned by {@link extractVarletImports}.
 */
export interface ExtractedVarletImports {
  readonly symbols: readonly string[]
  readonly wildcard: boolean
}

interface StyleManifest {
  readonly exports: Record<string, string>
  readonly sources: Record<string, string[]>
  readonly symbolSources: Record<string, string[]>
}

interface FileScanResult {
  readonly symbols: readonly string[]
  readonly wildcard: boolean
}

const DEFAULT_PACKAGE_NAME = '@clencat/varlet-react'
const DEFAULT_SCAN_DIRS: readonly string[] = ['src']
const DEFAULT_EXTENSIONS: readonly string[] = [
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.mts',
  '.mjs',
  '.cts',
  '.cjs',
  '.mdx',
]
const SKIP_DIRS = new Set([
  'node_modules',
  '.git',
  'dist',
  'build',
  '.vite',
  '.cache',
  '.next',
  '.nuxt',
])

const IMPORT_EXPORT_RE =
  /(?:^|[\s;{}])(import|export)\s+(type(?:\s+|(?=\{)))?(\*(?:\s+as\s+[$\w]+)?|\{[^}]*\}|[$\w]+(?:\s*,\s*(?:\*\s+as\s+[$\w]+|\{[^}]*\}))?)\s+from\s+['"]([^'"]+)['"]/g

function escapeRegExp(value: string): string {
  return value.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`)
}

function stripCommentsPreservingStrings(source: string): string {
  let result = ''
  let i = 0
  const len = source.length

  while (i < len) {
    const ch = source[i]
    const next = source[i + 1]

    // Line comment
    if (ch === '/' && next === '/') {
      i += 2
      while (i < len && source[i] !== '\n') {
        i += 1
      }
      result += ' '
      continue
    }

    // Block comment
    if (ch === '/' && next === '*') {
      i += 2
      while (i < len && !(source[i] === '*' && source[i + 1] === '/')) {
        i += 1
      }
      i += 2
      result += ' '
      continue
    }

    // Single-quoted, double-quoted, or template literal string
    if (ch === "'" || ch === '"' || ch === '`') {
      const quote = ch
      result += ch
      i += 1
      while (i < len) {
        const inner = source[i]
        result += inner
        i += 1
        if (inner === '\\' && i < len) {
          result += source[i]
          i += 1
          continue
        }
        if (inner === quote) {
          break
        }
      }
      continue
    }

    result += ch
    i += 1
  }

  return result
}

/**
 * Extract static imported/re-exported symbols from source code for the given package names.
 */
export function extractVarletImports(
  source: string,
  packageNames: ReadonlySet<string>,
): ExtractedVarletImports {
  const cleaned = stripCommentsPreservingStrings(source)
  const symbols = new Set<string>()
  let wildcard = false

  IMPORT_EXPORT_RE.lastIndex = 0
  let match = IMPORT_EXPORT_RE.exec(cleaned)

  while (match !== null) {
    const typeKeyword = match[2]
    const clause = match[3]
    const pkg = match[4]

    if (!typeKeyword && pkg && packageNames.has(pkg) && clause) {
      const trimmed = clause.trim()

      // Namespace import or wildcard re-export: `import * as X`, `export *`, `export * as X`
      if (trimmed.startsWith('*')) {
        wildcard = true
      } else if (trimmed.startsWith('{')) {
        parseBraceClause(trimmed, symbols, () => {
          wildcard = true
        })
      } else {
        // Default import (`import X from`) or default + named/namespace (`import X, { ... } from`)
        wildcard = true
        const braceStart = trimmed.indexOf('{')
        if (braceStart !== -1) {
          parseBraceClause(trimmed.slice(braceStart), symbols, () => {
            wildcard = true
          })
        }
      }
    }

    match = IMPORT_EXPORT_RE.exec(cleaned)
  }

  return {
    symbols: [...symbols],
    wildcard,
  }
}

function parseBraceClause(clause: string, symbols: Set<string>, onWildcard: () => void): void {
  const inner = clause.replace(/^\{/, '').replace(/\}$/, '')
  for (const rawPart of inner.split(',')) {
    const part = rawPart.trim()
    if (!part || /^type\s+/.test(part)) {
      continue
    }
    const imported = part.split(/\s+as\s+/)[0]?.trim()
    if (!imported) {
      continue
    }
    if (imported === 'default') {
      onWildcard()
    } else {
      symbols.add(imported)
    }
  }
}

function resolvePackageDistDir(): string {
  const currentDir = path.dirname(fileURLToPath(import.meta.url))
  const builtCandidate = path.resolve(currentDir, '..', 'style-manifest.json')
  if (fs.existsSync(builtCandidate)) {
    return path.dirname(builtCandidate)
  }
  const sourceCandidate = path.resolve(currentDir, '..', '..', 'dist', 'style-manifest.json')
  if (fs.existsSync(sourceCandidate)) {
    return path.dirname(sourceCandidate)
  }
  throw new Error(
    `[varlet-react/vite] Could not locate style-manifest.json near ${currentDir}. Run the @clencat/varlet-react build first.`,
  )
}

function readStyleManifest(distDir: string): StyleManifest {
  const manifestPath = path.join(distDir, 'style-manifest.json')
  return JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as StyleManifest
}

function toCssPath(fromDir: string, targetFile: string): string {
  const rel = path.relative(fromDir, targetFile).replaceAll('\\', '/')
  if (path.isAbsolute(rel) || rel.startsWith('./') || rel.startsWith('../')) {
    return rel
  }
  return `./${rel}`
}

function isWithinDir(filePath: string, dir: string): boolean {
  const normalizedDir = dir.endsWith(path.sep) ? dir : `${dir}${path.sep}`
  return filePath === dir || filePath.startsWith(normalizedDir)
}

function hasSkippedSegment(filePath: string, baseDir: string): boolean {
  const rel = path.relative(baseDir, filePath)
  if (!rel || rel.startsWith('..')) {
    return false
  }
  const segments = rel.split(path.sep)
  // Check directory segments (all except the final filename when checking a file).
  for (let i = 0; i < segments.length - 1; i += 1) {
    const segment = segments[i]
    if (segment && SKIP_DIRS.has(segment)) {
      return true
    }
  }
  return false
}

function resolveActiveScanDirs(root: string, scanDirs: readonly string[]): string[] {
  const existing: string[] = []
  for (const dir of scanDirs) {
    const resolved = path.resolve(root, dir)
    if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
      existing.push(resolved)
    }
  }
  return existing.length > 0 ? existing : [root]
}

function collectSourceFiles(
  dir: string,
  extensions: ReadonlySet<string>,
  targetCacheFile: string,
  results: string[],
): void {
  if (!fs.existsSync(dir)) {
    return
  }
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) {
        continue
      }
      collectSourceFiles(path.join(dir, entry.name), extensions, targetCacheFile, results)
    } else if (entry.isFile()) {
      const fullPath = path.resolve(dir, entry.name)
      if (fullPath === targetCacheFile) {
        continue
      }
      const ext = path.extname(entry.name).toLowerCase()
      if (extensions.has(ext)) {
        results.push(fullPath)
      }
    }
  }
}

function defaultCacheFile(root: string): string {
  return path.join(root, 'node_modules', '.cache', 'varlet-react', 'styles.css')
}

/**
 * Vite plugin that automatically tree-shakes `@clencat/varlet-react/styles.css`
 * by scanning your project imports and generating a minimal `@source` manifest.
 */
export function varletReact(options: VarletVitePluginOptions = {}): VarletVitePlugin {
  const packageNameInput = options.packageName ?? DEFAULT_PACKAGE_NAME
  const packageNamesList = Array.isArray(packageNameInput) ? packageNameInput : [packageNameInput]
  const packageNames = new Set<string>(packageNamesList)
  const include = options.include ?? []
  const scanDirs = options.scanDirs ?? DEFAULT_SCAN_DIRS
  const extensionSet = new Set<string>(
    (options.extensions ?? DEFAULT_EXTENSIONS).map((ext) => ext.toLowerCase()),
  )
  const mode = options.mode ?? 'auto'
  const enabled = options.enabled ?? true

  let root = process.cwd()
  let targetCacheFile = options.cacheFile
    ? path.resolve(root, options.cacheFile)
    : defaultCacheFile(root)
  let distDir = ''
  let manifest: StyleManifest | null = null
  const fileCache = new Map<string, FileScanResult>()

  function ensureManifest(): { distDir: string; manifest: StyleManifest } {
    if (!distDir || !manifest) {
      distDir = resolvePackageDistDir()
      manifest = readStyleManifest(distDir)
    }
    return { distDir, manifest }
  }

  function updateRoot(nextRoot: string): void {
    root = path.resolve(nextRoot)
    targetCacheFile = options.cacheFile
      ? path.resolve(root, options.cacheFile)
      : defaultCacheFile(root)
  }

  function scanAllFiles(): void {
    fileCache.clear()
    const activeDirs = resolveActiveScanDirs(root, scanDirs)
    const files: string[] = []
    for (const dir of activeDirs) {
      collectSourceFiles(dir, extensionSet, targetCacheFile, files)
    }
    for (const filePath of files) {
      try {
        const content = fs.readFileSync(filePath, 'utf8')
        fileCache.set(filePath, extractVarletImports(content, packageNames))
      } catch {
        // Ignore transient unreadable files during scan.
      }
    }
  }

  function generateCss(): string {
    const loaded = ensureManifest()
    const cacheDir = path.dirname(targetCacheFile)
    const hasWildcard = [...fileCache.values()].some((entry) => entry.wildcard)

    if (mode === 'full' || hasWildcard) {
      const fullStylesPath = path.join(loaded.distDir, 'styles.css')
      return `@import "${toCssPath(cacheDir, fullStylesPath)}";\n`
    }

    const items = new Set<string>()
    for (const entry of fileCache.values()) {
      for (const symbol of entry.symbols) {
        items.add(symbol)
      }
    }
    for (const item of include) {
      items.add(item)
    }

    const neededFiles = new Set<string>()
    for (const item of items) {
      const directSources = loaded.manifest.sources[item]
      if (directSources) {
        for (const file of directSources) {
          neededFiles.add(file)
        }
      }
      const slug = loaded.manifest.exports[item]
      if (slug) {
        const slugSources = loaded.manifest.sources[slug]
        if (slugSources) {
          for (const file of slugSources) {
            neededFiles.add(file)
          }
        }
      }
      const symbolSources = loaded.manifest.symbolSources[item]
      if (symbolSources) {
        for (const file of symbolSources) {
          neededFiles.add(file)
        }
      }
    }

    const themeImport = `@import "${toCssPath(cacheDir, path.join(loaded.distDir, 'theme.css'))}";`
    const sourceLines = [...neededFiles]
      .sort()
      .map((file) => `@source "${toCssPath(cacheDir, path.join(loaded.distDir, file))}";`)

    if (sourceLines.length === 0) {
      return `${themeImport}\n`
    }
    return `${themeImport}\n\n${sourceLines.join('\n')}\n`
  }

  function writeManifestCss(): boolean {
    const css = generateCss()
    if (fs.existsSync(targetCacheFile)) {
      try {
        if (fs.readFileSync(targetCacheFile, 'utf8') === css) {
          return false
        }
      } catch {
        // Proceed to overwrite if reading failed.
      }
    }
    fs.mkdirSync(path.dirname(targetCacheFile), { recursive: true })
    fs.writeFileSync(targetCacheFile, css, 'utf8')
    return true
  }

  function isWatchedSourceFile(filePath: string): boolean {
    if (filePath === targetCacheFile) {
      return false
    }
    const ext = path.extname(filePath).toLowerCase()
    if (!extensionSet.has(ext)) {
      return false
    }
    const activeDirs = resolveActiveScanDirs(root, scanDirs)
    return activeDirs.some((dir) => isWithinDir(filePath, dir) && !hasSkippedSegment(filePath, dir))
  }

  return {
    name: 'varlet-react',
    enforce: 'pre',
    config(userConfig) {
      if (!enabled) {
        return undefined
      }
      updateRoot(userConfig.root ?? process.cwd())
      const alias = [...packageNames].map((pkg) => ({
        find: new RegExp(`^${escapeRegExp(pkg)}\\/styles\\.css$`),
        replacement: targetCacheFile,
      }))
      return {
        resolve: {
          alias,
        },
      }
    },
    configResolved(resolvedConfig) {
      if (!enabled) {
        return
      }
      updateRoot(resolvedConfig.root)
      scanAllFiles()
      writeManifestCss()
    },
    buildStart() {
      if (!enabled) {
        return
      }
      scanAllFiles()
      writeManifestCss()
    },
    configureServer(server) {
      if (!enabled) {
        return
      }

      const handleUpdate = (rawPath: string, removed: boolean): void => {
        const filePath = path.resolve(rawPath)
        if (!isWatchedSourceFile(filePath)) {
          return
        }

        if (removed) {
          fileCache.delete(filePath)
        } else {
          try {
            const content = fs.readFileSync(filePath, 'utf8')
            fileCache.set(filePath, extractVarletImports(content, packageNames))
          } catch {
            fileCache.delete(filePath)
          }
        }

        if (!writeManifestCss()) {
          return
        }

        let reloaded = 0
        for (const mod of server.moduleGraph.idToModuleMap.values()) {
          if (mod.id && (mod.id.endsWith('.css') || mod.id.includes('&lang.css'))) {
            reloaded += 1
            void server.reloadModule(mod)
          }
        }
        if (reloaded === 0 && server.ws) {
          server.ws.send({ type: 'full-reload' })
        }
      }

      server.watcher.on('add', (filePath) => {
        handleUpdate(filePath, false)
      })
      server.watcher.on('change', (filePath) => {
        handleUpdate(filePath, false)
      })
      server.watcher.on('unlink', (filePath) => {
        handleUpdate(filePath, true)
      })
    },
  }
}

export default varletReact
