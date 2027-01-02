import {
  createElement,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
} from 'react'
import type { ReactNode } from 'react'
import type { VarletLocale } from '../locale/types'
import { zhCN } from '../locale/zh-CN'
import { cn } from '../utils/cn'
import {
  getImperativeHostsSnapshot,
  getServerImperativeHostsSnapshot,
  mountProviderHostOutlet,
  subscribeImperativeHosts,
} from './host-registry'
import {
  DEFAULT_DEFAULTS,
  PortalContainerContext,
  VarletContext,
  VarletHostsMountedContext,
} from './varlet-context'
import type {
  ResolvedVarletTheme,
  VarletComponentDefaults,
  VarletContextValue,
  VarletTheme,
} from './varlet-context'

export {
  PortalContainerContext,
  useLocale,
  usePortalContainer,
  useTheme,
  useVarletContext,
} from './varlet-context'
export type {
  ButtonColor,
  ButtonSize,
  ButtonVariant,
  ResolvedVarletTheme,
  VarletComponentDefaults,
  VarletContextValue,
  VarletTheme,
} from './varlet-context'

export interface VarletProviderProps {
  /**
   * Theme mode applied to descendant components.
   * `'system'` follows `prefers-color-scheme: dark`.
   * @default 'light'
   */
  theme?: VarletTheme
  /**
   * Locale message dictionary.
   * @default zhCN
   */
  locale?: VarletLocale
  /**
   * Global toggle for the MD3 ripple effect.
   * @default true
   */
  ripple?: boolean
  /**
   * Component-level default prop overrides.
   * @default {}
   */
  defaults?: VarletComponentDefaults
  /**
   * Optional class name appended to the wrapper element (`display: contents`).
   */
  className?: string
  /**
   * Application content rendered inside the provider.
   */
  children: ReactNode
}

const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)'

function subscribeToSystemTheme(onChange: () => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {}
  }

  const mediaQuery = window.matchMedia(DARK_MEDIA_QUERY)
  mediaQuery.addEventListener('change', onChange)
  return () => {
    mediaQuery.removeEventListener('change', onChange)
  }
}

function getSystemThemeSnapshot(): ResolvedVarletTheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light'
  }

  return window.matchMedia(DARK_MEDIA_QUERY).matches ? 'dark' : 'light'
}

function getServerSystemThemeSnapshot(): ResolvedVarletTheme {
  return 'light'
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

function VarletImperativeHostOutlet(): ReactNode {
  const hosts = useSyncExternalStore(
    subscribeImperativeHosts,
    getImperativeHostsSnapshot,
    getServerImperativeHostsSnapshot,
  )

  useIsomorphicLayoutEffect(() => mountProviderHostOutlet(), [])

  return hosts.map(({ key, Component }) => createElement(Component, { key }))
}

function VarletPortalScope({
  theme,
  className,
  children,
}: {
  theme: ResolvedVarletTheme
  className?: string
  children: ReactNode
}): ReactNode {
  const [portalContainer, setPortalContainer] = useState<HTMLDivElement | null>(null)

  return (
    <div
      data-theme={theme}
      className={cn(theme === 'dark' ? 'dark' : undefined, className)}
      style={{ display: 'contents' }}
    >
      <PortalContainerContext value={portalContainer}>{children}</PortalContainerContext>
      <div ref={setPortalContainer} data-varlet-portal-root="" style={{ display: 'contents' }} />
    </div>
  )
}

/**
 * Root configuration provider for `varlet-react`.
 * Supplies theme, locale, global ripple setting, component defaults, and renders
 * imperative hosts registered on demand inside the root provider.
 */
export function VarletProvider({
  theme = 'light',
  locale = zhCN,
  ripple = true,
  defaults = DEFAULT_DEFAULTS,
  className,
  children,
}: VarletProviderProps): ReactNode {
  const hasAncestorHosts = useContext(VarletHostsMountedContext)
  const systemTheme = useSyncExternalStore(
    subscribeToSystemTheme,
    getSystemThemeSnapshot,
    getServerSystemThemeSnapshot,
  )
  const resolvedTheme: ResolvedVarletTheme = theme === 'system' ? systemTheme : theme

  const contextValue: VarletContextValue = {
    theme: resolvedTheme,
    locale,
    ripple,
    defaults,
  }

  return (
    <VarletContext value={contextValue}>
      <VarletHostsMountedContext value={true}>
        <VarletPortalScope theme={resolvedTheme} className={className}>
          {children}
          {!hasAncestorHosts && <VarletImperativeHostOutlet />}
        </VarletPortalScope>
      </VarletHostsMountedContext>
    </VarletContext>
  )
}
