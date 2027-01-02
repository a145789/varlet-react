import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const stylesDir = path.join(packageRoot, 'src', 'styles')
const distDir = path.join(packageRoot, 'dist')
const distComponentsDir = path.join(distDir, 'components')
const distStylesOutDir = path.join(distDir, 'styles')

const SKIP_DIRS = new Set([path.join(distDir, 'locale'), path.join(distDir, 'tokens')])

function isSkippedPath(filePath) {
  for (const dir of SKIP_DIRS) {
    if (filePath === dir || filePath.startsWith(`${dir}${path.sep}`)) {
      return true
    }
  }
  return false
}

function resolveDistModule(fromFile, specifier) {
  if (!specifier.startsWith('.')) {
    return null
  }
  const base = path.resolve(path.dirname(fromFile), specifier)
  const candidates = [base, `${base}.js`, path.join(base, 'index.js')]
  for (const candidate of candidates) {
    if (candidate.endsWith('.js') && candidate.startsWith(`${distDir}${path.sep}`)) {
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        return candidate
      }
    }
  }
  return null
}

const STATIC_IMPORT_RE =
  /(?:^|[\s;])(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?['"]([^'"]+)['"]/gm

function collectJsFiles(dir) {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...collectJsFiles(full))
    } else if (entry.isFile() && entry.name.endsWith('.js')) {
      results.push(full)
    }
  }
  return results.sort()
}

function collectReachableFiles(entryFiles) {
  const visited = new Set()
  const stack = [...entryFiles]

  while (stack.length > 0) {
    const current = stack.pop()
    if (!current || visited.has(current) || isSkippedPath(current)) {
      continue
    }
    if (!fs.existsSync(current)) {
      continue
    }
    visited.add(current)

    const source = fs.readFileSync(current, 'utf8')
    STATIC_IMPORT_RE.lastIndex = 0
    let match = STATIC_IMPORT_RE.exec(source)
    while (match !== null) {
      const resolved = resolveDistModule(current, match[1])
      if (resolved && !visited.has(resolved) && !isSkippedPath(resolved)) {
        stack.push(resolved)
      }
      match = STATIC_IMPORT_RE.exec(source)
    }
  }

  return [...visited].map((file) => path.relative(distDir, file).replace(/\\/g, '/')).sort()
}

function sortObject(record) {
  const sorted = {}
  for (const key of Object.keys(record).sort()) {
    sorted[key] = record[key]
  }
  return sorted
}

function parseNamedSpecifiers(braceBody) {
  const pairs = []
  for (const rawPart of braceBody.split(',')) {
    const part = rawPart.trim()
    if (!part || /^type\s+/.test(part)) {
      continue
    }
    const asMatch = part.match(/^([$\w]+)\s+as\s+([$\w]+)$/)
    if (asMatch) {
      pairs.push({ imported: asMatch[1], local: asMatch[2] })
    } else if (/^[$\w]+$/.test(part)) {
      pairs.push({ imported: part, local: part })
    }
  }
  return pairs
}

