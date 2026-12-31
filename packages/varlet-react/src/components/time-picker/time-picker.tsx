import { useRef, useState } from 'react'
import type { HTMLAttributes, PointerEvent, ReactNode, Ref } from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useLocale } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { getTimePickerStyles } from './time-picker.styles'

export type TimePickerFormat = 'ampm' | '24hr'
export type TimePickerMode = 'hour' | 'minute' | 'second'

export interface AllowedTimeConfig {
  /** Returns whether a given hour (`0–23`) is selectable. */
  hours?: (hour: number) => boolean
  /** Returns whether a given minute (`0–59`) is selectable. */
  minutes?: (minute: number) => boolean
  /** Returns whether a given second (`0–59`) is selectable. */
  seconds?: (second: number) => boolean
}

export interface TimePickerClassNames {
  /** Custom class name for the root container. */
  root?: string
  /** Custom class name for the header title banner. */
  title?: string
  /** Custom class name for the clock face container. */
  clock?: string
  /** Custom class name for the actions slot. */
  actions?: string
}

export interface TimePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue'> {
  /**
   * Hour display format.
   * @default 'ampm'
   */
  format?: TimePickerFormat
  /**
   * Enables selecting seconds (`HH:mm:ss`).
   * @default false
   */
  useSeconds?: boolean
  /**
   * Controlled time value (`'HH:mm'` or `'HH:mm:ss'`).
   */
  value?: string
  /**
   * Initial time value when uncontrolled.
   * @default '00:00'
   */
  defaultValue?: string
  /**
   * Callback fired whenever the selected time changes.
   */
  onValueChange?: (value: string) => void
  /**
   * Minimum selectable time (`'HH:mm'` or `'HH:mm:ss'`).
   */
  min?: string
  /**
   * Maximum selectable time (`'HH:mm'` or `'HH:mm:ss'`).
   */
  max?: string
  /**
   * Custom per-unit allow-list predicates for hours, minutes, and seconds.
   */
  allowedTime?: AllowedTimeConfig
  /**
   * Whether to show the top colored header banner.
   * @default true
   */
  showTitle?: boolean
  /**
   * Custom hint text displayed in the header banner. Defaults to the active locale's `timePickerHint`.
   */
  hint?: string
  /**
   * Disables time changes while keeping clock preview visible.
   * @default false
   */
  readonly?: boolean
  /**
   * Elevation shadow level (`0–24`) or boolean (`true` maps to level `2`).
   * @default false
   */
  elevation?: boolean | number | string
  /**
   * Optional footer actions rendered below the clock face.
   */
  actions?: ReactNode
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: TimePickerClassNames
  /**
   * Native React 19 ref to the root container element.
   */
  ref?: Ref<HTMLDivElement>
}

interface ParsedTime {
  hour: number
  minute: number
  second: number
}

const CLOCK_RADIUS = 110
const OUTER_RADIUS = 86
const INNER_RADIUS = 56
const OUTER_HOURS_24 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
const INNER_HOURS_24 = [0, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]
const MINUTE_MARKS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]

function pad2(num: number): string {
  return String(Math.floor(Math.max(0, num))).padStart(2, '0')
}

function parseTime(input: string | undefined): ParsedTime {
  if (!input) {
    return { hour: 0, minute: 0, second: 0 }
  }
  const parts = input.split(':').map((part) => Number(part))
  const hour = Number.isFinite(parts[0]) ? Math.min(23, Math.max(0, parts[0]!)) : 0
  const minute = Number.isFinite(parts[1]) ? Math.min(59, Math.max(0, parts[1]!)) : 0
  const second = Number.isFinite(parts[2]) ? Math.min(59, Math.max(0, parts[2]!)) : 0
  return { hour, minute, second }
}

function formatTimeValue(time: ParsedTime, useSeconds: boolean): string {
  return useSeconds
    ? `${pad2(time.hour)}:${pad2(time.minute)}:${pad2(time.second)}`
    : `${pad2(time.hour)}:${pad2(time.minute)}`
}

