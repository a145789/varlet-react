import { createContext, useContext } from 'react'
import type { Context } from 'react'
import type { VarletLocale } from '../locale/types'
import { zhCN } from '../locale/zh-CN'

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

export const DEFAULT_DEFAULTS: VarletComponentDefaults = {}

export const DEFAULT_CONTEXT_VALUE: VarletContextValue = {
  theme: 'light',
  locale: zhCN,
  ripple: true,
  defaults: DEFAULT_DEFAULTS,
}

export const VarletContext: Context<VarletContextValue> =
  createContext<VarletContextValue>(DEFAULT_CONTEXT_VALUE)

export const VarletHostsMountedContext: Context<boolean> = createContext<boolean>(false)

export const PortalContainerContext: Context<HTMLElement | null> =
  createContext<HTMLElement | null>(null)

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

/**
 * Returns the nearest portal container element provided by `<VarletProvider>` or `<StyleProvider>`,
 * or `null` when rendered outside any provider (so portals fall back to `document.body`).
 */
export function usePortalContainer(): HTMLElement | null {
  return useContext(PortalContainerContext)
}
