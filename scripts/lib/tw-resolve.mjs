// Compiles Tailwind candidates once and resolves their declarations to literal values.
// Public API: build(candidates, options), resolveValue(rawValue, variables),
// normalizeValue(rawValue), valuesEqual(a, b).

import path from 'node:path'
import { compile } from '@tailwindcss/node'
import { buildTokenMaps, loadThemeModel } from './theme-model.mjs'

const REPO_ROOT = path.resolve(import.meta.dirname, '../..')
const DEFAULT_PACKAGE_DIR = path.join(REPO_ROOT, 'packages/varlet-react')
const DEFAULT_THEME_CSS = path.join(DEFAULT_PACKAGE_DIR, 'src/styles/theme.css')
const DEFAULT_ENTRY = [
  '@import "tailwindcss";',
  '@import "./src/styles/theme.css";',
  '@import "./src/styles/animations.css";',
  '',
].join('\n')

const compilerCache = new Map()
const themeModelCache = new Map()

function toPosix(value) {
  return value.replace(/\\/g, '/')
}

function getCompiler(base, entry) {
  const key = `${base}\n${entry}`
  let promise = compilerCache.get(key)
  if (!promise) {
    promise = compile(entry, { base, onDependency: () => {} })
    compilerCache.set(key, promise)
    promise.catch(() => compilerCache.delete(key))
  }
  return promise
}

function getTokenMaps(themeCssPath) {
  let maps = themeModelCache.get(themeCssPath)
  if (!maps) {
    maps = buildTokenMaps(loadThemeModel(themeCssPath))
    themeModelCache.set(themeCssPath, maps)
  }
  return maps
}

// --- public: build ---------------------------------------------------------

/**
 * Compiles all candidates in one Tailwind build and resolves each utility's own
 * declarations for the light and dark themes.
 * @returns {Promise<Map<string, { light: Record<string, string>, dark: Record<string, string> }>>}
 */
export async function build(candidates, options = {}) {
  const list = []
  const wanted = new Set()
  for (const raw of candidates ?? []) {
    const candidate = String(raw).trim()
    if (candidate && !wanted.has(candidate)) {
      wanted.add(candidate)
      list.push(candidate)
    }
  }

  const result = new Map()
  for (const candidate of list) {
    result.set(candidate, { light: {}, dark: {} })
  }
  if (list.length === 0) {
    return result
  }

  const base = toPosix(options.base ?? DEFAULT_PACKAGE_DIR)
  const entry = options.entry ?? DEFAULT_ENTRY
  const compiler = await getCompiler(base, entry)

  let css = ''
  try {
    css = compiler.build(list)
  } catch {
    // An odd candidate must never take the whole batch down: leave empty records.
    return result
  }

  const utilities = collectUtilityRules(css, wanted)
  const variables = buildVariableMaps(css, options.themeCss ?? DEFAULT_THEME_CSS)

  for (const candidate of list) {
    const declarations = utilities.get(candidate) ?? []
    const record = result.get(candidate)
    record.light = resolveDeclarations(declarations, variables.light)
    record.dark = resolveDeclarations(declarations, variables.dark)
  }
  return result
}

// --- public: resolveValue --------------------------------------------------

/**
 * Resolves var() (with nested fallbacks and a cycle guard), simple calc()
 * arithmetic, color-mix() (see notes below) and rem -> px (16px base).
 * Anything that cannot be resolved is returned unchanged.
 */
export function resolveValue(rawValue, variables) {
  if (rawValue === null || rawValue === undefined) {
    return ''
  }
  const substituted = substituteVars(String(rawValue), variables, new Set())
  return finishValue(substituted)
}

function substituteVars(input, variables, stack) {
  let output = ''
  let index = 0
  while (index < input.length) {
    const found = indexOfVar(input, index)
    if (found === -1) {
      output += input.slice(index)
      break
    }
    output += input.slice(index, found)
    const open = found + 3
    const close = findMatchingParen(input, open)
    if (close === -1) {
      output += input.slice(found)
      break
    }
    const inner = input.slice(open + 1, close)
    const parts = splitTopLevel(inner, ',')
    const name = parts[0].trim()
    const fallback = parts.length > 1 ? parts.slice(1).join(',').trim() : null
    const raw = lookupVariable(variables, name)

    let replacement
    if (raw === undefined || isInvalidCustomValue(raw) || stack.has(name)) {
      replacement =
        fallback === null
          ? input.slice(found, close + 1)
          : substituteVars(fallback, variables, stack)
    } else {
      const nextStack = new Set(stack)
      nextStack.add(name)
      replacement = substituteVars(String(raw), variables, nextStack)
    }
    output += replacement
    index = close + 1
  }
  return output
}

function indexOfVar(input, from) {
  const lower = input.toLowerCase()
  return lower.indexOf('var(', from)
}

function lookupVariable(variables, name) {
  if (!variables || !name) {
    return undefined
  }
  if (variables instanceof Map) {
    return variables.get(name)
  }
  if (typeof variables === 'object' && Object.prototype.hasOwnProperty.call(variables, name)) {
    return variables[name]
  }
  return undefined
}

