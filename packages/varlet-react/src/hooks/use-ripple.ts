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

const ENTER_DURATION_MS = 250
const MIN_VISIBLE_MS = 250
const EXIT_DURATION_MS = 180
const MAX_OPACITY = 0.25
const ENTER_EASING = 'cubic-bezier(0.2, 0, 0, 1)'
const MAX_WAVE_BASE_SIZE = 384
const TOUCH_MOVE_CANCEL_PX = 10
const TOUCH_MOVE_CANCEL_SQ = TOUCH_MOVE_CANCEL_PX * TOUCH_MOVE_CANCEL_PX

const NOOP = (): void => {}

function cancelAnimation(animation: Animation | null): void {
  if (!animation) {
    return
  }
  // cancel() rejects the finished promise with AbortError; mark it handled.
  animation.finished.catch(NOOP)
  animation.cancel()
}

interface WaveRecord {
  el: HTMLSpanElement
  createdAt: number
  dismissing: boolean
  timerId: number | null
  enterAnim: Animation | null
  exitAnim: Animation | null
}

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
  // 惰性初始化：零交互元素不分配 Set
  let waves: Set<WaveRecord> | null = null
  let activeWave: WaveRecord | null = null
  let cleanupPointerTracking: (() => void) | null = null
  let cleanupKeyboardTracking: (() => void) | null = null
  let color = initialColor
  let positioned = false
  let didSetRelative = false
  let didSetHidden = false
  let destroyed = false

  const clearWaveResources = (record: WaveRecord): void => {
    if (record.timerId !== null) {
      window.clearTimeout(record.timerId)
      record.timerId = null
    }
    cancelAnimation(record.enterAnim)
    cancelAnimation(record.exitAnim)
    record.el.remove()
  }

  const removeWaveNow = (record: WaveRecord): void => {
    clearWaveResources(record)
    waves?.delete(record)
    if (activeWave === record) {
      activeWave = null
    }
  }

  const startExit = (record: WaveRecord): void => {
    if (destroyed || !waves?.has(record)) {
      return
    }

    if (typeof record.el.animate === 'function') {
      // 显式两帧，避免依赖不同浏览器对单关键帧的隐式插值实现
      const exitAnim = record.el.animate([{ opacity: MAX_OPACITY }, { opacity: 0 }], {
        duration: EXIT_DURATION_MS,
        easing: 'linear',
        fill: 'forwards',
      })
      record.exitAnim = exitAnim
      exitAnim.onfinish = () => {
        removeWaveNow(record)
      }
      return
    }

    // 无 WAAPI 环境（happy-dom / jsdom / 老 WebView）降级退场
    record.el.style.transition = `opacity ${EXIT_DURATION_MS}ms linear`
    record.el.style.opacity = '0'
    record.timerId = window.setTimeout(() => {
      record.timerId = null
      removeWaveNow(record)
    }, EXIT_DURATION_MS)
  }

  const dismissWave = (target?: WaveRecord | null): void => {
    const record = target ?? activeWave
    if (!record || record.dismissing || !waves?.has(record)) {
      return
    }

    record.dismissing = true
    if (activeWave === record) {
      activeWave = null
    }

    const waitMs = MIN_VISIBLE_MS - (performance.now() - record.createdAt)
    if (waitMs <= 0) {
      startExit(record)
      return
    }

    record.timerId = window.setTimeout(() => {
      record.timerId = null
      startExit(record)
    }, waitMs)
  }

  const spawnWave = (clientX?: number, clientY?: number): WaveRecord => {
    // 1. 读阶段：集中完成几何与样式读取，避免读写交错触发强制同步重排
    const rect = el.getBoundingClientRect()
    const width = rect.width || el.clientWidth
    const height = rect.height || el.clientHeight

    let needRelative = false
    let needHidden = false
    if (!positioned) {
      const computed = window.getComputedStyle(el)
      needRelative = computed.position === 'static'
      needHidden = computed.overflow === 'visible'
      positioned = true
    } else {
      // 仅读自身 inline style（无重排），防止外部重渲染覆盖后失效
      if (didSetRelative && el.style.position === '') {
        needRelative = true
      }
      if (didSetHidden && el.style.overflow === '') {
        needHidden = true
      }
    }

    // 2. 写阶段：应用容器约束并插入波纹节点
    if (needRelative) {
      el.style.position = 'relative'
      didSetRelative = true
    }
    if (needHidden) {
      el.style.overflow = 'hidden'
      didSetHidden = true
    }

    // 基础纹理尺寸上限 384px：常规组件 1:1 渲染，大容器通过 scale3d 放大控显存
    const fullSize = Math.hypot(width, height)
    const baseSize = Math.min(fullSize, MAX_WAVE_BASE_SIZE)
    const halfBase = baseSize / 2
    const targetScale = baseSize > 0 ? fullSize / baseSize : 1
    const startScale = 0.3 * targetScale

    const localX = clientX !== undefined ? clientX - rect.left : width / 2
    const localY = clientY !== undefined ? clientY - rect.top : height / 2
    const startX = localX - halfBase
    const startY = localY - halfBase
    const centerX = width / 2 - halfBase
    const centerY = height / 2 - halfBase

    const startTransform = `translate3d(${startX}px,${startY}px,0) scale3d(${startScale},${startScale},1)`
    const targetTransform = `translate3d(${centerX}px,${centerY}px,0) scale3d(${targetScale},${targetScale},1)`

    const waveEl = document.createElement('span')
    waveEl.className = 'var-ripple-wave'
    waveEl.setAttribute('aria-hidden', 'true')
    waveEl.style.cssText = `width:${baseSize}px;height:${baseSize}px`

    if (color !== undefined) {
      waveEl.style.setProperty('--var-ripple-color', color)
    }

    el.appendChild(waveEl)

    let enterAnim: Animation | null = null
    if (typeof waveEl.animate === 'function') {
      enterAnim = waveEl.animate(
        [
          { transform: startTransform, opacity: 0 },
          { transform: targetTransform, opacity: MAX_OPACITY },
        ],
        {
          duration: ENTER_DURATION_MS,
          easing: ENTER_EASING,
          fill: 'forwards',
        },
      )
    } else {
      // 无 WAAPI 降级：直接应用终态样式，保证可见性
      waveEl.style.transform = targetTransform
      waveEl.style.opacity = String(MAX_OPACITY)
    }

    const record: WaveRecord = {
      el: waveEl,
      createdAt: performance.now(),
      dismissing: false,
      timerId: null,
      enterAnim,
      exitAnim: null,
    }

    if (waves === null) {
      waves = new Set()
    }
    waves.add(record)
    activeWave = record

    return record
  }

  const stopPointerTracking = (): void => {
    if (cleanupPointerTracking) {
      cleanupPointerTracking()
      cleanupPointerTracking = null
    }
  }

  const stopKeyboardTracking = (): void => {
    if (cleanupKeyboardTracking) {
      cleanupKeyboardTracking()
      cleanupKeyboardTracking = null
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

    const { pointerId, pointerType, clientX: startX, clientY: startY } = event
    const wave = spawnWave(startX, startY)

    const finish = (endEvent: PointerEvent): void => {
      if (endEvent.pointerId !== pointerId) {
        return
      }
      stopPointerTracking()
      dismissWave(wave)
    }

    const handlePointerMove = (moveEvent: PointerEvent): void => {
      if (moveEvent.pointerId !== pointerId) {
        return
      }
      const dx = moveEvent.clientX - startX
      const dy = moveEvent.clientY - startY
      if (dx * dx + dy * dy > TOUCH_MOVE_CANCEL_SQ) {
        stopPointerTracking()
        removeWaveNow(wave)
      }
    }

    window.addEventListener('pointerup', finish, { passive: true })
    window.addEventListener('pointercancel', finish, { passive: true })
    if (pointerType === 'touch') {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
    }

    cleanupPointerTracking = () => {
      window.removeEventListener('pointerup', finish)
      window.removeEventListener('pointercancel', finish)
      if (pointerType === 'touch') {
        window.removeEventListener('pointermove', handlePointerMove)
      }
    }
  }

  const handleKeyDown = (event: KeyboardEvent): void => {
    if (cleanupKeyboardTracking || event.repeat || (event.key !== 'Enter' && event.key !== ' ')) {
      return
    }

    if (activeWave) {
      dismissWave(activeWave)
    }

    const wave = spawnWave()
    const triggerKey = event.key

    const finishKeyboard = (): void => {
      stopKeyboardTracking()
      dismissWave(wave)
    }

    const handleKeyUp = (upEvent: KeyboardEvent): void => {
      if (upEvent.key !== triggerKey) {
        return
      }
      finishKeyboard()
    }

    // 惰性绑定：仅在键盘按下激活时挂载收尾监听
    el.addEventListener('keyup', handleKeyUp, { passive: true })
    el.addEventListener('blur', finishKeyboard, { passive: true })

    cleanupKeyboardTracking = () => {
      el.removeEventListener('keyup', handleKeyUp)
      el.removeEventListener('blur', finishKeyboard)
    }
  }

  el.addEventListener('pointerdown', handlePointerDown, { passive: true })
  el.addEventListener('keydown', handleKeyDown, { passive: true })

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
      stopKeyboardTracking()
      el.removeEventListener('pointerdown', handlePointerDown)
      el.removeEventListener('keydown', handleKeyDown)

      if (waves !== null) {
        for (const record of waves) {
          clearWaveResources(record)
        }
        waves.clear()
      }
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
  // Re-render / merge-ref wrapper replaces callback refs; defer teardown so the same element reclaims its controller.
  queueMicrotask(() => {
    if (attachment.generation !== generation || state.attachments.get(el) !== attachment) {
      return
    }
    state.attachments.delete(el)
    attachment.controller.destroy()
  })
}

/**
 * Returns a React 19 ref cleanup callback that attaches a GPU-accelerated MD3 ripple effect
 * using WAAPI, Pointer Events, and keyboard activation (`Enter` / `Space`).
 */
export function useRipple(options: UseRippleOptions = {}): (el: HTMLElement | null) => () => void {
  const { ripple: globalRipple } = useVarletContext()
  const { disabled = false, color } = options
  const isEnabled = globalRipple && !disabled
  const stateRef = useRef<RippleState | null>(null)

  return (el: HTMLElement | null): (() => void) => {
    if (!el) {
      return NOOP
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
        return NOOP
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
      return NOOP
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