function toSeconds(time: ParsedTime): number {
  return time.hour * 3600 + time.minute * 60 + time.second
}

function isUnitAllowed(
  mode: TimePickerMode,
  candidate: number,
  current: ParsedTime,
  min: string | undefined,
  max: string | undefined,
  allowedTime: AllowedTimeConfig | undefined,
): boolean {
  if (mode === 'hour') {
    if (allowedTime?.hours && !allowedTime.hours(candidate)) {
      return false
    }
    if (min) {
      const minT = parseTime(min)
      if (candidate < minT.hour) {
        return false
      }
    }
    if (max) {
      const maxT = parseTime(max)
      if (candidate > maxT.hour) {
        return false
      }
    }
    return true
  }

  if (mode === 'minute') {
    if (allowedTime?.minutes && !allowedTime.minutes(candidate)) {
      return false
    }
    const minSec = min ? toSeconds(parseTime(min)) : null
    const maxSec = max ? toSeconds(parseTime(max)) : null
    const startSec = current.hour * 3600 + candidate * 60
    const endSec = startSec + 59
    if (minSec !== null && endSec < minSec) {
      return false
    }
    if (maxSec !== null && startSec > maxSec) {
      return false
    }
    return true
  }

  if (allowedTime?.seconds && !allowedTime.seconds(candidate)) {
    return false
  }
  const testSec = current.hour * 3600 + current.minute * 60 + candidate
  if (min && testSec < toSeconds(parseTime(min))) {
    return false
  }
  if (max && testSec > toSeconds(parseTime(max))) {
    return false
  }
  return true
}

function polarToCartesian(angleDeg: number, radius: number): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: CLOCK_RADIUS + radius * Math.cos(rad),
    y: CLOCK_RADIUS + radius * Math.sin(rad),
  }
}

