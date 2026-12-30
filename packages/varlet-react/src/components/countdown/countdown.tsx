import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { getCountdownStyles } from './countdown.styles'

export interface CountdownTimeData {
  /** Remaining full days. */
  days: number
  /** Remaining hours (`0–23`). */
  hours: number
  /** Remaining minutes (`0–59`). */
  minutes: number
  /** Remaining seconds (`0–59`). */
  seconds: number
  /** Remaining milliseconds (`0–999`). */
  milliseconds: number
  /** Formatted string matching the `format` prop. */
  formatted: string
}

export interface CountdownHandle {
  /**
   * Starts or resumes the countdown timer.
   */
  start: () => void
  /**
   * Pauses the countdown timer at the current remaining time.
   */
  pause: () => void
  /**
   * Resets the countdown timer back to the initial `time` value.
   */
  reset: () => void
}

export interface CountdownProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  'children' | 'onChange'
> {
  /**
   * Countdown duration in milliseconds (accepts a numeric string as well).
   */
  time: number | string
  /**
   * Output format supporting `DD`, `HH`, `mm`, `ss`, `SSS`, `SS`, and `S`.
   * @default 'HH:mm:ss'
   */
  format?: string
  /**
   * Automatically starts counting down on mount and when `time` changes.
   * @default true
   */
  autoStart?: boolean
  /**
   * Callback fired when the remaining time reaches `0`.
   */
  onEnd?: () => void
  /**
   * Callback fired on each animation frame update with parsed time data.
   */
  onChange?: (timeData: CountdownTimeData) => void
  /**
   * Optional render prop receiving `{ days, hours, minutes, seconds, milliseconds, formatted }`.
   */
  children?: (timeData: CountdownTimeData) => ReactNode
  /**
   * Custom class name merged onto the root span element.
   */
  className?: string
  /**
   * Native React 19 ref exposing `{ start, pause, reset }`.
   */
  ref?: Ref<CountdownHandle>
}

const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

function parseDuration(value: number | string): number {
  const num = Number(value)
  return Number.isFinite(num) && num > 0 ? num : 0
}

function padZero(value: number, length = 2): string {
  return String(Math.floor(Math.max(0, value))).padStart(length, '0')
}

function formatTime(remaining: number, format: string): CountdownTimeData {
  const safe = Math.max(0, remaining)
  const hasDays = format.includes('DD')
  const days = hasDays ? Math.floor(safe / DAY) : 0
  const afterDays = hasDays ? safe % DAY : safe
  const hasHours = format.includes('HH')
  const hours = hasHours ? Math.floor(afterDays / HOUR) : 0
  const afterHours = hasHours ? afterDays % HOUR : afterDays
  const hasMinutes = format.includes('mm')
  const minutes = hasMinutes ? Math.floor(afterHours / MINUTE) : 0
  const afterMinutes = hasMinutes ? afterHours % MINUTE : afterHours
  const seconds = Math.floor(afterMinutes / SECOND)
  const milliseconds = Math.floor(afterMinutes % SECOND)

  const formatted = format.replace(/DD|HH|mm|ss|SSS|SS|S/g, (token) => {
    switch (token) {
      case 'DD':
        return padZero(days, 2)
      case 'HH':
        return padZero(hours, 2)
      case 'mm':
        return padZero(minutes, 2)
      case 'ss':
        return padZero(seconds, 2)
      case 'SSS':
        return padZero(milliseconds, 3)
      case 'SS':
        return padZero(Math.floor(milliseconds / 10), 2)
      case 'S':
        return String(Math.floor(milliseconds / 100))
      default:
        return token
    }
  })

  return {
    days,
    hours,
    minutes,
    seconds,
    milliseconds,
    formatted,
  }
}

export function Countdown({
  time,
  format = 'HH:mm:ss',
  autoStart = true,
  onEnd,
  onChange,
  children,
  className,
  ref,
  ...rest
}: CountdownProps): ReactNode {
  const initialTime = parseDuration(time)
  const [remaining, setRemaining] = useState<number>(initialTime)
  const rafRef = useRef<number | null>(null)
  const remainingRef = useRef<number>(initialTime)
  const endTimestampRef = useRef<number>(0)
  const isRunningRef = useRef<boolean>(false)
  const configRef = useRef({ initialTime, format, onEnd, onChange })

  useEffect(() => {
    configRef.current = { initialTime, format, onEnd, onChange }
  })

  function stopFrame(): void {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    isRunningRef.current = false
  }

  function runCountdown(): void {
    stopFrame()
    if (remainingRef.current <= 0) {
      remainingRef.current = 0
      setRemaining(0)
      configRef.current.onChange?.(formatTime(0, configRef.current.format))
      configRef.current.onEnd?.()
      return
    }

    isRunningRef.current = true
    endTimestampRef.current = performance.now() + remainingRef.current

    const step = (now: number): void => {
      const nextRemaining = Math.max(0, endTimestampRef.current - now)
      remainingRef.current = nextRemaining
      setRemaining(nextRemaining)
      configRef.current.onChange?.(formatTime(nextRemaining, configRef.current.format))

      if (nextRemaining > 0) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        rafRef.current = null
        isRunningRef.current = false
        configRef.current.onEnd?.()
      }
    }

    rafRef.current = requestAnimationFrame(step)
  }

  function start(): void {
    if (isRunningRef.current || remainingRef.current <= 0) {
      return
    }
    runCountdown()
  }

  function pause(): void {
    stopFrame()
  }

  function reset(): void {
    stopFrame()
    remainingRef.current = configRef.current.initialTime
    setRemaining(configRef.current.initialTime)
  }

  useImperativeHandle(ref, () => ({
    start,
    pause,
    reset,
  }))

  useEffect(() => {
    stopFrame()
    remainingRef.current = initialTime

    if (!autoStart) {
      return () => {
        stopFrame()
      }
    }

    const frameId = requestAnimationFrame(() => {
      runCountdown()
    })
    rafRef.current = frameId

    return () => {
      cancelAnimationFrame(frameId)
      stopFrame()
    }
  }, [initialTime, autoStart])

  const timeData = formatTime(remaining, format)
  const styles = getCountdownStyles()

  return (
    <span {...rest} className={cn(styles.root, className)}>
      {children ? children(timeData) : timeData.formatted}
    </span>
  )
}
