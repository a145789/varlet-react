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

function writeSourceFile(outName, entryFiles) {
  const files = collectReachableFiles(entryFiles)
  if (files.length === 0) {
    return false
  }
  const content = `${files.map((file) => `@source "../${file}";`).join('\n')}\n`
  fs.writeFileSync(path.join(distStylesOutDir, `${outName}.css`), content, 'utf8')
  return true
}

fs.mkdirSync(distDir, { recursive: true })

const styleFiles = ['theme.css', 'elevation.css', 'animations.css']
const concatenatedStyles = styleFiles
  .map((file) => fs.readFileSync(path.join(stylesDir, file), 'utf8').trim())
  .join('\n\n')

fs.writeFileSync(
  path.join(distDir, 'styles.css'),
  `@source "./";\n\n${concatenatedStyles}\n`,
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
    if (seedFiles.length > 0 && writeSourceFile(entry.name, seedFiles)) {
      count += 1
    }
  }
}

const providerEntry = path.join(distDir, 'provider', 'varlet-provider.js')
if (fs.existsSync(providerEntry) && writeSourceFile('provider', [providerEntry])) {
  count += 1
}

console.log(`Built styles.css, theme.css, icons.css, and ${count} per-component style manifests.`)
