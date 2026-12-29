/**
 * Converts a numeric or string size value into a valid CSS size unit string.
 * Numeric values (and numeric strings) are suffixed with `px`.
 */
export function toSizeUnit(value: string | number | undefined): string | undefined {
  if (value === undefined) {
    return undefined
  }

  if (typeof value === 'number') {
    return Number.isNaN(value) ? undefined : `${value}px`
  }

  const trimmed = value.trim()
  if (trimmed === '') {
    return undefined
  }

  if (/^-?(?:\d+\.?\d*|\.\d+)$/.test(trimmed)) {
    return `${trimmed}px`
  }

  return value
}

/**
 * Formats an elevation prop into its corresponding `var-elevation-<level>` CSS class name.
 * Returns `undefined` when elevation is disabled or omitted.
 */
export function formatElevation(
  elevation: boolean | number | string | undefined,
  defaultLevel = 2,
): string | undefined {
  if (elevation === undefined || elevation === false) {
    return undefined
  }

  const raw = elevation === true ? defaultLevel : Number(elevation)
  if (!Number.isFinite(raw)) {
    return undefined
  }

  const level = Math.min(24, Math.max(0, Math.round(raw)))
  return `var-elevation-${level}`
}
