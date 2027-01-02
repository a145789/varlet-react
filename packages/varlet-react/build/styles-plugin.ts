import fs from 'node:fs'
import path from 'node:path'
import type { ESTree, Plugin } from 'vite-plus'

interface StyleManifest {
  readonly exports: Record<string, string>
  readonly sources: Record<string, string[]>
  readonly symbolSources: Record<string, string[]>
}

interface ChunkInfo {
  readonly code: string
  readonly fileName: string
  readonly imports: readonly string[]
}

const STYLE_FILES: readonly string[] = ['theme.css', 'animations.css']
const STYLES_HEADER: string = [
  '@source "./components";',
  '@source "./provider";',
  '@source "./hooks";',
  '@source "./utils";',
].join('\n')

function normalizeFileName(fileName: string): string {
  return fileName.replaceAll('\\', '/')
}

function isSkippedPath(fileName: string): boolean {
  return (
    fileName === 'locale' ||
    fileName.startsWith('locale/') ||
    fileName === 'tokens' ||
    fileName.startsWith('tokens/')
  )
}

function getModuleExportName(node: ESTree.ModuleExportName): string {
  return node.type === 'Literal' ? String(node.value) : node.name
}

function sortObject<T>(record: Record<string, T>): Record<string, T> {
  const sorted: Record<string, T> = {}
  for (const key of Object.keys(record).sort()) {
    sorted[key] = record[key]
  }
  return sorted
}

function resolveChunkTarget(
  fromFileName: string,
  specifier: string,
  chunkMap: ReadonlyMap<string, ChunkInfo>,
): string | null {
  if (!specifier.startsWith('.')) {
    return null
  }
  const base = path.posix.normalize(
    path.posix.join(path.posix.dirname(fromFileName), normalizeFileName(specifier)),
  )
  const candidates = [base, `${base}.js`, path.posix.join(base, 'index.js')]
  for (const candidate of candidates) {
    if (!candidate.endsWith('.js')) {
      continue
    }
    const normalized = normalizeFileName(candidate)
    if (chunkMap.has(normalized) && !isSkippedPath(normalized)) {
      return normalized
    }
  }
  return null
}

function resolveImportTarget(
  fromFileName: string,
  imported: string,
  chunkMap: ReadonlyMap<string, ChunkInfo>,
): string | null {
  const normalized = normalizeFileName(imported)
  for (const candidate of [normalized, path.posix.normalize(normalized)]) {
    if (chunkMap.has(candidate) && !isSkippedPath(candidate)) {
      return candidate
    }
  }
  if (normalized.startsWith('.')) {
    return resolveChunkTarget(fromFileName, normalized, chunkMap)
  }
  return null
}

function collectReachableFiles(
  entryFiles: readonly string[],
  chunkMap: ReadonlyMap<string, ChunkInfo>,
): string[] {
  const visited = new Set<string>()
  const stack = [...entryFiles]

  while (stack.length > 0) {
    const current = stack.pop()
    if (!current || visited.has(current) || isSkippedPath(current)) {
      continue
    }
    const chunk = chunkMap.get(current)
    if (!chunk) {
      continue
    }
    visited.add(current)

    for (const imported of chunk.imports) {
      const target = resolveImportTarget(current, imported, chunkMap)
      if (target && !visited.has(target) && !isSkippedPath(target)) {
        stack.push(target)
      }
    }
  }

  return [...visited].sort()
}