function isInvalidCustomValue(raw) {
  const text = String(raw).trim().toLowerCase()
  // `initial` on an (unregistered) custom property is the guaranteed-invalid value.
  return text === '' || text === 'initial'
}

// Evaluates calc() and color-mix() innermost-first; leaves unknown functions intact.
function finishValue(raw) {
  let value = evaluateFunctions(String(raw))
  value = value.replace(
    /([+-]?(?:\d+\.?\d*|\.\d+))rem\b/gi,
    (_, number) => `${formatNumber(parseFloat(number) * 16)}px`,
  )
  return collapseWhitespace(value)
}

function evaluateFunctions(input) {
  let output = ''
  let index = 0
  while (index < input.length) {
    const ch = input[index]
    if (ch === '"' || ch === "'") {
      const end = skipQuoted(input, index)
      output += input.slice(index, end)
      index = end
      continue
    }
    if (/[a-zA-Z-]/.test(ch)) {
      let end = index
      while (end < input.length && /[a-zA-Z0-9_-]/.test(input[end])) {
        end += 1
      }
      if (input[end] === '(') {
        const close = findMatchingParen(input, end)
        if (close !== -1) {
          const name = input.slice(index, end).toLowerCase()
          const inner = evaluateFunctions(input.slice(end + 1, close))
          const evaluated = evaluateFunction(name, inner)
          output += evaluated !== null ? evaluated : `${input.slice(index, end)}(${inner})`
          index = close + 1
          continue
        }
      }
      output += input.slice(index, end)
      index = end
      continue
    }
    output += ch
    index += 1
  }
  return output
}

function evaluateFunction(name, inner) {
  if (name === 'calc') {
    const value = parseCalc(inner)
    return value === null ? null : formatQuantity(value)
  }
  if (name === 'color-mix') {
    return evaluateColorMix(inner)
  }
  return null
}

// --- calc() ----------------------------------------------------------------

function parseCalc(source) {
  const tokens = tokenizeCalc(source)
  if (!tokens) {
    return null
  }
  let position = 0
  const peek = () => tokens[position]
  const take = () => tokens[position++]

  const fail = () => {
    throw new Error('calc')
  }

  const parseFactor = () => {
    const token = peek()
    if (!token) {
      fail()
    }
    if (token.type === '+' || token.type === '-') {
      take()
      const value = parseFactor()
      return { value: token.type === '-' ? -value.value : value.value, unit: value.unit }
    }
    if (token.type === '(') {
      take()
      const value = parseSum()
      const closing = take()
      if (!closing || closing.type !== ')') {
        fail()
      }
      return value
    }
    if (token.type === 'number') {
      take()
      return { value: token.value, unit: token.unit }
    }
    fail()
  }

  const parseProduct = () => {
    let left = parseFactor()
    while (peek() && (peek().type === '*' || peek().type === '/')) {
      const operator = take().type
      const right = parseFactor()
      left = multiply(left, right, operator)
      if (!left) {
        fail()
      }
    }
    return left
  }

  const parseSum = () => {
    let left = parseProduct()
    while (peek() && (peek().type === '+' || peek().type === '-')) {
      const operator = take().type
      const right = parseProduct()
      left = add(left, right, operator)
      if (!left) {
        fail()
      }
    }
    return left
  }

  try {
    const value = parseSum()
    return position === tokens.length ? value : null
  } catch {
    return null
  }
}

