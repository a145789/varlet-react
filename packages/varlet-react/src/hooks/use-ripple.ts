import { useRef } from 'react'
import { useVarletContext } from '../provider/varlet-context'

export interface UseRippleOptions {
  /**
   * Disables the ripple effect for this element.
   * @default false
   */
  disabled?: boolean
  /**
   * Custom CSS color for the ripple wave.
   * Defaults to `currentColor`.
   */
  color?: string
}

const MIN_VISIBLE_MS = 250
const EXIT_DURATION_MS = 180
const TOUCH_MOVE_CANCEL_PX = 10

interface RippleController {
  setColor: (color: string | undefined) => void
  destroy: () => void
}

interface RippleAttachment {
  controller: RippleController
  generation: number
}

interface RippleState {
  attachments: Map<HTMLElement, RippleAttachment>
}

function createRippleController(
  el: HTMLElement,
  initialColor: string | undefined,
): RippleController {
  const activeTimers = new Set<number>()
  const activeRafs = new Set<number>()
  const waves = new Set<HTMLSpanElement>()
  let activeWave: HTMLSpanElement | null = null
  let isKeyboardActive = false
  let cleanupPointerTracking: (() => void) | null = null
  let color = initialColor
  let destroyed = false

  const scheduleTimer = (fn: () => void, ms: number): void => {
    const id = window.setTimeout(() => {
      activeTimers.delete(id)
      fn()
    }, ms)
    activeTimers.add(id)
  }

  const scheduleRaf = (fn: () => void): void => {
    const id = window.requestAnimationFrame(() => {
      activeRafs.delete(id)
      fn()
    })
    activeRafs.add(id)
  }

  const ensurePositioning = (): void => {
    if (el.dataset.varRipplePos === '1') {
      return
    }
    const computed = window.getComputedStyle(el)
    if (computed.position === 'static') {
      el.style.position = 'relative'
    }
    if (computed.overflow === 'visible') {
      el.style.overflow = 'hidden'
    }
    el.dataset.varRipplePos = '1'
  }

  const removeWaveNow = (wave: HTMLSpanElement): void => {
    wave.remove()
    waves.delete(wave)
    if (activeWave === wave) {
      activeWave = null
    }
  }

  const dismissWave = (targetWave?: HTMLSpanElement | null): void => {
    const wave = targetWave ?? activeWave
    if (!wave) {
      return
    }
    if (activeWave === wave) {
      activeWave = null
    }

    const elapsed = performance.now() - Number(wave.dataset.createdAt || 0)
    const waitMs = Math.max(0, MIN_VISIBLE_MS - elapsed)

    scheduleTimer(() => {
      wave.style.opacity = '0'
      scheduleTimer(() => {
        removeWaveNow(wave)
      }, EXIT_DURATION_MS)
    }, waitMs)
  }

  const spawnWave = (clientX?: number, clientY?: number): HTMLSpanElement => {
    ensurePositioning()

    const rect = el.getBoundingClientRect()
    const width = rect.width || el.clientWidth
    const height = rect.height || el.clientHeight
    const radius = Math.sqrt(width ** 2 + height ** 2) / 2
    const size = radius * 2

    const localX = clientX !== undefined ? clientX - rect.left : width / 2
    const localY = clientY !== undefined ? clientY - rect.top : height / 2
    const centerX = (width - size) / 2
    const centerY = (height - size) / 2
    const startX = localX - radius
    const startY = localY - radius

    const wave = document.createElement('span')
    wave.className = 'var-ripple-wave'
    wave.setAttribute('aria-hidden', 'true')
    wave.style.width = `${size}px`
    wave.style.height = `${size}px`
    wave.style.opacity = '0'
    wave.style.transform = `translate3d(${startX}px, ${startY}px, 0) scale3d(0.3, 0.3, 1)`
    if (color !== undefined) {
      wave.style.setProperty('--var-ripple-color', color)
    }
    wave.dataset.createdAt = String(performance.now())

    el.appendChild(wave)
    waves.add(wave)
    activeWave = wave

    // Double rAF guarantees the browser paints the initial frame before transitioning (zero forced reflow)
    scheduleRaf(() => {
      scheduleRaf(() => {
        if (!waves.has(wave) || wave.dataset.cancelled === '1') {
          return
        }
        wave.style.transform = `translate3d(${centerX}px, ${centerY}px, 0) scale3d(1, 1, 1)`
        wave.style.opacity = '0.25'
      })
    })

    return wave
  }

  const stopPointerTracking = (): void => {
    if (cleanupPointerTracking) {
      cleanupPointerTracking()
      cleanupPointerTracking = null
    }
  }

  const handlePointerDown = (event: PointerEvent): void => {
    if (event.button !== 0 && event.pointerType === 'mouse') {
      return
    }

    stopPointerTracking()
    if (activeWave) {
      dismissWave(activeWave)
    }

    const startX = event.clientX
    const startY = event.clientY
    const wave = spawnWave(startX, startY)

    const finish = (): void => {
      stopPointerTracking()
      dismissWave(wave)
    }

    const handlePointerMove = (moveEvent: PointerEvent): void => {
      if (moveEvent.pointerType !== 'touch') {
        return
      }
      const dx = moveEvent.clientX - startX
      const dy = moveEvent.clientY - startY
      if (dx * dx + dy * dy > TOUCH_MOVE_CANCEL_PX * TOUCH_MOVE_CANCEL_PX) {
        wave.dataset.cancelled = '1'
        stopPointerTracking()
        removeWaveNow(wave)
      }
    }

    window.addEventListener('pointerup', finish, { once: true, passive: true })
    window.addEventListener('pointercancel', finish, { once: true, passive: true })
    if (event.pointerType === 'touch') {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
    }

    cleanupPointerTracking = () => {
      window.removeEventListener('pointerup', finish)
      window.removeEventListener('pointercancel', finish)
      if (event.pointerType === 'touch') {
        window.removeEventListener('pointermove', handlePointerMove)
      }
    }
  }

  const handleKeyDown = (event: KeyboardEvent): void => {
    if (isKeyboardActive || event.repeat || (event.key !== 'Enter' && event.key !== ' ')) {
      return
    }
    isKeyboardActive = true
    spawnWave()
  }

  const handleKeyUp = (event: KeyboardEvent): void => {
    if (!isKeyboardActive || (event.key !== 'Enter' && event.key !== ' ')) {
      return
    }
    isKeyboardActive = false
    dismissWave()
  }

  const handleBlur = (): void => {
    isKeyboardActive = false
    dismissWave()
  }

  el.addEventListener('pointerdown', handlePointerDown)
  el.addEventListener('keydown', handleKeyDown)
  el.addEventListener('keyup', handleKeyUp)
  el.addEventListener('blur', handleBlur)

  return {
    setColor(nextColor) {
      color = nextColor
    },
    destroy() {
      if (destroyed) {
        return
      }
      destroyed = true
      stopPointerTracking()
      el.removeEventListener('pointerdown', handlePointerDown)
      el.removeEventListener('keydown', handleKeyDown)
      el.removeEventListener('keyup', handleKeyUp)
      el.removeEventListener('blur', handleBlur)

      for (const rafId of activeRafs) {
        window.cancelAnimationFrame(rafId)
      }
      activeRafs.clear()

      for (const timerId of activeTimers) {
        window.clearTimeout(timerId)
      }
      activeTimers.clear()

      for (const wave of waves) {
        wave.remove()
      }
      waves.clear()
      activeWave = null
    },
  }
}

