import { createElement, useEffect, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import type { Root } from 'react-dom/client'
import { registerImperativeHost } from '../../provider/host-registry'
import { LoadingBar } from './loading-bar'
import type { LoadingBarStatus } from './loading-bar.styles'

export interface LoadingBarConfig {
  /**
   * Custom CSS color used during normal loading and completion.
   */
  color?: string
  /**
   * Custom CSS color used when `loadingBar.error()` is called.
   */
  errorColor?: string
  /**
   * Bar thickness in pixels or CSS length string.
   * @default 3
   */
  height?: number | string
  /**
   * Top offset from the viewport edge in pixels or CSS length string.
   * @default 0
   */
  top?: number | string
  /**
   * Delay in milliseconds before `loadingBar.finish()` completes the progress bar.
   * @default 0
   */
  finishDelay?: number
  /**
   * Opacity applied to the bar root. Defaults to `1` while visible and `0` while hidden.
   */
  opacity?: number
  /**
   * Transition duration in milliseconds applied to the bar root.
   */
  transitionDuration?: number
}

interface LoadingBarStoreState {
  progress: number
  status: LoadingBarStatus
  visible: boolean
  config: LoadingBarConfig
}

type Listener = () => void

const EMPTY_CONFIG: LoadingBarConfig = {}

const INITIAL_STATE: LoadingBarStoreState = {
  progress: 0,
  status: 'idle',
  visible: false,
  config: EMPTY_CONFIG,
}

let state: LoadingBarStoreState = INITIAL_STATE
let progressTimer: number | null = null
let finishDelayTimer: number | null = null
let hideTimer: number | null = null
let resetTimer: number | null = null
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

function getSnapshot(): LoadingBarStoreState {
  return state
}

function getServerSnapshot(): LoadingBarStoreState {
  return INITIAL_STATE
}

function clearTimers(): void {
  if (typeof window === 'undefined') {
    return
  }
  if (progressTimer !== null) {
    window.clearInterval(progressTimer)
    progressTimer = null
  }
  if (finishDelayTimer !== null) {
    window.clearTimeout(finishDelayTimer)
    finishDelayTimer = null
  }
  if (hideTimer !== null) {
    window.clearTimeout(hideTimer)
    hideTimer = null
  }
  if (resetTimer !== null) {
    window.clearTimeout(resetTimer)
    resetTimer = null
  }
}

function scheduleFallbackCleanup(): void {
  if (cleanupTimer !== null || !fallbackRoot || typeof window === 'undefined') {
    return
  }

  cleanupTimer = window.setTimeout(() => {
    cleanupTimer = null
    if (!state.visible && state.status === 'idle' && fallbackRoot && fallbackContainer) {
      fallbackRoot.unmount()
      fallbackContainer.remove()
      fallbackRoot = null
      fallbackContainer = null
    }
  }, 300)
}

function ensureFallbackHost(): void {
  if (mountedHosts > 0 || fallbackRoot || typeof document === 'undefined') {
    return
  }

  if (registerImperativeHost('loading-bar', LoadingBarHost)) {
    return
  }

  if (cleanupTimer !== null) {
    window.clearTimeout(cleanupTimer)
    cleanupTimer = null
  }

  fallbackContainer = document.createElement('div')
  fallbackContainer.setAttribute('data-varlet-loading-bar-host', '')
  document.body.appendChild(fallbackContainer)
  fallbackRoot = createRoot(fallbackContainer)
  fallbackRoot.render(createElement(LoadingBarHost, { isFallback: true }))
}

function start(): void {
  clearTimers()
  if (cleanupTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(cleanupTimer)
    cleanupTimer = null
  }
  ensureFallbackHost()

  state = {
    ...state,
    progress: 12,
    status: 'loading',
    visible: true,
  }
  emit()

  if (typeof window === 'undefined') {
    return
  }

  progressTimer = window.setInterval(() => {
    if (state.status !== 'loading') {
      return
    }
    const next = Math.min(95, state.progress + Math.max(1, (95 - state.progress) * 0.12))
    state = { ...state, progress: next }
    emit()
  }, 200)
}

function complete(status: 'success' | 'error'): void {
  clearTimers()
  ensureFallbackHost()

  state = {
    ...state,
    progress: 100,
    status,
    visible: true,
  }
  emit()

  if (typeof window === 'undefined') {
    return
  }

  hideTimer = window.setTimeout(() => {
    hideTimer = null
    state = {
      ...state,
      visible: false,
    }
    emit()

    resetTimer = window.setTimeout(() => {
      resetTimer = null
      state = {
        ...state,
        progress: 0,
        status: 'idle',
        visible: false,
      }
      emit()
      if (fallbackRoot) {
        scheduleFallbackCleanup()
      }
    }, 250)
  }, 250)
}

function clear(): void {
  clearTimers()
  if (cleanupTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(cleanupTimer)
    cleanupTimer = null
  }
  state = {
    ...state,
    progress: 0,
    status: 'idle',
    visible: false,
  }
  emit()
  if (fallbackRoot && fallbackContainer) {
    fallbackRoot.unmount()
    fallbackContainer.remove()
    fallbackRoot = null
    fallbackContainer = null
  }
}

function finish(): void {
  const delay = state.config.finishDelay ?? 0
  if (finishDelayTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(finishDelayTimer)
    finishDelayTimer = null
  }
  if (delay > 0 && typeof window !== 'undefined') {
    finishDelayTimer = window.setTimeout(() => {
      finishDelayTimer = null
      complete('success')
    }, delay)
    return
  }
  complete('success')
}

function error(): void {
  complete('error')
}

function setConfig(config: Partial<LoadingBarConfig>): void {
  state = {
    ...state,
    config: {
      ...state.config,
      ...config,
    },
  }
  emit()
}

function resetConfig(): void {
  state = {
    ...state,
    config: EMPTY_CONFIG,
  }
  emit()
}

export interface LoadingBarImperativeApi {
  /**
   * Starts the top progress bar and increments asymptotically toward 95%.
   */
  start: () => void
  /**
   * Completes the progress bar at 100% and fades it out.
   */
  finish: () => void
  /**
   * Marks the progress bar as failed using `errorColor`, advances to 100%, and fades it out.
   */
  error: () => void
  /**
   * Updates default visual configuration for imperative loading bar calls.
   */
  setConfig: (config: Partial<LoadingBarConfig>) => void
  /**
   * Immediately hides the progress bar and resets its progress back to `0`.
   */
  clear: () => void
  /**
   * Resets visual configuration back to library defaults.
   */
  resetConfig: () => void
  /**
   * Alias of `setConfig`.
   */
  setDefaultOptions: (options: Partial<LoadingBarConfig>) => void
  /**
   * Alias of `resetConfig`.
   */
  resetDefaultOptions: () => void
}

export const loadingBar: LoadingBarImperativeApi = {
  start,
  finish,
  error,
  clear,
  setConfig,
  resetConfig,
  setDefaultOptions: setConfig,
  resetDefaultOptions: resetConfig,
}

export interface LoadingBarHostProps {
  /**
   * Internal flag indicating this host was auto-mounted outside a `VarletProvider`.
   * @default false
   */
  isFallback?: boolean
}

export function LoadingBarHost({ isFallback = false }: LoadingBarHostProps): ReactNode {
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

  if (!snapshot.visible && snapshot.status === 'idle') {
    return null
  }

  return createElement(LoadingBar, {
    progress: snapshot.progress,
    status: snapshot.status,
    visible: snapshot.visible,
    color: snapshot.config.color,
    errorColor: snapshot.config.errorColor,
    height: snapshot.config.height,
    top: snapshot.config.top,
    opacity: snapshot.config.opacity,
    transitionDuration: snapshot.config.transitionDuration,
  })
}
