import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import readline from 'node:readline/promises'
import { stdin, stdout } from 'node:process'

const repoRoot = path.resolve(import.meta.dirname, '..')
const pkgRelPath = 'packages/varlet-react/package.json'
const pkgPath = path.join(repoRoot, pkgRelPath)
const actionsUrl = 'https://github.com/a145789/varlet-react/actions/workflows/release.yml'

const SEMVER_RE = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/

function printHelp() {
  console.log(`Usage:
  vp run release [patch|minor|major|prerelease|<x.y.z>] [--dry-run] [--yes]

Options:
  --dry-run   Show planned changes without modifying files or git state
  -y, --yes   Skip interactive confirmation prompts
  -h, --help  Show this help message`)
}

function parseSemver(version) {
  const match = SEMVER_RE.exec(version)
  if (!match) {
    throw new Error(`Invalid semver version: "${version}"`)
  }
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
    prerelease: match[4],
  }
}

function computeNextVersion(current, target) {
  const parsed = parseSemver(current)

  if (target === 'patch') {
    return `${parsed.major}.${parsed.minor}.${parsed.patch + 1}`
  }
  if (target === 'minor') {
    return `${parsed.major}.${parsed.minor + 1}.0`
  }
  if (target === 'major') {
    return `${parsed.major + 1}.0.0`
  }
  if (target === 'prerelease') {
    if (parsed.prerelease) {
      const parts = parsed.prerelease.split('.')
      const last = parts.at(-1)
      if (/^\d+$/.test(last)) {
        parts[parts.length - 1] = String(Number(last) + 1)
        return `${parsed.major}.${parsed.minor}.${parsed.patch}-${parts.join('.')}`
      }
      return `${parsed.major}.${parsed.minor}.${parsed.patch}-${parsed.prerelease}.1`
    }
    return `${parsed.major}.${parsed.minor}.${parsed.patch + 1}-beta.0`
  }

  const normalized = target.startsWith('v') ? target.slice(1) : target
  parseSemver(normalized)
  return normalized
}

function getNpmTag(version) {
  const { prerelease } = parseSemver(version)
  if (!prerelease) {
    return 'latest'
  }
  const firstId = prerelease.split('.')[0]
  return /^[A-Za-z][0-9A-Za-z-]*$/.test(firstId) ? firstId : 'next'
}

function runGit(args, options = {}) {
  return execFileSync('git', args, {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: options.inherit ? 'inherit' : ['ignore', 'pipe', 'pipe'],
  })
}

function checkTagExists(tag) {
  try {
    runGit(['rev-parse', '-q', '--verify', `refs/tags/${tag}`])
    return true
  } catch {
    return false
  }
}

async function promptLine(rl, question) {
  return (await rl.question(question)).trim()
}

