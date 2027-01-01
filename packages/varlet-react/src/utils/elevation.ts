const ELEVATION_CLASSES = [
  'shadow-elevation-0',
  'shadow-elevation-1',
  'shadow-elevation-2',
  'shadow-elevation-3',
  'shadow-elevation-4',
  'shadow-elevation-5',
  'shadow-elevation-6',
  'shadow-elevation-7',
  'shadow-elevation-8',
  'shadow-elevation-9',
  'shadow-elevation-10',
  'shadow-elevation-11',
  'shadow-elevation-12',
  'shadow-elevation-13',
  'shadow-elevation-14',
  'shadow-elevation-15',
  'shadow-elevation-16',
  'shadow-elevation-17',
  'shadow-elevation-18',
  'shadow-elevation-19',
  'shadow-elevation-20',
  'shadow-elevation-21',
  'shadow-elevation-22',
  'shadow-elevation-23',
  'shadow-elevation-24',
] as const

/**
 * Formats an elevation prop into its corresponding `shadow-elevation-<level>` CSS class name.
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
