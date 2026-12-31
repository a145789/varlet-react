const ELEVATION_CLASSES = [
  'var-elevation-0',
  'var-elevation-1',
  'var-elevation-2',
  'var-elevation-3',
  'var-elevation-4',
  'var-elevation-5',
  'var-elevation-6',
  'var-elevation-7',
  'var-elevation-8',
  'var-elevation-9',
  'var-elevation-10',
  'var-elevation-11',
  'var-elevation-12',
  'var-elevation-13',
  'var-elevation-14',
  'var-elevation-15',
  'var-elevation-16',
  'var-elevation-17',
  'var-elevation-18',
  'var-elevation-19',
  'var-elevation-20',
  'var-elevation-21',
  'var-elevation-22',
  'var-elevation-23',
  'var-elevation-24',
] as const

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
  return ELEVATION_CLASSES[level]
}
