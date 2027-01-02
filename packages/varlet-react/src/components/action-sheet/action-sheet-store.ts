import { createElement, useEffect, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import type { Root } from 'react-dom/client'
import { registerImperativeHost } from '../../provider/host-registry'
import { ActionSheet } from './action-sheet'
import type { ActionSheetAction, ActionSheetProps } from './action-sheet'

export type ActionSheetResult = ActionSheetAction | 'close'

export interface ActionSheetOptions extends Omit<
  ActionSheetProps,
  'open' | 'defaultOpen' | 'onOpenChange'
> {}

interface ActionSheetStoreState {
  open: boolean
  options: ActionSheetOptions
  id: number
}

type Listener = () => void

const EMPTY_STATE: ActionSheetStoreState = {
  open: false,
  options: {},
  id: 0,
}

let state: ActionSheetStoreState = EMPTY_STATE
let defaultOptions: ActionSheetOptions = {}
let currentResolve: ((result: ActionSheetResult) => void) | null = null
let pendingResult: ActionSheetResult | null = null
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

function getSnapshot(): ActionSheetStoreState {
  return state
}

function getServerSnapshot(): ActionSheetStoreState {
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
  }, 250)
}

function ensureFallbackHost(): void {
  if (mountedHosts > 0 || fallbackRoot || typeof document === 'undefined') {
    return
  }

  if (registerImperativeHost('action-sheet', ActionSheetHost)) {
    return
  }

  if (cleanupTimer !== null) {
    window.clearTimeout(cleanupTimer)
    cleanupTimer = null
  }

  fallbackContainer = document.createElement('div')
  fallbackContainer.setAttribute('data-varlet-action-sheet-host', '')
  document.body.appendChild(fallbackContainer)
  fallbackRoot = createRoot(fallbackContainer)
  fallbackRoot.render(createElement(ActionSheetHost, { isFallback: true }))
}

function resolveCurrent(result: ActionSheetResult): void {
  const resolve = currentResolve
  currentResolve = null
  if (resolve) {
    resolve(result)
  }
}

function closeInternal(result: ActionSheetResult): void {
  if (!state.open && !currentResolve) {
    return
  }
  state = { ...state, open: false }
  emit()
  resolveCurrent(result)
  if (fallbackRoot) {
    scheduleFallbackCleanup()
  }
}

function openActionSheet(options: ActionSheetOptions): Promise<ActionSheetResult> {
  if (currentResolve) {
    resolveCurrent('close')
  }

  pendingResult = null

  if (cleanupTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(cleanupTimer)
    cleanupTimer = null
  }

  ensureFallbackHost()

  return new Promise<ActionSheetResult>((resolve) => {
    currentResolve = resolve
    state = {
      open: true,
      options: { ...defaultOptions, ...options },
      id: nextId++,
    }
    emit()
  })
}

function closeActionSheet(): void {
  closeInternal('close')
}

function setDefaultOptions(options: Partial<ActionSheetOptions>): void {
  defaultOptions = { ...defaultOptions, ...options }
}

function resetDefaultOptions(): void {
  defaultOptions = {}
}

export interface ActionSheetImperativeApi {
  /**
   * Opens an imperative action sheet and resolves with the selected action or `'close'`.
   */
  open: (options: ActionSheetOptions) => Promise<ActionSheetResult>
  /**
   * Closes the currently active imperative action sheet.
   */
  close: () => void
  /**
   * Merges default options applied to subsequent `actionSheet.open()` calls.
   */
  setDefaultOptions: (options: Partial<ActionSheetOptions>) => void
  /**
   * Resets default options back to library defaults.
   */
  resetDefaultOptions: () => void
}

export const actionSheet: ActionSheetImperativeApi = {
  open: openActionSheet,
  close: closeActionSheet,
  setDefaultOptions,
  resetDefaultOptions,
}

export interface ActionSheetHostProps {
  /**
   * Internal flag indicating this host was auto-mounted outside a `VarletProvider`.
   * @default false
   */
  isFallback?: boolean
}

export function ActionSheetHost({ isFallback = false }: ActionSheetHostProps): ReactNode {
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

  const { onSelect, ...restOptions } = snapshot.options
  const shouldCloseOnAction = restOptions.closeOnClickAction !== false

  return createElement(ActionSheet, {
    ...restOptions,
    open: snapshot.open,
    onSelect: (action: ActionSheetAction, index: number) => {
      if (shouldCloseOnAction) {
        pendingResult = action
      }
      onSelect?.(action, index)
    },
    onOpenChange: (nextOpen: boolean) => {
      if (!nextOpen) {
        const result = pendingResult ?? 'close'
        pendingResult = null
        closeInternal(result)
      }
    },
  })
}
