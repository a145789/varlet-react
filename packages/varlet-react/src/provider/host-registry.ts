import type { ComponentType } from 'react'

export type ImperativeHostEntry = {
  readonly key: string
  readonly Component: ComponentType
}

const EMPTY_HOSTS: readonly ImperativeHostEntry[] = []

let providerMountedCount = 0
const registeredMap = new Map<string, ComponentType>()
let registrySnapshot: readonly ImperativeHostEntry[] = []
const listeners = new Set<() => void>()

function emit(): void {
  registrySnapshot = Array.from(registeredMap, ([key, Component]) => ({ key, Component }))
  for (const listener of listeners) {
    listener()
  }
}

export function registerImperativeHost(key: string, Component: ComponentType): boolean {
  if (providerMountedCount === 0) {
    return false
  }
  if (!registeredMap.has(key)) {
    registeredMap.set(key, Component)
    emit()
  }
  return true
}

export function mountProviderHostOutlet(): () => void {
  providerMountedCount += 1
  return () => {
    providerMountedCount = Math.max(0, providerMountedCount - 1)
    if (providerMountedCount === 0 && registeredMap.size > 0) {
      registeredMap.clear()
      emit()
    }
  }
}

export function subscribeImperativeHosts(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getImperativeHostsSnapshot(): readonly ImperativeHostEntry[] {
  return registrySnapshot
}

export function getServerImperativeHostsSnapshot(): readonly ImperativeHostEntry[] {
  return EMPTY_HOSTS
}