export function TimePicker({
  format = 'ampm',
  useSeconds = false,
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  allowedTime,
  showTitle = true,
  hint,
  readonly = false,
  elevation = false,
  actions,
  className,
  classNames,
  ref,
  ...rest
}: TimePickerProps): ReactNode {
  const locale = useLocale()
  const [rawValue, setRawValue] = useControllableState<string>({
    value,
    defaultValue: defaultValue ?? (useSeconds ? '00:00:00' : '00:00'),
    onChange: onValueChange,
  })
  const [mode, setMode] = useState<TimePickerMode>('hour')
  const [isDragging, setIsDragging] = useState<boolean>(false)
  const clockRef = useRef<HTMLDivElement | null>(null)

  const parsed = parseTime(rawValue)
  const isPM = parsed.hour >= 12
  const displayHour = format === 'ampm' ? parsed.hour % 12 || 12 : parsed.hour
  const styles = getTimePickerStyles()
  const elevationClass = formatElevation(elevation, 2)

  function commitUnit(unitMode: TimePickerMode, candidate: number, advanceMode = false): void {
    if (readonly || !isUnitAllowed(unitMode, candidate, parsed, min, max, allowedTime)) {
      return
    }
    const next: ParsedTime = { ...parsed }
    if (unitMode === 'hour') {
      next.hour = candidate
    } else if (unitMode === 'minute') {
      next.minute = candidate
    } else {
      next.second = candidate
    }
    let nextSec = toSeconds(next)
    if (min) {
      const minT = parseTime(min)
      const minSec = toSeconds(minT)
      if (nextSec < minSec) {
        next.hour = minT.hour
        next.minute = minT.minute
        next.second = minT.second
        nextSec = minSec
      }
    }
    if (max) {
      const maxT = parseTime(max)
      if (nextSec > toSeconds(maxT)) {
        next.hour = maxT.hour
        next.minute = maxT.minute
        next.second = maxT.second
      }
    }
    setRawValue(formatTimeValue(next, useSeconds))
    if (advanceMode) {
      if (unitMode === 'hour') {
        setMode('minute')
      } else if (unitMode === 'minute' && useSeconds) {
        setMode('second')
      }
    }
  }

  function handleAmPmChange(targetPM: boolean): void {
    if (readonly || format !== 'ampm') {
      return
    }
    const hour12 = parsed.hour % 12
    const nextHour = targetPM ? hour12 + 12 : hour12
    commitUnit('hour', nextHour, false)
  }

  function selectFromPointer(event: PointerEvent<HTMLDivElement>, advanceMode: boolean): void {
    const el = clockRef.current
    if (!el || readonly) {
      return
    }
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = event.clientX - cx
    const dy = event.clientY - cy
    const distance = Math.hypot(dx, dy)
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90
    if (deg < 0) {
      deg += 360
    }

    if (mode === 'hour') {
      const slot = Math.round(deg / 30) % 12
      if (format === '24hr') {
        const useInner = distance < rect.width * 0.31
        const hourValue = useInner ? (INNER_HOURS_24[slot] ?? 0) : (OUTER_HOURS_24[slot] ?? 12)
        commitUnit('hour', hourValue, advanceMode)
      } else {
        const hour12 = slot === 0 ? 12 : slot
        const hour24 = isPM ? (hour12 === 12 ? 12 : hour12 + 12) : hour12 === 12 ? 0 : hour12
        commitUnit('hour', hour24, advanceMode)
      }
      return
    }

    const value60 = Math.round(deg / 6) % 60
    commitUnit(mode, value60, advanceMode)
  }

  let handAngle = 0
  let handLength = OUTER_RADIUS
  if (mode === 'hour') {
    if (format === '24hr') {
      const isInner = parsed.hour === 0 || parsed.hour >= 13
      handLength = isInner ? INNER_RADIUS : OUTER_RADIUS
    }
    handAngle = (parsed.hour % 12) * 30
  } else if (mode === 'minute') {
    handAngle = parsed.minute * 6
  } else {
    handAngle = parsed.second * 6
  }

  return (
    <div
      {...rest}
      ref={ref}
      data-format={format}
      data-mode={mode}
      className={cn(styles.root, elevationClass, classNames?.root, className)}
    >
      {showTitle && (
        <div className={cn(styles.title, classNames?.title)}>
          <span className={styles.hint}>{hint ?? locale.timePickerHint}</span>
          <div className={styles.timeRow}>
            <div className={styles.segments}>
              <button
                type="button"
                aria-label="Select hour"
                data-active={mode === 'hour' ? '' : undefined}
                onClick={() => setMode('hour')}
                className={styles.segmentButton}
              >
                {pad2(displayHour)}
              </button>
              <span className={styles.separator}>:</span>
              <button
                type="button"
                aria-label="Select minute"
                data-active={mode === 'minute' ? '' : undefined}
                onClick={() => setMode('minute')}
                className={styles.segmentButton}
              >
                {pad2(parsed.minute)}
              </button>
              {useSeconds && (
                <>
                  <span className={styles.separator}>:</span>
                  <button
                    type="button"
                    aria-label="Select second"
                    data-active={mode === 'second' ? '' : undefined}
                    onClick={() => setMode('second')}
                    className={styles.segmentButton}
                  >
                    {pad2(parsed.second)}
                  </button>
                </>
              )}
            </div>

            {format === 'ampm' && (
              <div className={styles.ampmColumn}>
                <button
                  type="button"
                  data-active={!isPM ? '' : undefined}
                  onClick={() => handleAmPmChange(false)}
                  className={styles.ampmButton}
                >
                  AM
                </button>
                <button
                  type="button"
                  data-active={isPM ? '' : undefined}
                  onClick={() => handleAmPmChange(true)}
                  className={styles.ampmButton}
                >
                  PM
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <div className={styles.body}>
        <div
          key={mode}
          ref={clockRef}
          className={cn(
            styles.clock,
            'transition-opacity duration-300 ease-standard starting:opacity-0',
            classNames?.clock,
          )}
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest('button')) {
              return
            }
            setIsDragging(true)
            e.currentTarget.setPointerCapture?.(e.pointerId)
            selectFromPointer(e, false)
          }}
          onPointerMove={(e) => {
            if (!isDragging) {
              return
            }
            selectFromPointer(e, false)
          }}
          onPointerUp={(e) => {
            if (!isDragging) {
              return
            }
            setIsDragging(false)
            selectFromPointer(e, true)
          }}
          onPointerCancel={() => setIsDragging(false)}
        >
          <div
            className={cn(
              styles.hand,
              '[transform:translateX(-50%)_rotate(0deg)]',
              !isDragging && 'transition-[transform,height] duration-200 ease-standard',
            )}
            style={{
              height: `${handLength}px`,
              transform: `translateX(-50%) rotate(${handAngle}deg)`,
            }}
            aria-hidden="true"
          >
            <span className={styles.handThumb} />
          </div>
          <span className={styles.centerDot} aria-hidden="true" />

          {mode === 'hour' &&
            OUTER_HOURS_24.map((hourLabel, index) => {
              const angle = index * 30
              const pos = polarToCartesian(angle, OUTER_RADIUS)
              const targetHour =
                format === '24hr'
                  ? hourLabel
                  : isPM
                    ? hourLabel === 12
                      ? 12
                      : hourLabel + 12
                    : hourLabel === 12
                      ? 0
                      : hourLabel
              const disabled = !isUnitAllowed('hour', targetHour, parsed, min, max, allowedTime)
              const active = parsed.hour === targetHour
              return (
                <button
                  key={`outer-${hourLabel}`}
                  type="button"
                  disabled={disabled}
                  data-hour={targetHour}
                  data-active={active ? '' : undefined}
                  data-disabled={disabled ? '' : undefined}
                  style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
                  onClick={() => commitUnit('hour', targetHour, true)}
                  className={styles.dialButton}
                >
                  {hourLabel}
                </button>
              )
            })}

          {mode === 'hour' &&
            format === '24hr' &&
            INNER_HOURS_24.map((hourVal, index) => {
              const angle = index * 30
              const pos = polarToCartesian(angle, INNER_RADIUS)
              const disabled = !isUnitAllowed('hour', hourVal, parsed, min, max, allowedTime)
              const active = parsed.hour === hourVal
              return (
                <button
                  key={`inner-${hourVal}`}
                  type="button"
                  disabled={disabled}
                  data-hour={hourVal}
                  data-inner=""
                  data-active={active ? '' : undefined}
                  data-disabled={disabled ? '' : undefined}
                  style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
                  onClick={() => commitUnit('hour', hourVal, true)}
                  className={styles.dialButton}
                >
                  {pad2(hourVal)}
                </button>
              )
            })}

          {(mode === 'minute' || mode === 'second') &&
            MINUTE_MARKS.map((mark, index) => {
              const angle = index * 30
              const pos = polarToCartesian(angle, OUTER_RADIUS)
              const disabled = !isUnitAllowed(mode, mark, parsed, min, max, allowedTime)
              const current = mode === 'minute' ? parsed.minute : parsed.second
              const active = current === mark
              return (
                <button
                  key={`${mode}-${mark}`}
                  type="button"
                  disabled={disabled}
                  data-active={active ? '' : undefined}
                  data-disabled={disabled ? '' : undefined}
                  style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
                  onClick={() => commitUnit(mode, mark, mode === 'minute' && useSeconds)}
                  className={styles.dialButton}
                >
                  {pad2(mark)}
                </button>
              )
            })}
        </div>
      </div>

      {actions !== undefined && actions !== null && actions !== false && (
        <div className={cn(styles.actions, classNames?.actions)}>{actions}</div>
      )}
    </div>
  )
}