function generateStyleManifest(
  indexChunk: ChunkInfo,
  program: ESTree.Program,
  chunkMap: ReadonlyMap<string, ChunkInfo>,
  sourcesMap: Readonly<Record<string, string[]>>,
): StyleManifest {
  const exportsMap: Record<string, string> = {}
  const symbolSourcesMap: Record<string, string[]> = {}
  const localToExported = new Map<string, string[]>()

  function recordSymbol(symbol: string, specifier: string): void {
    const resolved = resolveChunkTarget(indexChunk.fileName, specifier, chunkMap)
    if (!resolved) {
      return
    }
    const relPath = normalizeFileName(resolved)
    if (relPath.startsWith('components/')) {
      const slug = relPath.split('/')[1]
      if (slug) {
        exportsMap[symbol] = slug
      }
      return
    }
    if (relPath.startsWith('provider/')) {
      exportsMap[symbol] = 'provider'
      return
    }
    if (relPath.startsWith('hooks/') || relPath.startsWith('utils/')) {
      const files = collectReachableFiles([resolved], chunkMap)
      if (files.length > 0) {
        symbolSourcesMap[symbol] = files
      }
    }
  }

  for (const node of program.body) {
    if (node.type !== 'ExportNamedDeclaration') {
      continue
    }
    if (node.source) {
      const specifier = node.source.value
      for (const specifierNode of node.specifiers) {
        if (specifierNode.exportKind === 'type') {
          continue
        }
        recordSymbol(getModuleExportName(specifierNode.exported), specifier)
      }
    } else {
      for (const specifierNode of node.specifiers) {
        if (specifierNode.exportKind === 'type') {
          continue
        }
        const localName = getModuleExportName(specifierNode.local)
        const exportedName = getModuleExportName(specifierNode.exported)
        const list = localToExported.get(localName) ?? []
        list.push(exportedName)
        localToExported.set(localName, list)
      }
    }
  }

  for (const node of program.body) {
    if (node.type !== 'ImportDeclaration' || node.importKind === 'type') {
      continue
    }
    const specifier = node.source.value
    for (const specifierNode of node.specifiers) {
      if (specifierNode.type === 'ImportSpecifier' && specifierNode.importKind === 'type') {
        continue
      }
      const localName = specifierNode.local.name
      const exportedNames = localToExported.get(localName)
      if (exportedNames && exportedNames.length > 0) {
        for (const exportedName of exportedNames) {
          recordSymbol(exportedName, specifier)
        }
      } else {
        recordSymbol(localName, specifier)
      }
    }
  }

  return {
    exports: sortObject(exportsMap),
    sources: sortObject(sourcesMap),
    symbolSources: sortObject(symbolSourcesMap),
  }
}

function renderSourceFile(files: readonly string[]): string {
  return `${files.map((file) => `@source "../${file}";`).join('\n')}\n`
}

export function varletStylesPlugin(): Plugin {
  const packageRoot = path.resolve(import.meta.dirname, '..')
  const stylesDir = path.join(packageRoot, 'src', 'styles')
  const themeCssPath = path.join(stylesDir, 'theme.css')
  const animationsCssPath = path.join(stylesDir, 'animations.css')

  return {
    name: 'varlet-styles',
    buildStart() {
      this.addWatchFile(themeCssPath)
      this.addWatchFile(animationsCssPath)
    },
    generateBundle(_options, bundle) {
      const chunkMap = new Map<string, ChunkInfo>()
      for (const entry of Object.values(bundle)) {
        if (entry.type !== 'chunk') {
          continue
        }
        const fileName = normalizeFileName(entry.fileName)
        chunkMap.set(fileName, {
          code: entry.code,
          fileName,
          imports: entry.imports.map(normalizeFileName),
        })
      }

      const sourcesMap: Record<string, string[]> = {}
      const componentSeeds = new Map<string, string[]>()
      for (const fileName of chunkMap.keys()) {
        if (!fileName.startsWith('components/')) {
          continue
        }
        const slug = fileName.split('/')[1]
        if (!slug) {
          continue
        }
        const list = componentSeeds.get(slug) ?? []
        list.push(fileName)
        componentSeeds.set(slug, list)
      }

      for (const slug of [...componentSeeds.keys()].sort((a, b) => a.localeCompare(b))) {
        const seedFiles = componentSeeds.get(slug)
        if (!seedFiles || seedFiles.length === 0) {
          continue
        }
        const files = collectReachableFiles(seedFiles, chunkMap)
        if (files.length === 0) {
          continue
        }
        sourcesMap[slug] = files
        this.emitFile({
          type: 'asset',
          fileName: `styles/${slug}.css`,
          source: renderSourceFile(files),
        })
      }

      const providerEntry = 'provider/varlet-provider.js'
      if (chunkMap.has(providerEntry)) {
        const files = collectReachableFiles([providerEntry], chunkMap)
        if (files.length > 0) {
          sourcesMap.provider = files
          this.emitFile({
            type: 'asset',
            fileName: 'styles/provider.css',
            source: renderSourceFile(files),
          })
        }
      }

      const indexChunk = chunkMap.get('index.js')
      if (!indexChunk) {
        throw new Error('Expected built entry at index.js')
      }
      const manifest = generateStyleManifest(
        indexChunk,
        this.parse(indexChunk.code),
        chunkMap,
        sourcesMap,
      )
      this.emitFile({
        type: 'asset',
        fileName: 'style-manifest.json',
        source: `${JSON.stringify(manifest, null, 2)}\n`,
      })

      const concatenatedStyles = STYLE_FILES.map((file) =>
        fs.readFileSync(path.join(stylesDir, file), 'utf8').trim(),
      ).join('\n\n')

      this.emitFile({
        type: 'asset',
        fileName: 'styles.css',
        source: `${STYLES_HEADER}\n\n${concatenatedStyles}\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'theme.css',
        source: `${concatenatedStyles}\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'icons.css',
        source: "@import '@varlet/icons/dist/css/varlet-icons.css';\n",
      })
    },
  }
}