function generateStyleManifest(sourcesMap) {
  const distIndexPath = path.join(distDir, 'index.js')
  const exportsMap = {}
  const symbolSourcesMap = {}

  if (!fs.existsSync(distIndexPath)) {
    throw new Error(`Expected built entry at ${distIndexPath}`)
  }

  const indexSource = fs.readFileSync(distIndexPath, 'utf8')

  // Map local bindings to exported names from final `export { ... };` blocks (without `from`).
  const localToExported = new Map()
  const finalExportRe = /(?:^|[\s;])export\s+\{([^}]*)\}(?!\s*from\b)/gm
  let exportMatch = finalExportRe.exec(indexSource)
  while (exportMatch !== null) {
    for (const { imported, local } of parseNamedSpecifiers(exportMatch[1])) {
      const list = localToExported.get(imported) ?? []
      list.push(local)
      localToExported.set(imported, list)
    }
    exportMatch = finalExportRe.exec(indexSource)
  }

  function recordSymbol(symbol, specifier) {
    const resolved = resolveDistModule(distIndexPath, specifier)
    if (!resolved) {
      return
    }
    const relPath = path.relative(distDir, resolved).replaceAll('\\', '/')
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
      const files = collectReachableFiles([resolved])
      if (files.length > 0) {
        symbolSourcesMap[symbol] = files
      }
    }
  }

  // Parse `import { ... } from "./..."` statements.
  const importRe = /(?:^|[\s;])import\s+\{([^}]*)\}\s+from\s+['"]([^'"]+)['"]/gm
  let importMatch = importRe.exec(indexSource)
  while (importMatch !== null) {
    const specifier = importMatch[2]
    for (const { local } of parseNamedSpecifiers(importMatch[1])) {
      const exportedNames = localToExported.get(local)
      if (exportedNames && exportedNames.length > 0) {
        for (const exportedName of exportedNames) {
          recordSymbol(exportedName, specifier)
        }
      } else {
        recordSymbol(local, specifier)
      }
    }
    importMatch = importRe.exec(indexSource)
  }

  // Also handle direct `export { ... } from "./..."` re-exports if emitted.
  const reExportRe = /(?:^|[\s;])export\s+\{([^}]*)\}\s+from\s+['"]([^'"]+)['"]/gm
  let reExportMatch = reExportRe.exec(indexSource)
  while (reExportMatch !== null) {
    const specifier = reExportMatch[2]
    for (const { local } of parseNamedSpecifiers(reExportMatch[1])) {
      recordSymbol(local, specifier)
    }
    reExportMatch = reExportRe.exec(indexSource)
  }

  const manifest = {
    exports: sortObject(exportsMap),
    sources: sortObject(sourcesMap),
    symbolSources: sortObject(symbolSourcesMap),
  }
  const manifestPath = path.join(distDir, 'style-manifest.json')
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')
  return manifest
}

function writeSourceFile(outName, entryFiles) {
  const files = collectReachableFiles(entryFiles)
  if (files.length === 0) {
    return null
  }
  const content = `${files.map((file) => `@source "../${file}";`).join('\n')}\n`
  fs.writeFileSync(path.join(distStylesOutDir, `${outName}.css`), content, 'utf8')
  return files
}

fs.mkdirSync(distDir, { recursive: true })

const styleFiles = ['theme.css', 'animations.css']
const concatenatedStyles = styleFiles
  .map((file) => fs.readFileSync(path.join(stylesDir, file), 'utf8').trim())
  .join('\n\n')

const stylesHeader = [
  '@source "./components";',
  '@source "./provider";',
  '@source "./hooks";',
  '@source "./utils";',
].join('\n')

fs.writeFileSync(
  path.join(distDir, 'styles.css'),
  `${stylesHeader}\n\n${concatenatedStyles}\n`,
  'utf8',
)
fs.writeFileSync(path.join(distDir, 'theme.css'), `${concatenatedStyles}\n`, 'utf8')
fs.writeFileSync(
  path.join(distDir, 'icons.css'),
  "@import '@varlet/icons/dist/css/varlet-icons.css';\n",
  'utf8',
)

// Emit per-component `@source` manifests for strict CSS tree-shaking
fs.rmSync(distStylesOutDir, { recursive: true, force: true })
fs.mkdirSync(distStylesOutDir, { recursive: true })

const sourcesMap = {}
let count = 0
if (fs.existsSync(distComponentsDir)) {
  const entries = fs
    .readdirSync(distComponentsDir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue
    }
    const compDir = path.join(distComponentsDir, entry.name)
    const seedFiles = collectJsFiles(compDir)
    if (seedFiles.length > 0) {
      const files = writeSourceFile(entry.name, seedFiles)
      if (files) {
        sourcesMap[entry.name] = files
        count += 1
      }
    }
  }
}

const providerEntry = path.join(distDir, 'provider', 'varlet-provider.js')
if (fs.existsSync(providerEntry)) {
  const files = writeSourceFile('provider', [providerEntry])
  if (files) {
    sourcesMap.provider = files
    count += 1
  }
}

const manifest = generateStyleManifest(sourcesMap)
console.log(
  `Built styles.css, theme.css, icons.css, ${count} per-component style manifests, and style-manifest.json (${Object.keys(manifest.exports).length} exports, ${Object.keys(manifest.symbolSources).length} symbolSources).`,
)
