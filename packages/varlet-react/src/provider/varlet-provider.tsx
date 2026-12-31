import { createContext, useContext, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { ActionSheetHost } from '../components/action-sheet/action-sheet-store'
import { DialogHost } from '../components/dialog/dialog-store'
import { ImagePreviewHost } from '../components/image-preview/image-preview-store'
import { LoadingBarHost } from '../components/loading-bar/loading-bar-store'
import { PickerHost } from '../components/picker/picker-store'
import { SnackbarHost } from '../components/snackbar/snackbar-store'
import { zhCN } from '../locale/zh-CN'
import type { VarletLocale } from '../locale/types'
import { cn } from '../utils/cn'

export type VarletTheme = 'light' | 'dark' | 'system'
export type ResolvedVarletTheme = 'light' | 'dark'
export type ButtonVariant = 'filled' | 'tonal' | 'outlined' | 'text' | 'elevated'
export type ButtonColor = 'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger'
export type ButtonSize = 'mini' | 'small' | 'normal' | 'large'

export interface VarletComponentDefaults {
  /** Default props for `<Button />`. */
  button?: {
    /** Default button visual variant. */
    variant?: ButtonVariant
    /** Default button semantic color. */
    color?: ButtonColor
    /** Default button size. */
    size?: ButtonSize
    /** Default ripple state for buttons. */
    ripple?: boolean
  }
}

export interface VarletContextValue {
  /** Resolved active theme (`'light'` or `'dark'`). */
  theme: ResolvedVarletTheme
  /** Active locale dictionary. */
  locale: VarletLocale
  /** Global ripple toggle. */
  ripple: boolean
  /** Component default prop overrides. */
  defaults: VarletComponentDefaults
}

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

const DEFAULT_DEFAULTS: VarletComponentDefaults = {}

const DEFAULT_CONTEXT_VALUE: VarletContextValue = {
  theme: 'light',
  locale: zhCN,
  ripple: true,
  defaults: DEFAULT_DEFAULTS,
}

const VarletContext = createContext<VarletContextValue>(DEFAULT_CONTEXT_VALUE)
const VarletHostsMountedContext = createContext<boolean>(false)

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

/**
 * Root configuration provider for `varlet-react`.
 * Supplies theme, locale, global ripple setting, component defaults, and mounts `<DialogHost />`.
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
        <div
          data-theme={resolvedTheme}
          className={cn(resolvedTheme === 'dark' ? 'dark' : undefined, className)}
          style={{ display: 'contents' }}
        >
          {children}
          {!hasAncestorHosts && (
            <>
              <DialogHost />
              <SnackbarHost />
              <ActionSheetHost />
              <ImagePreviewHost />
              <LoadingBarHost />
              <PickerHost />
            </>
          )}
        </div>
      </VarletHostsMountedContext>
    </VarletContext>
  )
}

/**
 * Returns the nearest `VarletContextValue`, falling back to defaults when used outside `<VarletProvider>`.
 */
export function useVarletContext(): VarletContextValue {
  return useContext(VarletContext)
}

/**
 * Returns the active `VarletLocale` dictionary from `<VarletProvider>`.
 */
export function useLocale(): VarletLocale {
  return useContext(VarletContext).locale
}

/**
 * Returns the resolved active theme (`'light'` or `'dark'`) from `<VarletProvider>`.
 */
export function useTheme(): ResolvedVarletTheme {
  return useContext(VarletContext).theme
}
