import { createElement, useEffect, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import type { Root } from 'react-dom/client'
import { registerImperativeHost } from '../../provider/host-registry'
import { Popup } from '../popup'
import { Picker } from './picker'
import type { PickerColumn, PickerColumnOption, PickerProps, PickerValue } from './picker'

export type PickerAction = 'confirm' | 'cancel' | 'close'

export interface PickerResult {
  /** How the imperative picker was dismissed. */
  state: PickerAction
  /** Final selected values for each column. */
  values: PickerValue[]
  /** Final selected option indexes for each column. */
  indexes: number[]
  /** Final selected option objects for each column. */
  options: PickerColumnOption[]
}

export interface PickerOptions extends Omit<PickerProps, 'onConfirm' | 'onCancel'> {
  /**
   * Callback fired when the user confirms a selection.
   */
  onConfirm?: (values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => void
  /**
   * Callback fired when the user cancels the picker.
   */
  onCancel?: (values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => void
  /**
   * Whether clicking outside the bottom sheet closes the picker.
   * @default true
   */
  closeOnClickOverlay?: boolean
  /**
   * Whether pressing Escape closes the picker.
   * @default true
   */
  closeOnEscape?: boolean
}

export type PickerOpenInput =
  | PickerOptions
  | readonly PickerColumn[]
  | readonly PickerColumnOption[]

interface PickerStoreState {
  open: boolean
  options: PickerOptions
  id: number
}

type Listener = () => void

const EMPTY_STATE: PickerStoreState = {
  open: false,
  options: {},
  id: 0,
}

let state: PickerStoreState = EMPTY_STATE
let defaultOptions: Partial<PickerOptions> = {}
let currentResolve: ((result: PickerResult) => void) | null = null
let lastValues: PickerValue[] = []
let lastIndexes: number[] = []
let lastOptions: PickerColumnOption[] = []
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

function getSnapshot(): PickerStoreState {
  return state
}

function getServerSnapshot(): PickerStoreState {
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

  if (registerImperativeHost('picker', PickerHost)) {
    return
  }

  if (cleanupTimer !== null) {
    window.clearTimeout(cleanupTimer)
    cleanupTimer = null
  }

  fallbackContainer = document.createElement('div')
  fallbackContainer.setAttribute('data-varlet-picker-host', '')
  document.body.appendChild(fallbackContainer)
  fallbackRoot = createRoot(fallbackContainer)
  fallbackRoot.render(createElement(PickerHost, { isFallback: true }))
}

function resolveCurrent(
  action: PickerAction,
  values: PickerValue[],
  indexes: number[],
  options: PickerColumnOption[],
): void {
  const resolve = currentResolve
  currentResolve = null
  resolve?.({ state: action, values, indexes, options })
}

function closeInternal(
  action: PickerAction,
  values = lastValues,
  indexes = lastIndexes,
  options = lastOptions,
): void {
  if (!state.open && !currentResolve) {
    return
  }
  state = { ...state, open: false }
  emit()
  resolveCurrent(action, values, indexes, options)
  if (fallbackRoot) {
    scheduleFallbackCleanup()
  }
}

function openPicker(input: PickerOpenInput): Promise<PickerResult> {
  if (currentResolve) {
    resolveCurrent('close', lastValues, lastIndexes, lastOptions)
  }

  const normalized: PickerOptions = Array.isArray(input)
    ? { columns: input }
    : (input as PickerOptions)
  const mergedOptions: PickerOptions = {
    ...defaultOptions,
    ...normalized,
  }

  lastValues = mergedOptions.value ?? mergedOptions.defaultValue ?? []
  lastIndexes = []
  lastOptions = []

  if (cleanupTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(cleanupTimer)
    cleanupTimer = null
  }

  ensureFallbackHost()

  return new Promise<PickerResult>((resolve) => {
    currentResolve = resolve
    state = {
      open: true,
      options: mergedOptions,
      id: nextId++,
    }
    emit()
  })
}

function closePicker(): void {
  closeInternal('close')
}

function setDefaultOptions(options: Partial<PickerOptions>): void {
  defaultOptions = { ...defaultOptions, ...options }
}

function resetDefaultOptions(): void {
  defaultOptions = {}
}

export interface PickerImperativeApi {
  /**
   * Opens an imperative bottom-sheet picker and resolves with `{ state, values, indexes, options }`.
   * Accepts a `PickerOptions` object or a direct columns array shorthand.
   */
  open: (options: PickerOpenInput) => Promise<PickerResult>
  /**
   * Closes the currently active imperative picker.
   */
  close: () => void
  /**
   * Merges default options applied to subsequent `picker.open()` calls.
   */
  setDefaultOptions: (options: Partial<PickerOptions>) => void
  /**
   * Resets default options back to library defaults.
   */
  resetDefaultOptions: () => void
}

export const picker: PickerImperativeApi = {
  open: openPicker,
  close: closePicker,
  setDefaultOptions,
  resetDefaultOptions,
}

export interface PickerHostProps {
  /**
   * Internal flag indicating this host was auto-mounted outside a `VarletProvider`.
   * @default false
   */
  isFallback?: boolean
}

export function PickerHost({ isFallback = false }: PickerHostProps): ReactNode {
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

  const {
    closeOnClickOverlay = true,
    closeOnEscape = true,
    onConfirm,
    onCancel,
    onValueChange,
    ...restOptions
  } = snapshot.options

  return createElement(
    Popup,
    {
      open: snapshot.open,
      position: 'bottom',
      safeArea: true,
      closeOnClickOverlay,
      closeOnEscape,
      className: 'p-0',
      onOpenChange: (nextOpen: boolean) => {
        if (!nextOpen) {
          closeInternal('close')
        }
      },
    },
    createElement(Picker, {
      key: snapshot.id,
      ...restOptions,
      onValueChange: (values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => {
        lastValues = values
        lastIndexes = indexes
        lastOptions = options
        onValueChange?.(values, indexes, options)
      },
      onConfirm: (values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => {
        lastValues = values
        lastIndexes = indexes
        lastOptions = options
        onConfirm?.(values, indexes, options)
        closeInternal('confirm', values, indexes, options)
      },
      onCancel: (values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => {
        lastValues = values
        lastIndexes = indexes
        lastOptions = options
        onCancel?.(values, indexes, options)
        closeInternal('cancel', values, indexes, options)
      },
    }),
  )
}
