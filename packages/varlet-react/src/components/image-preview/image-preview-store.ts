import { createElement, useEffect, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import type { Root } from 'react-dom/client'
import { registerImperativeHost } from '../../provider/host-registry'
import { ImagePreview } from './image-preview'
import type { ImagePreviewProps } from './image-preview'

export interface ImagePreviewOptions extends Omit<
  ImagePreviewProps,
  'open' | 'defaultOpen' | 'onOpenChange'
> {}

interface ImagePreviewStoreState {
  open: boolean
  options: ImagePreviewOptions
  id: number
}

type Listener = () => void

const EMPTY_STATE: ImagePreviewStoreState = {
  open: false,
  options: { images: [] },
  id: 0,
}

let state: ImagePreviewStoreState = EMPTY_STATE
let defaultOptions: ImagePreviewOptions = {}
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

function getSnapshot(): ImagePreviewStoreState {
  return state
}

function getServerSnapshot(): ImagePreviewStoreState {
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
  }, 350)
}

function ensureFallbackHost(): void {
  if (mountedHosts > 0 || fallbackRoot || typeof document === 'undefined') {
    return
  }

  if (registerImperativeHost('image-preview', ImagePreviewHost)) {
    return
  }

  if (cleanupTimer !== null) {
    window.clearTimeout(cleanupTimer)
    cleanupTimer = null
  }

  fallbackContainer = document.createElement('div')
  fallbackContainer.setAttribute('data-varlet-image-preview-host', '')
  document.body.appendChild(fallbackContainer)
  fallbackRoot = createRoot(fallbackContainer)
  fallbackRoot.render(createElement(ImagePreviewHost, { isFallback: true }))
}

function closeInternal(): void {
  if (!state.open) {
    return
  }
  state = { ...state, open: false }
  emit()
  if (fallbackRoot) {
    scheduleFallbackCleanup()
  }
}

function openImagePreview(options: ImagePreviewOptions | readonly string[]): void {
  const normalized: ImagePreviewOptions = Array.isArray(options)
    ? { ...defaultOptions, images: options }
    : { ...defaultOptions, ...(options as ImagePreviewOptions) }

  if (cleanupTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(cleanupTimer)
    cleanupTimer = null
  }

  ensureFallbackHost()

  state = {
    open: true,
    options: normalized,
    id: nextId++,
  }
  emit()
}

function closeImagePreview(): void {
  closeInternal()
}

function setDefaultOptions(options: Partial<ImagePreviewOptions>): void {
  defaultOptions = { ...defaultOptions, ...options }
}

function resetDefaultOptions(): void {
  defaultOptions = {}
}

export interface ImagePreviewImperativeApi {
  /**
   * Opens the imperative image preview overlay.
   * Pass an array of URLs as shorthand for `{ images }`.
   */
  open: (options: ImagePreviewOptions | readonly string[]) => void
  /**
   * Closes the currently active imperative image preview.
   */
  close: () => void
  /**
   * Merges default options applied to subsequent `imagePreview.open()` calls.
   */
  setDefaultOptions: (options: Partial<ImagePreviewOptions>) => void
  /**
   * Resets default options back to library defaults.
   */
  resetDefaultOptions: () => void
}

export const imagePreview: ImagePreviewImperativeApi = {
  open: openImagePreview,
  close: closeImagePreview,
  setDefaultOptions,
  resetDefaultOptions,
}

export interface ImagePreviewHostProps {
  /**
   * Internal flag indicating this host was auto-mounted outside a `VarletProvider`.
   * @default false
   */
  isFallback?: boolean
}

export function ImagePreviewHost({ isFallback = false }: ImagePreviewHostProps): ReactNode {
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

  const { onClose, ...restOptions } = snapshot.options

  return createElement(ImagePreview, {
    ...restOptions,
    key: snapshot.id,
    open: snapshot.open,
    onClose: () => {
      onClose?.()
    },
    onOpenChange: (nextOpen: boolean) => {
      if (!nextOpen) {
        closeInternal()
      }
    },
  })
}
