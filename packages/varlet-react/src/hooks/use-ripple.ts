import { useVarletContext } from '../provider/varlet-provider'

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

const MIN_VISIBLE_MS = 220
const EXIT_DURATION_MS = 180

/**
 * Returns a React 19 ref cleanup callback that attaches an MD3 ripple effect
 * using Pointer Events and keyboard activation (`Enter` / `Space`).
 */
export function useRipple(options: UseRippleOptions = {}): (el: HTMLElement | null) => () => void {
  const { ripple: globalRipple } = useVarletContext()
  const { disabled = false, color } = options
  const isEnabled = globalRipple && !disabled

  return (el: HTMLElement | null): (() => void) => {
    if (!el || !isEnabled) {
      return () => {}
    }

    const activeTimers = new Set<number>()
    const waves = new Set<HTMLSpanElement>()
    let activeWave: HTMLSpanElement | null = null
    let isKeyboardActive = false

    const schedule = (fn: () => void, ms: number): void => {
      const id = window.setTimeout(() => {
        activeTimers.delete(id)
        fn()
      }, ms)
      activeTimers.add(id)
    }

    const ensurePositioning = (): void => {
      const computed = window.getComputedStyle(el)
      if (computed.position === 'static') {
        el.style.position = 'relative'
      }
      if (computed.overflow === 'visible') {
        el.style.overflow = 'hidden'
      }
    }

    const spawnWave = (clientX?: number, clientY?: number): void => {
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
      wave.style.setProperty('--var-ripple-x', `${startX}px`)
      wave.style.setProperty('--var-ripple-y', `${startY}px`)
      wave.style.setProperty('--var-ripple-cx', `${centerX}px`)
      wave.style.setProperty('--var-ripple-cy', `${centerY}px`)
      if (color !== undefined) {
        wave.style.setProperty('--var-ripple-color', color)
      }
      wave.dataset.createdAt = String(performance.now())

      el.appendChild(wave)
      waves.add(wave)
      activeWave = wave
    }

    const dismissWave = (): void => {
      const wave = activeWave
      if (!wave) {
        return
      }
      activeWave = null

      const elapsed = performance.now() - Number(wave.dataset.createdAt || 0)
      const waitMs = Math.max(0, MIN_VISIBLE_MS - elapsed)

      schedule(() => {
        wave.setAttribute('data-exiting', '')
        schedule(() => {
          wave.remove()
          waves.delete(wave)
        }, EXIT_DURATION_MS)
      }, waitMs)
    }

    const handlePointerDown = (event: PointerEvent): void => {
      if (event.button !== 0 && event.pointerType === 'mouse') {
        return
      }
      spawnWave(event.clientX, event.clientY)
    }

    const handlePointerEnd = (): void => {
      dismissWave()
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
    el.addEventListener('pointerup', handlePointerEnd)
    el.addEventListener('pointercancel', handlePointerEnd)
    el.addEventListener('pointerleave', handlePointerEnd)
    el.addEventListener('keydown', handleKeyDown)
    el.addEventListener('keyup', handleKeyUp)
    el.addEventListener('blur', handleBlur)

    return () => {
      el.removeEventListener('pointerdown', handlePointerDown)
      el.removeEventListener('pointerup', handlePointerEnd)
      el.removeEventListener('pointercancel', handlePointerEnd)
      el.removeEventListener('pointerleave', handlePointerEnd)
      el.removeEventListener('keydown', handleKeyDown)
      el.removeEventListener('keyup', handleKeyUp)
      el.removeEventListener('blur', handleBlur)

      for (const timerId of activeTimers) {
        window.clearTimeout(timerId)
      }
      activeTimers.clear()

      for (const wave of waves) {
        wave.remove()
      }
      waves.clear()
      activeWave = null
    }
  }
}