async function main() {
  const rawArgs = process.argv.slice(2)
  let dryRun = false
  let yes = false
  let versionArg

  for (const arg of rawArgs) {
    if (arg === '--help' || arg === '-h') {
      printHelp()
      return
    }
    if (arg === '--dry-run') {
      dryRun = true
      continue
    }
    if (arg === '--yes' || arg === '-y') {
      yes = true
      continue
    }
    if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`)
    }
    if (versionArg !== undefined) {
      throw new Error(`Unexpected extra argument: ${arg}`)
    }
    versionArg = arg
  }

  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'))
  const currentVersion = pkg.version
  const pkgName = pkg.name

  const statusOutput = runGit(['status', '--porcelain']).trim()
  if (statusOutput && !dryRun) {
    throw new Error(
      'Working tree is not clean. Please commit or stash your changes before releasing.',
    )
  }

  const currentBranch = runGit(['rev-parse', '--abbrev-ref', 'HEAD']).trim()
  const rl =
    stdin.isTTY && stdout.isTTY ? readline.createInterface({ input: stdin, output: stdout }) : null

  try {
    if (statusOutput && dryRun) {
      console.log('Note: working tree has uncommitted changes (allowed because --dry-run is set).')
    }

    if (currentBranch !== 'main' && !yes) {
      if (!rl) {
        throw new Error(
          `Current branch is "${currentBranch}" (not "main"). Pass --yes to override.`,
        )
      }
      const branchConfirm = await promptLine(
        rl,
        `Warning: current branch is "${currentBranch}" (not "main"). Continue anyway? [y/N] `,
      )
      if (!/^y(es)?$/i.test(branchConfirm)) {
        console.log('Release cancelled.')
        return
      }
    }

    let nextVersion
    if (versionArg !== undefined) {
      nextVersion = computeNextVersion(currentVersion, versionArg)
    } else {
      if (!rl) {
        throw new Error(
          'No version specified in non-interactive mode. Run with patch|minor|major|prerelease|<x.y.z>.',
        )
      }
      const nextPatch = computeNextVersion(currentVersion, 'patch')
      const nextMinor = computeNextVersion(currentVersion, 'minor')
      const nextMajor = computeNextVersion(currentVersion, 'major')
      const nextBeta = computeNextVersion(currentVersion, 'prerelease')

      console.log(`\nPackage: ${pkgName}`)
      console.log(`Current version: ${currentVersion}\n`)
      console.log(`  1) patch           (${nextPatch})`)
      console.log(`  2) minor           (${nextMinor})`)
      console.log(`  3) major           (${nextMajor})`)
      console.log(`  4) beta prerelease (${nextBeta})`)
      console.log('  5) custom version\n')

      const choice = await promptLine(rl, 'Select release type [1-5]: ')
      if (choice === '1') {
        nextVersion = nextPatch
      } else if (choice === '2') {
        nextVersion = nextMinor
      } else if (choice === '3') {
        nextVersion = nextMajor
      } else if (choice === '4') {
        nextVersion = nextBeta
      } else if (choice === '5') {
        const custom = await promptLine(rl, 'Enter custom semver version: ')
        nextVersion = computeNextVersion(currentVersion, custom)
      } else {
        console.log('Release cancelled.')
        return
      }
    }

    if (nextVersion === currentVersion) {
      throw new Error(
        `Next version (${nextVersion}) must differ from current version (${currentVersion}).`,
      )
    }

    const tagName = `v${nextVersion}`
    if (checkTagExists(tagName)) {
      throw new Error(`Git tag "${tagName}" already exists locally.`)
    }

    const npmTag = getNpmTag(nextVersion)

    console.log('\nRelease summary:')
    console.log(`  Package:  ${pkgName}`)
    console.log(`  Version:  ${currentVersion} -> ${nextVersion}`)
    console.log(`  Tag:      ${tagName}`)
    console.log(`  Branch:   ${currentBranch}`)
    console.log(`  npm tag:  ${npmTag}`)
    console.log('  Commands:')
    console.log(`    1. Update ${pkgRelPath} version to ${nextVersion}`)
    console.log(`    2. git add ${pkgRelPath}`)
    console.log(`    3. git commit -m "chore(release): ${tagName}"`)
    console.log(`    4. git tag -a ${tagName} -m "${tagName}"`)
    console.log('    5. git push origin HEAD')
    console.log(`    6. git push origin ${tagName}\n`)

    if (!yes) {
      if (!rl) {
        throw new Error('Confirmation required in non-interactive mode. Pass --yes to confirm.')
      }
      const confirm = await promptLine(rl, `Proceed to commit, tag, and push ${tagName}? [y/N] `)
      if (!/^y(es)?$/i.test(confirm)) {
        console.log('Release cancelled.')
        return
      }
    }

    if (dryRun) {
      console.log('Dry run complete. No files or git state were modified.')
      return
    }

    pkg.version = nextVersion
    fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8')

    runGit(['add', pkgRelPath], { inherit: true })
    runGit(['commit', '-m', `chore(release): ${tagName}`], { inherit: true })
    runGit(['tag', '-a', tagName, '-m', tagName], { inherit: true })
    runGit(['push', 'origin', 'HEAD'], { inherit: true })
    runGit(['push', 'origin', tagName], { inherit: true })

    console.log(`\nPushed ${tagName}! Track the release workflow at:`)
    console.log(`  ${actionsUrl}`)
  } finally {
    rl?.close()
  }
}

try {
  await main()
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error))
  process.exit(1)
}
