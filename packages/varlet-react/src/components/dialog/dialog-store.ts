import { createElement, useEffect, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import type { Root } from 'react-dom/client'
import { registerImperativeHost } from '../../provider/host-registry'
import { Dialog } from './dialog'
import type { DialogAction, DialogProps } from './dialog'

export type { DialogAction }

export interface DialogOptions extends Omit<DialogProps, 'open' | 'defaultOpen' | 'onOpenChange'> {}

interface DialogStoreState {
  open: boolean
  options: DialogOptions
  id: number
}

type Listener = () => void

const EMPTY_STATE: DialogStoreState = {
  open: false,
  options: {},
  id: 0,
}

let state: DialogStoreState = EMPTY_STATE
let defaultOptions: DialogOptions = {}
let currentResolve: ((action: DialogAction) => void) | null = null
let pendingAction: DialogAction | null = null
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

function getSnapshot(): DialogStoreState {
  return state
}

function getServerSnapshot(): DialogStoreState {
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

  if (registerImperativeHost('dialog', DialogHost)) {
    return
  }

  if (cleanupTimer !== null) {
    window.clearTimeout(cleanupTimer)
    cleanupTimer = null
  }

  fallbackContainer = document.createElement('div')
  fallbackContainer.setAttribute('data-varlet-dialog-host', '')
  document.body.appendChild(fallbackContainer)
  fallbackRoot = createRoot(fallbackContainer)
  fallbackRoot.render(createElement(DialogHost, { isFallback: true }))
}

function resolveCurrent(action: DialogAction): void {
  const resolve = currentResolve
  currentResolve = null
  if (resolve) {
    resolve(action)
  }
}

function closeInternal(action: DialogAction): void {
  if (!state.open && !currentResolve) {
    return
  }
  state = { ...state, open: false }
  emit()
  resolveCurrent(action)
  if (fallbackRoot) {
    scheduleFallbackCleanup()
  }
}

function openDialog(options: DialogOptions | string): Promise<DialogAction> {
  if (currentResolve) {
    resolveCurrent('close')
  }

  const normalized: DialogOptions =
    typeof options === 'string'
      ? { ...defaultOptions, message: options }
      : { ...defaultOptions, ...options }
  pendingAction = null

  if (cleanupTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(cleanupTimer)
    cleanupTimer = null
  }

  ensureFallbackHost()

  return new Promise<DialogAction>((resolve) => {
    currentResolve = resolve
    state = {
      open: true,
      options: normalized,
      id: nextId++,
    }
    emit()
  })
}

function closeDialog(): void {
  closeInternal('close')
}

function setDefaultOptions(options: Partial<DialogOptions>): void {
  defaultOptions = { ...defaultOptions, ...options }
}

function resetDefaultOptions(): void {
  defaultOptions = {}
}

export interface DialogImperativeApi {
  /**
   * Opens an imperative dialog and resolves with the user action (`'confirm' | 'cancel' | 'close'`).
   * Pass a string as shorthand for `{ message }`.
   */
  open: (options: DialogOptions | string) => Promise<DialogAction>
  /**
   * Closes the currently active imperative dialog.
   */
  close: () => void
  /**
   * Merges default options applied to subsequent `dialog.open()` calls.
   */
  setDefaultOptions: (options: Partial<DialogOptions>) => void
  /**
   * Resets default options back to library defaults.
   */
  resetDefaultOptions: () => void
}

export const dialog: DialogImperativeApi = {
  open: openDialog,
  close: closeDialog,
  setDefaultOptions,
  resetDefaultOptions,
}

export interface DialogHostProps {
  /**
   * Internal flag indicating this host was auto-mounted outside a `VarletProvider`.
   * @default false
   */
  isFallback?: boolean
}

export function DialogHost({ isFallback = false }: DialogHostProps): ReactNode {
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

  const { onConfirm, onCancel, onClose, ...restOptions } = snapshot.options

  return createElement(Dialog, {
    ...restOptions,
    open: snapshot.open,
    onConfirm: () => {
      pendingAction = 'confirm'
      onConfirm?.()
    },
    onCancel: () => {
      pendingAction = 'cancel'
      onCancel?.()
    },
    onClose: () => {
      onClose?.()
    },
    onOpenChange: (nextOpen: boolean) => {
      if (!nextOpen) {
        const action = pendingAction ?? 'close'
        pendingAction = null
        closeInternal(action)
      }
    },
  })
}
