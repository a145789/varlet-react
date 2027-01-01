import fs from 'node:fs'

export function normalizeCssValue(value) {
  return value.replace(/\s+/g, ' ').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').trim()
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '')
}

function extractAtRuleBlocks(css, pattern) {
  const blocks = []
  for (const match of css.matchAll(pattern)) {
    let index = match.index + match[0].length
    while (index < css.length && /\s/.test(css[index])) {
      index += 1
    }
    if (css[index] !== '{') {
      continue
    }

    let depth = 0
    let quote = null
    for (let cursor = index; cursor < css.length; cursor += 1) {
      const char = css[cursor]
      if (quote) {
        if (char === '\\') {
          cursor += 1
        } else if (char === quote) {
          quote = null
        }
        continue
      }
      if (char === '"' || char === "'") {
        quote = char
      } else if (char === '{') {
        depth += 1
      } else if (char === '}') {
        depth -= 1
        if (depth === 0) {
          blocks.push(css.slice(index + 1, cursor))
          break
        }
      }
    }
  }
  return blocks
}

function parseDeclarations(body) {
  const values = new Map()
  for (const match of body.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    values.set(match[1], normalizeCssValue(match[2]))
  }
  return values
}

export function parseThemeModel(source) {
  const css = stripCssComments(source.replace(/\r\n/g, '\n'))
  const themeBlocks = extractAtRuleBlocks(css, /@theme\s*/g)
  if (themeBlocks.length !== 1) {
    throw new Error(`Expected exactly one @theme block, found ${themeBlocks.length}`)
  }

  const baseVars = parseDeclarations(themeBlocks[0])
  const lightColors = new Map()
  const darkColors = new Map()
  const legacyLight = new Map()
  const legacyDark = new Map()

  for (const layerBody of extractAtRuleBlocks(css, /@layer\s+base\s*/g)) {
    for (const rule of layerBody.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const selector = rule[1].replace(/\s+/g, ' ').trim()
      const vars = parseDeclarations(rule[2])
      if (vars.size === 0) {
        continue
      }
      const hasColorRoles = [...vars.keys()].some((key) => key.startsWith('--color-'))
      if (hasColorRoles) {
        if (selector === "[data-theme='light']") {
          for (const [key, value] of vars) {
            lightColors.set(key, value)
          }
        } else if (selector.includes("[data-theme='dark']")) {
          for (const [key, value] of vars) {
            darkColors.set(key, value)
          }
        } else {
          throw new Error(`Unrecognized theme selector in @layer base: ${selector}`)
        }
      } else if (selector.includes(':root') && selector.includes("[data-theme='light']")) {
        for (const [key, value] of vars) {
          legacyLight.set(key, value)
        }
      } else if (selector.includes("[data-theme='dark']")) {
        for (const [key, value] of vars) {
          legacyDark.set(key, value)
        }
      } else {
        throw new Error(`Unrecognized token selector in @layer base: ${selector}`)
      }
    }
  }

  return { baseVars, lightColors, darkColors, legacyLight, legacyDark }
}

export function buildTokenMaps(model) {
  const light = new Map([...model.baseVars, ...model.lightColors, ...model.legacyLight])
  const dark = new Map([...model.baseVars, ...model.darkColors, ...model.legacyDark])
  return { light, dark }
}

export function loadThemeModel(themeCssPath) {
  return parseThemeModel(fs.readFileSync(themeCssPath, 'utf8'))
}
