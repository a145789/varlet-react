import fs from 'node:fs'
import path from 'node:path'

const repoRoot = path.resolve(import.meta.dirname, '..')
const vueUiRoot = 'd:/work_space/fork/varlet/packages/varlet-ui/src'
const demosRoot = path.join(repoRoot, 'apps/docs/demos')
const docsZhRoot = path.join(repoRoot, 'apps/docs/docs/zh/components')
const docsEnRoot = path.join(repoRoot, 'apps/docs/docs/en/components')

const slugs = process.argv.slice(2)
if (slugs.length === 0) {
  console.error('Usage: node scripts/check-demo-parity.mjs <component-slug> [...]')
  process.exit(1)
}

let hasFailure = false
const rows = []

for (const slug of slugs) {
  const vueExamplePath = path.join(vueUiRoot, slug, 'example/index.vue')
  let vueSections = null
  if (fs.existsSync(vueExamplePath)) {
    const vueContent = fs.readFileSync(vueExamplePath, 'utf8')
    const matches = vueContent.match(/<app-type[^>]*>[\s\S]*?<\/app-type>/g) ?? []
    vueSections = matches.length
  }

  const demoDir = path.join(demosRoot, slug)
  const demoFiles = fs.existsSync(demoDir)
    ? fs
        .readdirSync(demoDir)
        .filter((file) => file.endsWith('.tsx'))
        .sort()
    : []

  let reactSections = 0
  for (const file of demoFiles) {
    const content = fs.readFileSync(path.join(demoDir, file), 'utf8')
    const sectionMatches = content.match(/className=["']demo-section["']/g) ?? []
    const titleMatches = content.match(/className=["']demo-title["']/g) ?? []
    reactSections += Math.max(sectionMatches.length, titleMatches.length)
  }

  const zhMdxPath = path.join(docsZhRoot, `${slug}.mdx`)
  const enMdxPath = path.join(docsEnRoot, `${slug}.mdx`)
  const zhMdx = fs.existsSync(zhMdxPath) ? fs.readFileSync(zhMdxPath, 'utf8') : ''
  const enMdx = fs.existsSync(enMdxPath) ? fs.readFileSync(enMdxPath, 'utf8') : ''

  const missingInZh = demoFiles.filter((file) => !zhMdx.includes(`demos/${slug}/${file}`))
  const missingInEn = demoFiles.filter((file) => !enMdx.includes(`demos/${slug}/${file}`))

  let status = 'OK'
  const issues = []
  if (demoFiles.length === 0 || reactSections === 0) {
    status = 'FAIL'
    issues.push('no demo sections')
    hasFailure = true
  }
  if (missingInZh.length > 0) {
    status = 'FAIL'
    issues.push(`missing in zh: ${missingInZh.join(', ')}`)
    hasFailure = true
  }
  if (missingInEn.length > 0) {
    status = 'FAIL'
    issues.push(`missing in en: ${missingInEn.join(', ')}`)
    hasFailure = true
  }
  if (vueSections !== null && reactSections < vueSections && status === 'OK') {
    status = 'WARN'
    issues.push(`react ${reactSections} < vue ${vueSections}`)
  }

  rows.push({
    slug,
    vue: vueSections === null ? 'n/a' : String(vueSections),
    files: String(demoFiles.length),
    react: String(reactSections),
    status,
    note: issues.join('; ') || '-',
  })
}

console.log('Component       | Vue <app-type> | Demo Files | React Sections | Status | Note')
console.log('----------------|----------------|------------|----------------|--------|-----')
for (const row of rows) {
  console.log(
    `${row.slug.padEnd(15)} | ${row.vue.padEnd(14)} | ${row.files.padEnd(10)} | ${row.react.padEnd(14)} | ${row.status.padEnd(6)} | ${row.note}`,
  )
}

if (hasFailure) {
  process.exit(1)
}
