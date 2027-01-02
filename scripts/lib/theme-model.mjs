import fs from 'node:fs'

export const DARK_THEME_SELECTOR = "[data-theme='dark'], .dark"
export const NESTED_LIGHT_THEME_SELECTOR = ":where([data-theme='dark'], .dark) [data-theme='light']"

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

  for (const layerBody of extractAtRuleBlocks(css, /@layer\s+base\s*/g)) {
    for (const rule of layerBody.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const selector = rule[1].replace(/\s+/g, ' ').trim()
      const vars = parseDeclarations(rule[2])
      if (vars.size === 0) {
        continue
      }
      if (selector === NESTED_LIGHT_THEME_SELECTOR) {
        for (const [key, value] of vars) {
          lightColors.set(key, value)
        }
      } else if (selector === DARK_THEME_SELECTOR) {
        for (const [key, value] of vars) {
          darkColors.set(key, value)
        }
      } else {
        throw new Error(`Unrecognized theme selector in @layer base: ${selector}`)
      }
    }
  }

  return { baseVars, lightColors, darkColors }
}

export function buildTokenMaps(model) {
  const light = new Map([...model.baseVars, ...model.lightColors])
  const dark = new Map([...model.baseVars, ...model.darkColors])
  return { light, dark }
}

export function extractTwMergeTheme(model) {
  const text = []
  const radius = []
  const shadow = []
  const ease = []

  for (const key of model.baseVars.keys()) {
    if (key.startsWith('--text-')) {
      text.push(key.slice('--text-'.length))
    } else if (key.startsWith('--radius-')) {
      radius.push(key.slice('--radius-'.length))
    } else if (key.startsWith('--shadow-') && !key.startsWith('--shadow-key-')) {
      shadow.push(key.slice('--shadow-'.length))
    } else if (key.startsWith('--ease-')) {
      ease.push(key.slice('--ease-'.length))
    }
  }

  return { text, radius, shadow, ease }
}

function quote(value) {
  return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`
}

function renderScaleProperty(name, values) {
  const singleLine = `  ${name}: [${values.map(quote).join(', ')}],`
  if (singleLine.length <= 100) {
    return singleLine
  }
  return [`  ${name}: [`, ...values.map((value) => `    ${quote(value)},`), '  ],'].join('\n')
}

export function renderTwMergeThemeTs(model) {
  const scales = extractTwMergeTheme(model)
  return `// AUTO-GENERATED from packages/varlet-react/src/styles/theme.css.
// Do not edit manually. Run \`node scripts/generate-tokens.mjs\`.

export interface TwMergeThemeExtension {
  readonly text: readonly string[]
  readonly radius: readonly string[]
  readonly shadow: readonly string[]
  readonly ease: readonly string[]
}

export const twMergeTheme: TwMergeThemeExtension = {
${renderScaleProperty('text', scales.text)}
${renderScaleProperty('radius', scales.radius)}
${renderScaleProperty('shadow', scales.shadow)}
${renderScaleProperty('ease', scales.ease)}
}
`
}

export function loadThemeModel(themeCssPath) {
  return parseThemeModel(fs.readFileSync(themeCssPath, 'utf8'))
}
