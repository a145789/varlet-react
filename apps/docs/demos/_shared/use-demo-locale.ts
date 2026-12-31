import { useLocale } from '@clencat/varlet-react'

/**
 * Picks localized demo copy matching the active `<VarletProvider locale={...}>`.
 * Displays Chinese labels on `zh-CN` docs and English labels on all other locales.
 */
export function useDemoLocale<T extends Record<string, string | ((...args: never[]) => string)>>(
  zh: T,
  en: T,
): T {
  const locale = useLocale()
  return locale.lang === 'zh-CN' ? zh : en
}
