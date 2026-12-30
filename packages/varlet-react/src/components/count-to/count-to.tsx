import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getCountToStyles } from './count-to.styles'

export interface CountToHandle {
  /**
   * Starts or resumes the count animation.
   */
  start: () => void
  /**
   * Pauses the count animation at the current value.
   */
  pause: () => void
  /**
   * Resets the counter back to `from` and stops the animation.
   */
  reset: () => void
}

export interface CountToProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * Starting numeric value.
   * @default 0
   */
  from?: number
  /**
   * Target numeric value.
   */
  to: number
  /**
   * Animation duration in milliseconds.
   * @default 1000
   */
  duration?: number
  /**
   * Number of decimal places to display.
   * @default 0
   */
  precision?: number
  /**
   * Automatically starts the animation on mount and when `to` changes.
   * @default true
   */
  autoStart?: boolean
  /**
   * Optional thousands separator inserted into the integer portion (e.g. `','`).
   */
  separator?: string
  /**
   * Custom easing function mapping normalized progress `[0, 1]` to eased progress.
   * Defaults to linear interpolation.
   */
  timingFunction?: (progress: number) => number
  /**
   * Callback invoked when the animation reaches `to`.
   */
  onEnd?: () => void
  /**
   * Optional render prop for custom numeric formatting/styling.
   */
  children?: (value: number, formatted: string) => ReactNode
  /**
   * Custom class name merged onto the root span element.
   */
  className?: string
  /**
   * Native React 19 ref exposing `{ start, pause, reset }`.
   */
  ref?: Ref<CountToHandle>
}

function formatNumber(value: number, precision: number, separator?: string): string {
  const safePrecision = Math.max(0, Math.floor(precision))
  const fixed = value.toFixed(safePrecision)
  if (!separator) {
    return fixed
  }
  const [integerPart = '0', decimalPart] = fixed.split('.')
  const withSeparator = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
  return decimalPart !== undefined ? `${withSeparator}.${decimalPart}` : withSeparator
}

function defaultTiming(progress: number): number {
  return progress
}

export function CountTo({
  from = 0,
  to,
  duration = 1000,
  precision = 0,
  autoStart = true,
  separator,
  timingFunction = defaultTiming,
  onEnd,
  children,
  className,
  ref,
  ...rest
}: CountToProps): ReactNode {
  const [displayValue, setDisplayValue] = useState<number>(from)
  const rafRef = useRef<number | null>(null)
  const currentValueRef = useRef<number>(from)
  const startTimeRef = useRef<number>(0)
  const startValueRef = useRef<number>(from)
  const remainingDurationRef = useRef<number>(Math.max(0, duration))
  const isRunningRef = useRef<boolean>(false)
  const configRef = useRef({ from, to, duration, timingFunction, onEnd })

  useEffect(() => {
    configRef.current = { from, to, duration, timingFunction, onEnd }
  })

  function stopFrame(): void {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    isRunningRef.current = false
  }

  function runAnimation(fromValue: number, targetDuration: number): void {
    stopFrame()
    const targetTo = configRef.current.to
    if (targetDuration <= 0 || fromValue === targetTo) {
      currentValueRef.current = targetTo
      remainingDurationRef.current = 0
      setDisplayValue(targetTo)
      configRef.current.onEnd?.()
      return
    }

    isRunningRef.current = true
    startValueRef.current = fromValue
    remainingDurationRef.current = targetDuration
    startTimeRef.current = performance.now()

    const step = (now: number): void => {
      const elapsed = Math.max(0, now - startTimeRef.current)
      const progress = Math.min(1, elapsed / targetDuration)
      const eased = configRef.current.timingFunction(progress)
      const nextValue =
        startValueRef.current + (configRef.current.to - startValueRef.current) * eased

      currentValueRef.current = nextValue
      remainingDurationRef.current = Math.max(0, targetDuration - elapsed)
      setDisplayValue(nextValue)

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        rafRef.current = null
        isRunningRef.current = false
        currentValueRef.current = configRef.current.to
        setDisplayValue(configRef.current.to)
        configRef.current.onEnd?.()
      }
    }

    rafRef.current = requestAnimationFrame(step)
  }

  function start(): void {
    if (isRunningRef.current) {
      return
    }
    const baseDuration =
      remainingDurationRef.current > 0
        ? remainingDurationRef.current
        : Math.max(0, configRef.current.duration)
    runAnimation(currentValueRef.current, baseDuration)
  }

  function pause(): void {
    stopFrame()
  }

  function reset(): void {
    stopFrame()
    currentValueRef.current = configRef.current.from
    remainingDurationRef.current = Math.max(0, configRef.current.duration)
    setDisplayValue(configRef.current.from)
  }

  useImperativeHandle(ref, () => ({
    start,
    pause,
    reset,
  }))

  useEffect(() => {
    stopFrame()
    currentValueRef.current = from
    remainingDurationRef.current = Math.max(0, duration)

    if (!autoStart) {
      return () => {
        stopFrame()
      }
    }

    const frameId = requestAnimationFrame(() => {
      runAnimation(from, Math.max(0, duration))
    })
    rafRef.current = frameId

    return () => {
      cancelAnimationFrame(frameId)
      stopFrame()
    }
  }, [from, to, duration, autoStart])

  const formatted = formatNumber(displayValue, precision, separator)
  const styles = getCountToStyles()

  return (
    <span {...rest} className={cn(styles.root, className)}>
      {children ? children(displayValue, formatted) : formatted}
    </span>
  )
}
