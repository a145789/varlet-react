import { execFileSync } from 'node:child_process'
import path from 'node:path'

const repoRoot = path.resolve(import.meta.dirname, '..')
const RELEASE_COMMIT_RE = /^chore\(release\):\s*v\d+\.\d+\.\d+/
const CONVENTIONAL_RE = /^([a-z]+)(?:\(([^)]+)\))?(!)?:\s*(.+)$/
const BREAKING_BODY_RE = /^BREAKING[ -]CHANGE:\s*(.+)/m

const PRIMARY_SECTIONS = [
  { key: 'breaking', title: '### ⚠️ Breaking Changes' },
  { key: 'feat', title: '### ✨ Features' },
  { key: 'fix', title: '### 🐛 Bug Fixes' },
  { key: 'perf', title: '### ⚡ Performance' },
  { key: 'refactor', title: '### ♻️ Refactors' },
  { key: 'docs', title: '### 📚 Documentation' },
  { key: 'other', title: '### 📝 Other Changes' },
]

const MAINTENANCE_TYPES = new Set(['build', 'ci', 'chore', 'test', 'style'])

function runGit(args) {
  return execFileSync('git', args, {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  })
}

function normalizeRepoUrl(remoteUrl) {
  const trimmed = remoteUrl.trim().replace(/\.git$/, '')
  if (trimmed.startsWith('git@github.com:')) {
    return `https://github.com/${trimmed.slice('git@github.com:'.length)}`
  }
  if (trimmed.startsWith('ssh://git@github.com/')) {
    return `https://github.com/${trimmed.slice('ssh://git@github.com/'.length)}`
  }
  return trimmed
}

function resolveRepoUrl() {
  if (process.env.GITHUB_REPOSITORY) {
    return `https://github.com/${process.env.GITHUB_REPOSITORY}`
  }
  try {
    return normalizeRepoUrl(runGit(['remote', 'get-url', 'origin']))
  } catch {
    return 'https://github.com/a145789/varlet-react'
  }
}

function findPreviousTag(ref) {
  const isPrerelease = ref.includes('-')
  const args = ['describe', '--tags', '--abbrev=0', '--match', 'v*']
  if (!isPrerelease) {
    args.push('--exclude', '*-*')
  }
  args.push(`${ref}^`)

  try {
    const tag = runGit(args).trim()
    return tag || null
  } catch {
    return null
  }
}

function collectCommits(ref, prevTag) {
  const range = prevTag ? `${prevTag}..${ref}` : ref
  const raw = runGit(['log', '--no-merges', '--format=%H%x1f%h%x1f%s%x1f%b%x1e', range])
  const commits = []

  for (const record of raw.split('\x1e')) {
    const trimmed = record.trim()
    if (!trimmed) {
      continue
    }
    const [hash, shortHash, subject = '', body = ''] = trimmed.split('\x1f')
    const cleanSubject = subject.trim()
    if (!hash || !cleanSubject || RELEASE_COMMIT_RE.test(cleanSubject)) {
      continue
    }
    commits.push({
      hash: hash.trim(),
      shortHash: shortHash.trim(),
      subject: cleanSubject,
      body: body.trim(),
    })
  }

  return commits
}

function formatScope(scope) {
  if (!scope) {
    return ''
  }
  return scope
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .join(', ')
}

function formatEntry(scope, message, commit, repoUrl) {
  const link = `[${commit.shortHash}](${repoUrl}/commit/${commit.hash})`
  const normalizedScope = formatScope(scope)
  if (normalizedScope) {
    return `- **${normalizedScope}**: ${message} (${link})`
  }
  return `- ${message} (${link})`
}

function generateReleaseNotes(tagName) {
  const repoUrl = resolveRepoUrl()
  const prevTag = findPreviousTag(tagName)
  const commits = collectCommits(tagName, prevTag)

  const buckets = {
    breaking: [],
    feat: [],
    fix: [],
    perf: [],
    refactor: [],
    docs: [],
    other: [],
    maintenance: [],
  }

  for (const commit of commits) {
    const parsed = CONVENTIONAL_RE.exec(commit.subject)
    const breakingBodyMatch = BREAKING_BODY_RE.exec(commit.body)

    if (!parsed) {
      buckets.other.push(formatEntry('', commit.subject, commit, repoUrl))
      if (breakingBodyMatch) {
        buckets.breaking.push(formatEntry('', breakingBodyMatch[1].trim(), commit, repoUrl))
      }
      continue
    }

    const [, rawType, scope = '', bang, message] = parsed
    const type = rawType.toLowerCase()
    const cleanMessage = message.trim()
    const isBreaking = Boolean(bang) || Boolean(breakingBodyMatch)

    if (isBreaking) {
      const breakingMessage = breakingBodyMatch ? breakingBodyMatch[1].trim() : cleanMessage
      buckets.breaking.push(formatEntry(scope, breakingMessage, commit, repoUrl))
    }

    if (MAINTENANCE_TYPES.has(type)) {
      buckets.maintenance.push(formatEntry(scope, `${type}: ${cleanMessage}`, commit, repoUrl))
    } else if (type in buckets) {
      buckets[type].push(formatEntry(scope, cleanMessage, commit, repoUrl))
    } else {
      buckets.other.push(formatEntry(scope, `${type}: ${cleanMessage}`, commit, repoUrl))
    }
  }

  const sections = []

  for (const section of PRIMARY_SECTIONS) {
    const items = buckets[section.key]
    if (items.length > 0) {
      sections.push(`${section.title}\n\n${items.join('\n')}`)
    }
  }

  const hasPrimary = sections.length > 0
  if (buckets.maintenance.length > 0) {
    if (hasPrimary) {
      const count = buckets.maintenance.length
      const label = count === 1 ? '1 commit' : `${count} commits`
      sections.push(
        `<details>\n<summary>🔧 Maintenance (${label})</summary>\n\n${buckets.maintenance.join('\n')}\n\n</details>`,
      )
    } else {
      sections.push(`### 🔧 Maintenance\n\n${buckets.maintenance.join('\n')}`)
    }
  }

  const compareLine = prevTag
    ? `**Full Changelog**: ${repoUrl}/compare/${prevTag}...${tagName}`
    : `**Full Changelog**: ${repoUrl}/commits/${tagName}`
  sections.push(compareLine)

  return `${sections.join('\n\n')}\n`
}

const tagArg = process.argv[2] ?? 'HEAD'
process.stdout.write(generateReleaseNotes(tagArg))
