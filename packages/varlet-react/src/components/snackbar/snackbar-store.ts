import { createElement, useEffect, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import type { Root } from 'react-dom/client'
import { registerImperativeHost } from '../../provider/host-registry'
import { Snackbar } from './snackbar'
import type { SnackbarPosition, SnackbarProps, SnackbarType } from './snackbar'

export type { SnackbarPosition, SnackbarType }

export interface SnackbarOptions extends Omit<
  SnackbarProps,
  'open' | 'defaultOpen' | 'onOpenChange' | 'ref' | 'children'
> {
  /**
   * Callback invoked once when the snackbar closes.
   */
  onClose?: () => void
}

export interface SnackbarHandle {
  /**
   * Closes this snackbar instance if it is still active.
   */
  close: () => void
}

interface SnackbarStoreState {
  open: boolean
  options: SnackbarOptions
  id: number
}

type Listener = () => void

const EMPTY_STATE: SnackbarStoreState = {
  open: false,
  options: {},
  id: 0,
}

let state: SnackbarStoreState = EMPTY_STATE
let defaultOptions: SnackbarOptions = {}
let activeOnClose: (() => void) | null = null
let nextId = 1
let mountedHosts = 0
let fallbackContainer: HTMLDivElement | null = null
let fallbackRoot: Root | null = null
let cleanupTimer: number | null = null

const listeners = new Set<Listener>()

function emit(): void {
  for (const listener of listeners) {
    listener()
  }
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): SnackbarStoreState {
  return state
}

function getServerSnapshot(): SnackbarStoreState {
  return EMPTY_STATE
}

function scheduleFallbackCleanup(): void {
  if (cleanupTimer !== null || !fallbackRoot || typeof window === 'undefined') {
    return
  }

  cleanupTimer = window.setTimeout(() => {
    cleanupTimer = null
    if (!state.open && fallbackRoot && fallbackContainer) {
      fallbackRoot.unmount()
      fallbackContainer.remove()
      fallbackRoot = null
      fallbackContainer = null
    }
  }, 360)
}

function ensureFallbackHost(): void {
  if (mountedHosts > 0 || fallbackRoot || typeof document === 'undefined') {
    return
  }

  if (registerImperativeHost('snackbar', SnackbarHost)) {
    return
  }

  if (cleanupTimer !== null) {
    window.clearTimeout(cleanupTimer)
    cleanupTimer = null
  }

  fallbackContainer = document.createElement('div')
  fallbackContainer.setAttribute('data-varlet-snackbar-host', '')
  document.body.appendChild(fallbackContainer)
  fallbackRoot = createRoot(fallbackContainer)
  fallbackRoot.render(createElement(SnackbarHost, { isFallback: true }))
}

function invokeActiveOnClose(): void {
  const callback = activeOnClose
  activeOnClose = null
  callback?.()
}

function closeCurrent(): void {
  if (!state.open && !activeOnClose) {
    return
  }

  state = { ...state, open: false }
  emit()
  invokeActiveOnClose()

  if (fallbackRoot) {
    scheduleFallbackCleanup()
  }
}

function closeById(id: number): void {
  if (state.id !== id) {
    return
  }

  closeCurrent()
}

function normalizeOptions(options: SnackbarOptions | string, type?: SnackbarType): SnackbarOptions {
  const normalized: SnackbarOptions =
    typeof options === 'string'
      ? { ...defaultOptions, content: options }
      : { ...defaultOptions, ...options }
  if (type !== undefined) {
    return { ...normalized, type }
  }
  return normalized
}

function setDefaultOptions(options: Partial<SnackbarOptions>): void {
  defaultOptions = { ...defaultOptions, ...options }
}

function resetDefaultOptions(): void {
  defaultOptions = {}
}

function showSnackbar(options: SnackbarOptions | string, type?: SnackbarType): SnackbarHandle {
  if (state.open || activeOnClose) {
    invokeActiveOnClose()
  }

  const normalized = normalizeOptions(options, type)
  const id = nextId++
  activeOnClose = normalized.onClose ?? null

  if (cleanupTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(cleanupTimer)
    cleanupTimer = null
  }

  ensureFallbackHost()

  state = {
    open: true,
    options: normalized,
    id,
  }
  emit()

  return {
    close: () => {
      closeById(id)
    },
  }
}

export interface SnackbarImperativeApi {
  /**
   * Opens an imperative snackbar. Pass a string as shorthand for `{ content }`.
   */
  open: (options: SnackbarOptions | string) => SnackbarHandle
  /**
   * Opens an informational snackbar.
   */
  info: (options: SnackbarOptions | string) => SnackbarHandle
  /**
   * Opens a success snackbar.
   */
  success: (options: SnackbarOptions | string) => SnackbarHandle
  /**
   * Opens a warning snackbar.
   */
  warning: (options: SnackbarOptions | string) => SnackbarHandle
  /**
   * Opens a danger snackbar.
   */
  danger: (options: SnackbarOptions | string) => SnackbarHandle
  /**
   * Opens a persistent loading snackbar (defaults `duration` to `0`).
   */
  loading: (options: SnackbarOptions | string) => SnackbarHandle
  /**
   * Closes the currently active imperative snackbar.
   */
  clear: () => void
  /**
   * Merges default options applied to subsequent imperative snackbar calls.
   */
  setDefaultOptions: (options: Partial<SnackbarOptions>) => void
  /**
   * Resets default options back to library defaults.
   */
  resetDefaultOptions: () => void
}

export const snackbar: SnackbarImperativeApi = {
  open: (options) => showSnackbar(options),
  info: (options) => showSnackbar(options, 'info'),
  success: (options) => showSnackbar(options, 'success'),
  warning: (options) => showSnackbar(options, 'warning'),
  danger: (options) => showSnackbar(options, 'danger'),
  loading: (options) => showSnackbar(options, 'loading'),
  clear: closeCurrent,
  setDefaultOptions,
  resetDefaultOptions,
}

export interface SnackbarHostProps {
  /**
   * Internal flag indicating this host was auto-mounted outside a `VarletProvider`.
   * @default false
   */
  isFallback?: boolean
}

export function SnackbarHost({ isFallback = false }: SnackbarHostProps): ReactNode {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  useEffect(() => {
    if (isFallback) {
      return
    }
    mountedHosts += 1
    return () => {
      mountedHosts -= 1
    }
  }, [isFallback])

  if (snapshot.id === 0) {
    return null
  }

  const { onClose: _onClose, ...restOptions } = snapshot.options

  return createElement(Snackbar, {
    key: snapshot.id,
    ...restOptions,
    open: snapshot.open,
    onOpenChange: (nextOpen: boolean) => {
      if (!nextOpen) {
        closeById(snapshot.id)
      }
    },
  })
}