function releaseAttachment(
  state: RippleState,
  el: HTMLElement,
  attachment: RippleAttachment,
  generation: number,
): void {
  // A re-render replaces callback refs; defer teardown so the same element can reclaim its controller.
  queueMicrotask(() => {
    if (attachment.generation !== generation || state.attachments.get(el) !== attachment) {
      return
    }
    state.attachments.delete(el)
    attachment.controller.destroy()
  })
}

/**
 * Returns a React 19 ref cleanup callback that attaches a silky GPU-accelerated MD3 ripple effect
 * using Pointer Events and keyboard activation (`Enter` / `Space`).
 */
export function useRipple(options: UseRippleOptions = {}): (el: HTMLElement | null) => () => void {
  const { ripple: globalRipple } = useVarletContext()
  const { disabled = false, color } = options
  const isEnabled = globalRipple && !disabled
  const stateRef = useRef<RippleState | null>(null)

  return (el: HTMLElement | null): (() => void) => {
    if (!el) {
      return () => {}
    }

    let state = stateRef.current
    if (state === null) {
      state = { attachments: new Map() }
      stateRef.current = state
    }

    const existing = state.attachments.get(el)
    if (existing !== undefined) {
      existing.generation += 1
      if (!isEnabled) {
        state.attachments.delete(el)
        existing.controller.destroy()
        return () => {}
      }

      existing.controller.setColor(color)
      const generation = existing.generation
      return () => {
        if (existing.generation === generation) {
          releaseAttachment(state, el, existing, generation)
        }
      }
    }

    if (!isEnabled) {
      return () => {}
    }

    const attachment: RippleAttachment = {
      controller: createRippleController(el, color),
      generation: 1,
    }
    state.attachments.set(el, attachment)

    return () => {
      if (attachment.generation === 1) {
        releaseAttachment(state, el, attachment, 1)
      }
    }
  }
}