function tokenizeCalc(source) {
  const tokens = []
  let index = 0
  while (index < source.length) {
    const ch = source[index]
    if (/\s/.test(ch)) {
      index += 1
      continue
    }
    if ('+-*/()'.includes(ch)) {
      tokens.push({ type: ch })
      index += 1
      continue
    }
    const match = /^(\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i.exec(source.slice(index))
    if (match) {
      const unitMatch = /^[a-zA-Z%]+/.exec(source.slice(index + match[0].length))
      index += match[0].length
      let unit = (unitMatch ? unitMatch[0] : '').toLowerCase()
      if (unitMatch) {
        index += unitMatch[0].length
      }
      let value = parseFloat(match[0])
      if (unit === 'rem') {
        value *= 16
        unit = 'px'
      }
      tokens.push({ type: 'number', value, unit })
      continue
    }
    // infinity, NaN, unresolved var(), pi, nested functions: leave the calc() alone.
    return null
  }
  return tokens
}

function add(left, right, operator) {
  if (left.unit === right.unit) {
    return {
      value: operator === '-' ? left.value - right.value : left.value + right.value,
      unit: left.unit,
    }
  }
  if (left.unit === '' && left.value === 0) {
    return { value: operator === '-' ? -right.value : right.value, unit: right.unit }
  }
  if (right.unit === '' && right.value === 0) {
    return left
  }
  return null
}

function multiply(left, right, operator) {
  if (operator === '*') {
    if (left.unit === '') {
      return { value: left.value * right.value, unit: right.unit }
    }
    if (right.unit === '') {
      return { value: left.value * right.value, unit: left.unit }
    }
    return null
  }
  if (right.value === 0) {
    return null
  }
  if (right.unit === '') {
    return { value: left.value / right.value, unit: left.unit }
  }
  if (left.unit === right.unit) {
    return { value: left.value / right.value, unit: '' }
  }
  return null
}

// --- color-mix() -----------------------------------------------------------
// Computed for `in srgb` with any two computable colors, and for any other
// interpolation space when one side is fully transparent (the `/N` opacity
// pattern Tailwind emits, e.g. bg-primary/12). Other mixes stay as written.

function evaluateColorMix(inner) {
  const parts = splitTopLevel(inner, ',')
  if (parts.length !== 3) {
    return null
  }
  const spaceMatch = /^\s*in\s+([a-z-]+)\s*$/i.exec(parts[0])
  if (!spaceMatch) {
    return null
  }
  const space = spaceMatch[1].toLowerCase()
  const first = parseMixArgument(parts[1])
  const second = parseMixArgument(parts[2])
  if (!first || !second || !first.color || !second.color) {
    return null
  }

  let percentA = first.percent
  let percentB = second.percent
  if (percentA === null && percentB === null) {
    percentA = 50
    percentB = 50
  } else if (percentA === null) {
    percentA = 100 - percentB
  } else if (percentB === null) {
    percentB = 100 - percentA
  }
  if (percentA < 0 || percentB < 0) {
    return null
  }
  const total = percentA + percentB
  if (total <= 0) {
    return null
  }
  const weightA = percentA / total
  const weightB = percentB / total
  // Below 100% the missing part is transparent, which scales the result alpha.
  const alphaScale = total < 100 ? total / 100 : 1

  const colorA = first.color
  const colorB = second.color

  if (space === 'srgb') {
    const alpha = colorA.a * weightA + colorB.a * weightB
    if (alpha <= 0) {
      return 'rgba(0, 0, 0, 0)'
    }
    const channel = (x, y) => (x * colorA.a * weightA + y * colorB.a * weightB) / alpha
    return formatRgba({
      r: channel(colorA.r, colorB.r),
      g: channel(colorA.g, colorB.g),
      b: channel(colorA.b, colorB.b),
      a: clamp(alpha * alphaScale, 0, 1),
    })
  }

  if (colorA.a === 0 || colorB.a === 0) {
    const opaque = colorA.a === 0 ? colorB : colorA
    const weight = colorA.a === 0 ? weightB : weightA
    return formatRgba({
      r: opaque.r,
      g: opaque.g,
      b: opaque.b,
      a: clamp(opaque.a * weight * alphaScale, 0, 1),
    })
  }
  return null
}

function parseMixArgument(argument) {
  const text = argument.trim()
  if (!text) {
    return null
  }
  const match = /^(.*?)\s+([+-]?(?:\d+\.?\d*|\.\d+))%\s*$/.exec(text)
  const colorText = match ? match[1].trim() : text
  const percent = match ? parseFloat(match[2]) : null
  return { color: parseColor(colorText), percent }
}

// --- public: normalizeValue & valuesEqual ----------------------------------

const COLOR_ALPHA_TOLERANCE = 0.004 // half of one 8-bit alpha step
const LENGTH_TOLERANCE_PX = 0.01

/**
 * Canonical comparable form: colors -> `rgba(r, g, b, a)`; lengths -> px;
 * unitless numbers -> numeric; box-shadow lists -> visible layers only;
 * anything else -> whitespace/comma-normalized, lowercased when unquoted.
 */
export function normalizeValue(rawValue) {
  const value = finishValue(rawValue === null || rawValue === undefined ? '' : String(rawValue))
  const color = parseColor(value)
  if (color) {
    return formatRgba(color)
  }
  const shadow = normalizeShadow(value)
  if (shadow !== null) {
    return shadow
  }
  const quantity = parseQuantity(value)
  if (quantity) {
    return formatQuantity(quantity)
  }
  return normalizeString(value)
}

/** True when two raw values denote the same literal color, length, number or string. */
export function valuesEqual(a, b) {
  const left = normalizeValue(a)
  const right = normalizeValue(b)
  if (left === right) {
    return true
  }
  const leftColor = parseColor(left)
  const rightColor = parseColor(right)
  if (leftColor && rightColor) {
    return (
      leftColor.r === rightColor.r &&
      leftColor.g === rightColor.g &&
      leftColor.b === rightColor.b &&
      Math.abs(leftColor.a - rightColor.a) <= COLOR_ALPHA_TOLERANCE
    )
  }
  if (leftColor || rightColor) {
    return false
  }
  const leftShadow = parseShadowLayers(left)
  const rightShadow = parseShadowLayers(right)
  if (leftShadow && rightShadow) {
    return shadowsEqual(leftShadow, rightShadow)
  }
  const leftQuantity = parseQuantity(left)
  const rightQuantity = parseQuantity(right)
  if (leftQuantity && rightQuantity) {
    return quantitiesEqual(leftQuantity, rightQuantity)
  }
  if (leftQuantity || rightQuantity) {
    return false
  }
  return left === right
}

function quantitiesEqual(left, right) {
  const leftLength = isLength(left)
  const rightLength = isLength(right)
  if (leftLength && rightLength) {
    return Math.abs(left.value - right.value) <= LENGTH_TOLERANCE_PX
  }
  if (leftLength || rightLength) {
    return false
  }
  const epsilon = 1e-6 * Math.max(1, Math.abs(left.value), Math.abs(right.value))
  if (left.unit === right.unit) {
    return Math.abs(left.value - right.value) <= epsilon
  }
  // opacity-50 (`50%`) and Vue's `0.5` are the same literal.
  if (left.unit === '%' && right.unit === '') {
    return Math.abs(left.value / 100 - right.value) <= epsilon
  }
  if (left.unit === '' && right.unit === '%') {
    return Math.abs(left.value - right.value / 100) <= epsilon
  }
  return false
}

function isLength(quantity) {
  return quantity.unit === 'px' || (quantity.unit === '' && quantity.value === 0)
}

function parseQuantity(value) {
  const match = /^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(px|rem|%|[a-z]+)?$/i.exec(value.trim())
  if (!match) {
    return null
  }
  let number = parseFloat(match[1])
  let unit = (match[2] ?? '').toLowerCase()
  if (unit === 'rem') {
    number *= 16
    unit = 'px'
  }
  return { value: number, unit }
}

function formatQuantity(quantity) {
  return `${formatNumber(quantity.value)}${quantity.unit}`
}

function formatNumber(value) {
  if (!Number.isFinite(value)) {
    return String(value)
  }
  const rounded = Math.round(value * 1e6) / 1e6
  return rounded === 0 ? '0' : String(rounded)
}

function normalizeString(value) {
  let text = collapseWhitespace(value)
  text = text.replace(/\s*,\s*/g, ', ')
  if (!/["']/.test(text)) {
    text = text.toLowerCase()
  }
  return text
}

function collapseWhitespace(value) {
  return value.replace(/\s+/g, ' ').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').trim()
}

// Tailwind's shadow utilities are a list of layers: four always-transparent
// `0 0 #0000` placeholders plus the real layers. Layers are normalized and
// invisible ones dropped so the result matches Vue's elevation value.
function normalizeShadow(value) {
  const layers = parseShadowLayers(value)
  if (!layers) {
    return null
  }
  const result = []
  for (const layer of layers) {
    if (isInvisibleShadow(layer)) {
      continue
    }
    let text = layer.inset ? 'inset ' : ''
    text += layer.lengths.map(formatQuantity).join(' ')
    if (layer.color !== null) {
      text += ` ${typeof layer.color === 'string' ? layer.color : formatRgba(layer.color)}`
    }
    result.push(text)
  }
  return result.length === 0 ? 'none' : result.join(', ')
}

// Splits a shadow list into layers; null when the value is not shadow-shaped.
// Lengths are normalized to px so `0` and `0px` compare the same.
function parseShadowLayers(value) {
  const parts = splitTopLevel(value, ',').map((layer) => layer.trim())
  if (parts.length === 0 || parts.some((part) => !part)) {
    return null
  }
  const layers = []
  let sawColor = false
  for (const part of parts) {
    const tokens = splitValueTokens(part)
    const layer = { inset: false, lengths: [], color: null }
    for (const token of tokens) {
      const lower = token.toLowerCase()
      if (lower === 'inset') {
        layer.inset = true
        continue
      }
      if (lower === 'none') {
        return null
      }
      const parsedColor = parseColor(token)
      if (parsedColor) {
        if (layer.color !== null) {
          return null
        }
        layer.color = parsedColor
        sawColor = true
        continue
      }
      if (lower === 'currentcolor') {
        if (layer.color !== null) {
          return null
        }
        layer.color = 'currentcolor'
        sawColor = true
        continue
      }
      const quantity = parseQuantity(token)
      if (quantity && (quantity.unit === 'px' || (quantity.unit === '' && quantity.value === 0))) {
        layer.lengths.push({ value: quantity.value, unit: 'px' })
        continue
      }
      return null
    }
    if (layer.lengths.length < 2 || layer.lengths.length > 4) {
      return null
    }
    layers.push(layer)
  }
  return sawColor ? layers : null
}

function isInvisibleShadow(layer) {
  return (
    typeof layer.color === 'object' &&
    layer.color !== null &&
    layer.color.a === 0 &&
    layer.lengths.every((item) => item.value === 0)
  )
}

function shadowsEqual(left, right) {
  const visibleLeft = left.filter((layer) => !isInvisibleShadow(layer))
  const visibleRight = right.filter((layer) => !isInvisibleShadow(layer))
  if (visibleLeft.length === 0 && visibleRight.length === 0) {
    return true
  }
  if (visibleLeft.length !== visibleRight.length) {
    return false
  }
  return visibleLeft.every((layer, index) => {
    const other = visibleRight[index]
    if (layer.inset !== other.inset || layer.lengths.length !== other.lengths.length) {
      return false
    }
    if (
      layer.lengths.some(
        (item, i) => Math.abs(item.value - other.lengths[i].value) > LENGTH_TOLERANCE_PX,
      )
    ) {
      return false
    }
    return shadowColorsEqual(layer.color, other.color)
  })
}

function shadowColorsEqual(left, right) {
  // An omitted color means currentColor.
  const a = left === null ? 'currentcolor' : left
  const b = right === null ? 'currentcolor' : right
  if (typeof a === 'string' || typeof b === 'string') {
    return a === b
  }
  return a.r === b.r && a.g === b.g && a.b === b.b && Math.abs(a.a - b.a) <= COLOR_ALPHA_TOLERANCE
}

// --- colors ----------------------------------------------------------------

function parseColor(input) {
  if (typeof input !== 'string') {
    return null
  }
  const text = input.trim().toLowerCase()
  if (!text) {
    return null
  }
  if (text === 'transparent') {
    return { r: 0, g: 0, b: 0, a: 0 }
  }
  if (text[0] === '#') {
    const hex = text.slice(1)
    if (!/^[0-9a-f]+$/.test(hex)) {
      return null
    }
    if (hex.length === 3 || hex.length === 4) {
      const a = hex.length === 4 ? parseInt(hex[3] + hex[3], 16) / 255 : 1
      return {
        r: parseInt(hex[0] + hex[0], 16),
        g: parseInt(hex[1] + hex[1], 16),
        b: parseInt(hex[2] + hex[2], 16),
        a,
      }
    }
    if (hex.length === 6 || hex.length === 8) {
      const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1
      return {
        r: parseInt(hex.slice(0, 2), 16),
        g: parseInt(hex.slice(2, 4), 16),
        b: parseInt(hex.slice(4, 6), 16),
        a,
      }
    }
    return null
  }

  const match = /^(rgba?|hsla?)\(([^()]*)\)$/.exec(text)
  if (!match) {
    return null
  }
  const fn = match[1]
  const body = match[2].trim()
  let components
  let alphaText = null
  if (body.includes(',')) {
    const parts = body.split(',').map((part) => part.trim())
    if (parts.length !== 3 && parts.length !== 4) {
      return null
    }
    components = parts.slice(0, 3)
    alphaText = parts[3] ?? null
  } else {
    const slash = body.split('/')
    if (slash.length > 2) {
      return null
    }
    components = slash[0].trim().split(/\s+/)
    if (components.length !== 3) {
      return null
    }
    alphaText = slash[1] ? slash[1].trim() : null
  }
  const alpha = alphaText === null ? 1 : parseAlpha(alphaText)
  if (alpha === null) {
    return null
  }

  if (fn === 'rgb' || fn === 'rgba') {
    const channels = components.map(parseRgbChannel)
    if (channels.some((channel) => channel === null)) {
      return null
    }
    return {
      r: clampByte(channels[0]),
      g: clampByte(channels[1]),
      b: clampByte(channels[2]),
      a: alpha,
    }
  }
  const hue = parseHue(components[0])
  const saturation = parsePercentComponent(components[1])
  const lightness = parsePercentComponent(components[2])
  if (hue === null || saturation === null || lightness === null) {
    return null
  }
  const rgb = hslToRgb(hue, saturation, lightness)
  return { r: Math.round(rgb.r), g: Math.round(rgb.g), b: Math.round(rgb.b), a: alpha }
}

function parseRgbChannel(text) {
  const match = /^([+-]?(?:\d+\.?\d*|\.\d+))(%?)$/.exec(text)
  if (!match) {
    return null
  }
  const value = parseFloat(match[1])
  return match[2] === '%' ? (value / 100) * 255 : value
}

function parseAlpha(text) {
  const match = /^([+-]?(?:\d+\.?\d*|\.\d+))(%?)$/.exec(text)
  if (!match) {
    return null
  }
  const value = parseFloat(match[1])
  return clamp(match[2] === '%' ? value / 100 : value, 0, 1)
}

function parsePercentComponent(text) {
  const match = /^([+-]?(?:\d+\.?\d*|\.\d+))%$/.exec(text)
  return match ? clamp(parseFloat(match[1]) / 100, 0, 1) : null
}

function parseHue(text) {
  const match = /^([+-]?(?:\d+\.?\d*|\.\d+))(deg|grad|rad|turn)?$/.exec(text)
  if (!match) {
    return null
  }
  const value = parseFloat(match[1])
  switch (match[2]) {
    case 'grad':
      return value * 0.9
    case 'rad':
      return (value * 180) / Math.PI
    case 'turn':
      return value * 360
    default:
      return value
  }
}

function hslToRgb(hue, saturation, lightness) {
  const h = ((hue % 360) + 360) % 360
  const c = (1 - Math.abs(2 * lightness - 1)) * saturation
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = lightness - c / 2
  let r = 0
  let g = 0
  let b = 0
  if (h < 60) {
    r = c
    g = x
  } else if (h < 120) {
    r = x
    g = c
  } else if (h < 180) {
    g = c
    b = x
  } else if (h < 240) {
    g = x
    b = c
  } else if (h < 300) {
    r = x
    b = c
  } else {
    r = c
    b = x
  }
  return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 }
}

function formatRgba(color) {
  return `rgba(${clampByte(color.r)}, ${clampByte(color.g)}, ${clampByte(color.b)}, ${formatNumber(clamp(color.a, 0, 1))})`
}

function clampByte(value) {
  return Math.round(clamp(value, 0, 255))
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

// --- declarations -> records -----------------------------------------------

function resolveDeclarations(declarations, baseVariables) {
  if (declarations.length === 0) {
    return {}
  }
  // Rule-local custom properties (e.g. --tw-leading, --tw-shadow) feed var() resolution.
  const variables = new Map(baseVariables)
  for (const declaration of declarations) {
    if (declaration.property.startsWith('--')) {
      variables.set(declaration.property, declaration.value)
    }
  }

  // Last declaration wins (a nested @supports enhancement overrides the base one).
  const effective = new Map()
  for (const declaration of declarations) {
    if (!declaration.property.startsWith('--')) {
      // `!p-4` compiles to `padding: 16px !important`; the flag is not part of the value.
      effective.set(
        declaration.property,
        declaration.value.replace(/!\s*important\s*$/i, '').trim(),
      )
    }
  }

  const record = {}
  for (const [property, raw] of effective) {
    const value = normalizeValue(resolveValue(raw, variables))
    for (const [longhand, longhandValue] of expandProperty(property, value)) {
      record[longhand] = coerceZeroLength(longhand, longhandValue)
    }
  }
  return record
}

function expandProperty(property, value) {
  const match = /^(padding|margin|inset)(?:-(inline|block))?(?:-(start|end))?$/.exec(property)
  if (!match) {
    return [[property, value]]
  }
  const [, base, axis, edge] = match
  const tokens = splitValueTokens(value)
  if (tokens.length === 0 || tokens.length > 4) {
    return [[property, value]]
  }
  if (edge) {
    const single = tokens[tokens.length - 1]
    const physical =
      axis === 'block' ? (edge === 'start' ? 'top' : 'bottom') : edge === 'start' ? 'left' : 'right'
    return [[base === 'inset' ? physical : `${base}-${physical}`, single]]
  }
  if (axis === 'inline') {
    const [first, second = first] = tokens
    return [
      [`${base}-left`, first],
      [`${base}-right`, second],
    ]
  }
  if (axis === 'block') {
    const [first, second = first] = tokens
    return [
      [`${base}-top`, first],
      [`${base}-bottom`, second],
    ]
  }
  const [top, right = top, bottom = top, left = right] = tokens
  return [
    [`${base}-top`, top],
    [`${base}-right`, right],
    [`${base}-bottom`, bottom],
    [`${base}-left`, left],
  ]
}

const LENGTH_PROPERTIES = new Set([
  'top',
  'right',
  'bottom',
  'left',
  'width',
  'height',
  'min-width',
  'min-height',
  'max-width',
  'max-height',
  'block-size',
  'inline-size',
  'min-block-size',
  'min-inline-size',
  'max-block-size',
  'max-inline-size',
  'gap',
  'row-gap',
  'column-gap',
  'border-radius',
  'border-width',
  'border-top-width',
  'border-right-width',
  'border-bottom-width',
  'border-left-width',
  'outline-width',
  'outline-offset',
  'letter-spacing',
  'word-spacing',
  'text-indent',
  'font-size',
  'column-width',
  'flex-basis',
  'perspective',
  'stroke-width',
  'stroke-dashoffset',
])

// `--button-normal-padding: 0 16px` expands to bare `0`; lengths compare as px.
function coerceZeroLength(property, value) {
  if (value !== '0') {
    return value
  }
  const isLength =
    LENGTH_PROPERTIES.has(property) ||
    property.startsWith('padding') ||
    property.startsWith('margin') ||
    property.startsWith('inset') ||
    property.startsWith('scroll-padding') ||
    property.startsWith('scroll-margin') ||
    /^border-(?:top|bottom)-(?:left|right)-radius$/.test(property)
  return isLength ? '0px' : value
}

// --- variable maps ---------------------------------------------------------

function buildVariableMaps(css, themeCssPath) {
  const tokens = getTokenMaps(themeCssPath)
  const themeLayer = extractThemeLayerVars(css)
  const twDefaults = extractTwDefaults(css)
  return {
    // theme.css values win over the compiled copies (the compiled :root holds light values).
    light: new Map([...twDefaults, ...themeLayer, ...tokens.light]),
    dark: new Map([...twDefaults, ...themeLayer, ...tokens.dark]),
  }
}

function extractThemeLayerVars(css) {
  const variables = new Map()
  for (const node of parseNodes(css)) {
    if (!isLayerNode(node, 'theme')) {
      continue
    }
    for (const rule of parseNodes(node.body)) {
      if (rule.type !== 'rule' || !/:root|:host/.test(rule.prelude)) {
        continue
      }
      for (const declaration of parseNodes(rule.body)) {
        if (declaration.type === 'decl' && declaration.property.startsWith('--')) {
          variables.set(declaration.property, declaration.value)
        }
      }
    }
  }
  return variables
}

// Tailwind's --tw-* initial values live in @property initial-value and in the
// @layer properties fallback block. `initial` means "guaranteed invalid" for
// unregistered custom properties, so it is skipped and var() falls back.
function extractTwDefaults(css) {
  const variables = new Map()
  const collect = (text) => {
    for (const node of parseNodes(text)) {
      if (node.type === 'decl') {
        if (node.property.startsWith('--') && !isInvalidCustomValue(node.value)) {
          variables.set(node.property, node.value)
        }
      } else if (node.body !== null && node.body !== undefined) {
        collect(node.body)
      }
    }
  }
  for (const node of parseNodes(css)) {
    if (node.type !== 'at') {
      continue
    }
    if (node.name === 'property') {
      const match = /^@property\s+(--[a-z0-9-]+)/i.exec(node.prelude)
      if (!match) {
        continue
      }
      for (const declaration of parseNodes(node.body ?? '')) {
        if (
          declaration.type === 'decl' &&
          declaration.property === 'initial-value' &&
          !isInvalidCustomValue(declaration.value)
        ) {
          variables.set(match[1], declaration.value)
        }
      }
    } else if (isLayerNode(node, 'properties')) {
      collect(node.body)
    }
  }
  return variables
}

// --- compiled CSS parsing --------------------------------------------------

function collectUtilityRules(css, candidates) {
  const result = new Map()
  const add = (candidate, declarations) => {
    let list = result.get(candidate)
    if (!list) {
      list = []
      result.set(candidate, list)
    }
    list.push(...declarations)
  }

  const visit = (text) => {
    for (const node of parseNodes(text)) {
      if (node.type === 'rule') {
        const matched = new Set()
        for (const selector of splitTopLevel(node.prelude, ',')) {
          for (const token of classTokens(selector)) {
            if (candidates.has(token)) {
              matched.add(token)
            }
          }
        }
        if (matched.size === 0) {
          continue
        }
        const declarations = collectOwnDeclarations(node.body)
        for (const candidate of matched) {
          add(candidate, declarations)
        }
      } else if (node.type === 'at' && node.body !== null && node.body !== undefined) {
        if (node.name === 'keyframes' || node.name === 'property') {
          continue
        }
        visit(node.body)
      }
    }
  }

  for (const node of parseNodes(css)) {
    if (isLayerNode(node, 'utilities')) {
      visit(node.body)
    }
  }
  return result
}

// Declarations that apply to the rule's own selector: direct declarations plus
// declarations in nested conditional at-rules (@supports / @media). Nested
// rules with their own selector (&::before, &:hover) are someone else's.
function collectOwnDeclarations(body) {
  const declarations = []
  const walk = (text) => {
    for (const node of parseNodes(text)) {
      if (node.type === 'decl') {
        declarations.push({ property: node.property, value: node.value })
      } else if (node.type === 'at' && node.body !== null && node.body !== undefined) {
        if (node.name === 'keyframes' || node.name === 'property') {
          continue
        }
        walk(node.body)
      }
    }
  }
  walk(body)
  return declarations
}

function isLayerNode(node, name) {
  return (
    node.type === 'at' &&
    node.name === 'layer' &&
    collapseWhitespace(node.prelude) === `@layer ${name}`
  )
}

// Walks a CSS block into declarations, rules and at-rules. Bodies are sliced
// with brace matching that respects quotes.
function parseNodes(text) {
  const nodes = []
  let index = 0
  while (index < text.length) {
    const ch = text[index]
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r' || ch === ';') {
      index += 1
      continue
    }
    const start = index
    let paren = 0
    let quote = null
    let stop = -1
    while (index < text.length) {
      const current = text[index]
      if (quote) {
        if (current === '\\') {
          index += 2
          continue
        }
        if (current === quote) {
          quote = null
        }
        index += 1
        continue
      }
      if (current === '\\') {
        // Escaped selector characters (`\'`, `\[`, ...) are not quote delimiters.
        index += 2
        continue
      }
      if (current === '"' || current === "'") {
        quote = current
        index += 1
        continue
      }
      if (current === '(') {
        paren += 1
      } else if (current === ')') {
        paren = paren > 0 ? paren - 1 : 0
      } else if (paren === 0 && (current === '{' || current === ';' || current === '}')) {
        stop = index
        break
      }
      index += 1
    }
    const prelude = text.slice(start, stop === -1 ? text.length : stop).trim()
    if (stop === -1) {
      pushLeaf(nodes, prelude)
      break
    }
    if (text[stop] === ';' || text[stop] === '}') {
      index = stop + 1
      pushLeaf(nodes, prelude)
      continue
    }
    const end = findBlockEnd(text, stop)
    const body = text.slice(stop + 1, end)
    index = end + 1
    if (!prelude) {
      continue
    }
    if (prelude.startsWith('@')) {
      nodes.push({ type: 'at', name: atRuleName(prelude), prelude, body })
    } else {
      nodes.push({ type: 'rule', prelude, body })
    }
  }
  return nodes
}

function pushLeaf(nodes, prelude) {
  if (!prelude || prelude.startsWith('@')) {
    return
  }
  const colon = prelude.indexOf(':')
  if (colon === -1) {
    return
  }
  const property = prelude.slice(0, colon).trim()
  let value = prelude.slice(colon + 1).trim()
  if (!/["']/.test(value)) {
    value = value.replace(/\s+/g, ' ')
  }
  if (property) {
    nodes.push({ type: 'decl', property, value })
  }
}

function atRuleName(prelude) {
  const match = /^@([a-zA-Z-]+)/.exec(prelude)
  return match ? match[1].toLowerCase() : ''
}

function findBlockEnd(text, openIndex) {
  let depth = 0
  let quote = null
  for (let index = openIndex; index < text.length; index += 1) {
    const ch = text[index]
    if (quote) {
      if (ch === '\\') {
        index += 1
      } else if (ch === quote) {
        quote = null
      }
      continue
    }
    if (ch === '\\') {
      index += 1
      continue
    }
    if (ch === '"' || ch === "'") {
      quote = ch
    } else if (ch === '{') {
      depth += 1
    } else if (ch === '}') {
      depth -= 1
      if (depth === 0) {
        return index
      }
    }
  }
  return text.length
}

// Class tokens in a selector, CSS-unescaped: `.hover\:bg-primary\/12:hover`
// yields `hover:bg-primary/12`.
function classTokens(selector) {
  const tokens = []
  let index = 0
  while (index < selector.length) {
    const ch = selector[index]
    if (ch === '\\') {
      index += 2
      continue
    }
    if (ch === '"' || ch === "'") {
      index = skipQuoted(selector, index)
      continue
    }
    if (ch === '[') {
      index = skipAttribute(selector, index)
      continue
    }
    if (ch === '.') {
      const [name, next] = readIdentifier(selector, index + 1)
      if (name) {
        tokens.push(name)
      }
      index = next
      continue
    }
    index += 1
  }
  return tokens
}

function readIdentifier(text, start) {
  let name = ''
  let index = start
  while (index < text.length) {
    const ch = text[index]
    if (ch === '\\') {
      const [decoded, next] = decodeEscape(text, index)
      name += decoded
      index = next
      continue
    }
    if (/[a-zA-Z0-9_-]/.test(ch) || ch.charCodeAt(0) >= 0x80) {
      name += ch
      index += 1
      continue
    }
    break
  }
  return [name, index]
}

function decodeEscape(text, index) {
  let cursor = index + 1
  const hex = /^[0-9a-fA-F]{1,6}/.exec(text.slice(cursor))
  if (hex) {
    cursor += hex[0].length
    if (/\s/.test(text[cursor] ?? '')) {
      cursor += 1
    }
    const code = parseInt(hex[0], 16)
    return [code === 0 || code > 0x10ffff ? '\uFFFD' : String.fromCodePoint(code), cursor]
  }
  if (cursor >= text.length) {
    return ['', cursor]
  }
  return [text[cursor], cursor + 1]
}

function skipAttribute(text, start) {
  let index = start + 1
  while (index < text.length) {
    const ch = text[index]
    if (ch === '\\') {
      index += 2
      continue
    }
    if (ch === '"' || ch === "'") {
      index = skipQuoted(text, index)
      continue
    }
    if (ch === ']') {
      return index + 1
    }
    index += 1
  }
  return index
}

function skipQuoted(text, start) {
  const quote = text[start]
  let index = start + 1
  while (index < text.length) {
    if (text[index] === '\\') {
      index += 2
      continue
    }
    if (text[index] === quote) {
      return index + 1
    }
    index += 1
  }
  return index
}

function findMatchingParen(text, openIndex) {
  let depth = 0
  let quote = null
  for (let index = openIndex; index < text.length; index += 1) {
    const ch = text[index]
    if (quote) {
      if (ch === '\\') {
        index += 1
      } else if (ch === quote) {
        quote = null
      }
      continue
    }
    if (ch === '\\') {
      index += 1
      continue
    }
    if (ch === '"' || ch === "'") {
      quote = ch
    } else if (ch === '(') {
      depth += 1
    } else if (ch === ')') {
      depth -= 1
      if (depth === 0) {
        return index
      }
    }
  }
  return -1
}

function splitTopLevel(text, separator) {
  const parts = []
  let current = ''
  let depth = 0
  let quote = null
  for (let index = 0; index < text.length; index += 1) {
    const ch = text[index]
    if (quote) {
      current += ch
      if (ch === '\\') {
        current += text[index + 1] ?? ''
        index += 1
      } else if (ch === quote) {
        quote = null
      }
      continue
    }
    if (ch === '\\') {
      current += ch + (text[index + 1] ?? '')
      index += 1
      continue
    }
    if (ch === '"' || ch === "'") {
      quote = ch
      current += ch
      continue
    }
    if (ch === '(' || ch === '[' || ch === '{') {
      depth += 1
    } else if (ch === ')' || ch === ']' || ch === '}') {
      depth = Math.max(0, depth - 1)
    }
    if (depth === 0 && ch === separator) {
      parts.push(current)
      current = ''
      continue
    }
    current += ch
  }
  parts.push(current)
  return parts
}

function splitValueTokens(value) {
  const tokens = []
  let current = ''
  let depth = 0
  let quote = null
  for (let index = 0; index < value.length; index += 1) {
    const ch = value[index]
    if (quote) {
      current += ch
      if (ch === '\\') {
        current += value[index + 1] ?? ''
        index += 1
      } else if (ch === quote) {
        quote = null
      }
      continue
    }
    if (ch === '\\') {
      current += ch + (value[index + 1] ?? '')
      index += 1
      continue
    }
    if (ch === '"' || ch === "'") {
      quote = ch
      current += ch
      continue
    }
    if (ch === '(') {
      depth += 1
    } else if (ch === ')') {
      depth = Math.max(0, depth - 1)
    }
    if (depth === 0 && /\s/.test(ch)) {
      if (current) {
        tokens.push(current)
        current = ''
      }
      continue
    }
    current += ch
  }
  if (current) {
    tokens.push(current)
  }
  return tokens
}
