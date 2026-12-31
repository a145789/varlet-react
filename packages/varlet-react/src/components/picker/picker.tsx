import { useRef, useState } from 'react'
import type { HTMLAttributes, PointerEvent, ReactNode, Ref, WheelEvent } from 'react'
import { useLocale } from '../../provider/varlet-context'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/elevation'
import { getPickerStyles } from './picker.styles'

export type PickerValue = string | number

export interface PickerColumnOption {
  /**
   * Display label rendered in the wheel column.
   */
  text: ReactNode
  /**
   * Option value returned on selection. Falls back to `text` when string or number.
   */
  value?: PickerValue
  /**
   * Nested child options used when `cascade` is `true`.
   */
  children?: readonly PickerColumnOption[]
  /**
   * Disables selecting this option.
   * @default false
   */
  disabled?: boolean
}

export type PickerColumn = readonly PickerColumnOption[]

export interface PickerClassNames {
  /** Custom class name for the root container. */
  root?: string
  /** Custom class name for the top toolbar. */
  toolbar?: string
  /** Custom class name for the columns viewport. */
  columns?: string
  /** Custom class name for each wheel option row. */
  option?: string
}

export interface PickerProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'title' | 'className' | 'children'
> {
  /**
   * Multi-column option arrays (`PickerColumn[]`), or tree options (`PickerColumnOption[]`) when `cascade` is `true`.
   */
  columns?: readonly PickerColumn[] | readonly PickerColumnOption[]
  /**
   * Enables cascading multi-column mode using nested `children` arrays.
   * @default false
   */
  cascade?: boolean
  /**
   * Maximum number of columns rendered in cascade mode.
   */
  columnsCount?: number
  /**
   * Controlled array of selected values, one per column.
   */
  value?: PickerValue[]
  /**
   * Initial selected values when uncontrolled.
   */
  defaultValue?: PickerValue[]
  /**
   * Callback fired whenever the selected values, indexes, or options change.
   */
  onValueChange?: (values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => void
  /**
   * Callback fired when the confirm button is clicked.
   */
  onConfirm?: (values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => void
  /**
   * Callback fired when the cancel button is clicked.
   */
  onCancel?: (values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => void
  /**
   * Title shown in the toolbar. Defaults to the active locale's `pickerTitle`.
   */
  title?: ReactNode
  /**
   * Confirm button label. Defaults to the active locale's `pickerConfirmButtonText`.
   */
  confirmButtonText?: ReactNode
  /**
   * Cancel button label. Defaults to the active locale's `pickerCancelButtonText`.
   */
  cancelButtonText?: ReactNode
  /**
   * Custom CSS text color applied to the confirm button.
   */
  confirmButtonTextColor?: string
  /**
   * Custom CSS text color applied to the cancel button.
   */
  cancelButtonTextColor?: string
  /**
   * Whether to show the top toolbar with cancel/title/confirm controls.
   * @default true
   */
  toolbar?: boolean
  /**
   * Row height in pixels for each wheel option.
   * @default 44
   */
  optionHeight?: number
  /**
   * Number of visible rows in each wheel column (odd numbers center cleanly).
   * @default 5
   */
  visibleOptionCount?: number
  /**
   * Elevation shadow level (`0–24`) or boolean.
   */
  elevation?: boolean | number | string
  /**
   * Custom class name merged onto the root element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: PickerClassNames
  /**
   * Native React 19 ref to the root container element.
   */
  ref?: Ref<HTMLDivElement>
}

function getOptionValue(option: PickerColumnOption, fallbackIndex: number): PickerValue {
  if (option.value !== undefined) {
    return option.value
  }
  if (typeof option.text === 'string' || typeof option.text === 'number') {
    return option.text
  }
  return fallbackIndex
}

function findNearestEnabledIndex(
  options: readonly PickerColumnOption[],
  target: number,
  preferredDirection: -1 | 1 = 1,
): number {
  if (options.length === 0) {
    return 0
  }
  const clamped = Math.min(options.length - 1, Math.max(0, Math.round(target)))
  if (!options[clamped]?.disabled) {
    return clamped
  }
  for (let offset = 1; offset < options.length; offset += 1) {
    const first = preferredDirection === -1 ? clamped - offset : clamped + offset
    if (first >= 0 && first < options.length && !options[first]?.disabled) {
      return first
    }
    const second = preferredDirection === -1 ? clamped + offset : clamped - offset
    if (second >= 0 && second < options.length && !options[second]?.disabled) {
      return second
    }
  }
  return clamped
}

function isMultiColumnArray(
  columns: readonly PickerColumn[] | readonly PickerColumnOption[],
): columns is readonly PickerColumn[] {
  return columns.length > 0 && Array.isArray(columns[0])
}

interface ResolvedSelection {
  resolvedColumns: PickerColumn[]
  indexes: number[]
  values: PickerValue[]
  options: PickerColumnOption[]
}

function resolvePickerState(
  columns: readonly PickerColumn[] | readonly PickerColumnOption[],
  cascade: boolean,
  columnsCount: number | undefined,
  desiredIndexes: number[],
  desiredValues: PickerValue[] | undefined,
): ResolvedSelection {
  const resolvedColumns: PickerColumn[] = []
  const indexes: number[] = []
  const values: PickerValue[] = []
  const options: PickerColumnOption[] = []

  if (cascade) {
    let currentOptions = (columns as readonly PickerColumnOption[]) ?? []
    let depth = 0
    while (currentOptions.length > 0 && (columnsCount === undefined || depth < columnsCount)) {
      resolvedColumns.push(currentOptions)
      let idx = desiredIndexes[depth] ?? 0
      if (desiredValues && desiredValues[depth] !== undefined) {
        const matched = currentOptions.findIndex(
          (opt, i) => getOptionValue(opt, i) === desiredValues[depth],
        )
        if (matched >= 0) {
          idx = matched
        }
      }
      const safeIdx = findNearestEnabledIndex(currentOptions, idx)
      indexes.push(safeIdx)
      const picked = currentOptions[safeIdx]
      values.push(picked ? getOptionValue(picked, safeIdx) : '')
      if (picked) {
        options.push(picked)
      }
      currentOptions = picked?.children ?? []
      depth += 1
    }
  } else {
    const multi: readonly PickerColumn[] = isMultiColumnArray(columns)
      ? columns
      : columns.length > 0
        ? [columns as readonly PickerColumnOption[]]
        : []
    const limited = columnsCount !== undefined ? multi.slice(0, columnsCount) : multi
    for (let depth = 0; depth < limited.length; depth += 1) {
      const col = limited[depth] ?? []
      resolvedColumns.push(col)
      let idx = desiredIndexes[depth] ?? 0
      if (desiredValues && desiredValues[depth] !== undefined) {
        const matched = col.findIndex((opt, i) => getOptionValue(opt, i) === desiredValues[depth])
        if (matched >= 0) {
          idx = matched
        }
      }
      const safeIdx = findNearestEnabledIndex(col, idx)
      indexes.push(safeIdx)
      const picked = col[safeIdx]
      values.push(picked ? getOptionValue(picked, safeIdx) : '')
      if (picked) {
        options.push(picked)
      }
    }
  }

  return { resolvedColumns, indexes, values, options }
}

interface WheelColumnProps {
  options: PickerColumn
  selectedIndex: number
  optionHeight: number
  visibleOptionCount: number
  optionClassName?: string
  onSelectIndex: (index: number) => void
}

function WheelColumn({
  options,
  selectedIndex,
  optionHeight,
  visibleOptionCount,
  optionClassName,
  onSelectIndex,
}: WheelColumnProps): ReactNode {
  const styles = getPickerStyles()
  const [dragOffset, setDragOffset] = useState<number>(0)
  const [isDragging, setIsDragging] = useState<boolean>(false)
  const startYRef = useRef<number>(0)
  const startOffsetRef = useRef<number>(0)
  const movedRef = useRef<boolean>(false)
  const capturedRef = useRef<boolean>(false)
  const activePointerRef = useRef<number | null>(null)

  const halfCount = (visibleOptionCount - 1) / 2
  const baseOffset = (halfCount - selectedIndex) * optionHeight
  const translateY = baseOffset + dragOffset

  function handlePointerDown(event: PointerEvent<HTMLDivElement>): void {
    activePointerRef.current = event.pointerId
    startYRef.current = event.clientY
    startOffsetRef.current = 0
    movedRef.current = false
    capturedRef.current = false
    setIsDragging(true)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>): void {
    if (!isDragging || activePointerRef.current !== event.pointerId) {
      return
    }
    const deltaY = event.clientY - startYRef.current
    if (Math.abs(deltaY) > 4) {
      movedRef.current = true
      if (!capturedRef.current) {
        capturedRef.current = true
        event.currentTarget.setPointerCapture?.(event.pointerId)
      }
    }
    const minOffset = (halfCount - (options.length - 1)) * optionHeight - baseOffset
    const maxOffset = halfCount * optionHeight - baseOffset
    const clamped = Math.min(maxOffset + optionHeight, Math.max(minOffset - optionHeight, deltaY))
    startOffsetRef.current = clamped
    setDragOffset(clamped)
  }

  function finishDrag(pointerId: number, currentTarget?: HTMLDivElement): void {
    if (activePointerRef.current !== pointerId) {
      return
    }
    const wasCaptured = capturedRef.current
    activePointerRef.current = null
    capturedRef.current = false
    if (wasCaptured) {
      currentTarget?.releasePointerCapture?.(pointerId)
    }
    setIsDragging(false)
    const offset = startOffsetRef.current
    startOffsetRef.current = 0
    setDragOffset(0)

    if (movedRef.current && options.length > 0) {
      const nextRaw = selectedIndex - offset / optionHeight
      const direction: -1 | 1 = offset > 0 ? -1 : 1
      const nextIdx = findNearestEnabledIndex(options, nextRaw, direction)
      if (nextIdx !== selectedIndex) {
        onSelectIndex(nextIdx)
      }
    }
  }

  function handleWheel(event: WheelEvent<HTMLDivElement>): void {
    if (options.length === 0) {
      return
    }
    event.preventDefault()
    const direction: -1 | 1 = event.deltaY > 0 ? 1 : -1
    const nextIdx = findNearestEnabledIndex(options, selectedIndex + direction, direction)
    if (nextIdx !== selectedIndex) {
      onSelectIndex(nextIdx)
    }
  }

  return (
    <div
      role="listbox"
      className={styles.column}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => finishDrag(e.pointerId, e.currentTarget)}
      onPointerCancel={(e) => finishDrag(e.pointerId, e.currentTarget)}
      onWheel={handleWheel}
    >
      <div
        className={cn(
          styles.columnList,
          '[transform:translate3d(0,0,0)]',
          !isDragging && 'transition-transform duration-250 ease-standard',
        )}
        style={{ transform: `translate3d(0, ${translateY}px, 0)` }}
      >
        {options.map((option, index) => {
          const isActive = index === selectedIndex
          const optionKey =
            option.value !== undefined
              ? `${String(option.value)}-${index}`
              : `${typeof option.text === 'string' || typeof option.text === 'number' ? option.text : index}-${index}`
          return (
            <button
              key={optionKey}
              type="button"
              role="option"
              disabled={option.disabled}
              aria-selected={isActive}
              data-active={isActive ? '' : undefined}
              data-disabled={option.disabled ? '' : undefined}
              style={{ height: `${optionHeight}px` }}
              onClick={() => {
                if (movedRef.current || option.disabled) {
                  return
                }
                onSelectIndex(index)
              }}
              className={cn(styles.option, optionClassName)}
            >
              {option.text}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function Picker({
  columns = [],
  cascade = false,
  columnsCount,
  value,
  defaultValue,
  onValueChange,
  onConfirm,
  onCancel,
  title,
  confirmButtonText,
  cancelButtonText,
  confirmButtonTextColor,
  cancelButtonTextColor,
  toolbar = true,
  optionHeight = 44,
  visibleOptionCount = 5,
  elevation,
  className,
  classNames,
  ref,
  ...rest
}: PickerProps): ReactNode {
  const locale = useLocale()
  const [uncontrolledIndexes, setUncontrolledIndexes] = useState<number[]>(() => {
    const initial = resolvePickerState(columns, cascade, columnsCount, [], defaultValue)
    return initial.indexes
  })

  const resolved = resolvePickerState(
    columns,
    cascade,
    columnsCount,
    value ? [] : uncontrolledIndexes,
    value,
  )

  const styles = getPickerStyles()
  const elevationClass = formatElevation(elevation, 2)
  const viewportHeight = optionHeight * visibleOptionCount
  const maskHeight = (viewportHeight - optionHeight) / 2

  function handleColumnSelect(columnIndex: number, nextOptionIndex: number): void {
    const nextDraftIndexes = [...resolved.indexes]
    nextDraftIndexes[columnIndex] = nextOptionIndex
    if (cascade) {
      for (let i = columnIndex + 1; i < nextDraftIndexes.length; i += 1) {
        nextDraftIndexes[i] = 0
      }
    }

    const nextResolved = resolvePickerState(
      columns,
      cascade,
      columnsCount,
      nextDraftIndexes,
      undefined,
    )

    if (value === undefined) {
      setUncontrolledIndexes(nextResolved.indexes)
    }

    onValueChange?.(nextResolved.values, nextResolved.indexes, nextResolved.options)
  }

  function handleConfirm(): void {
    onConfirm?.(resolved.values, resolved.indexes, resolved.options)
  }

  function handleCancel(): void {
    onCancel?.(resolved.values, resolved.indexes, resolved.options)
  }

  return (
    <div
      {...rest}
      ref={ref}
      className={cn(styles.root, elevationClass, classNames?.root, className)}
    >
      {toolbar && (
        <div className={cn(styles.toolbar, classNames?.toolbar)}>
          <button
            type="button"
            onClick={handleCancel}
            style={
              cancelButtonTextColor !== undefined ? { color: cancelButtonTextColor } : undefined
            }
            className={styles.cancelButton}
          >
            {cancelButtonText ?? locale.pickerCancelButtonText}
          </button>
          <div className={styles.title}>{title ?? locale.pickerTitle}</div>
          <button
            type="button"
            onClick={handleConfirm}
            style={
              confirmButtonTextColor !== undefined ? { color: confirmButtonTextColor } : undefined
            }
            className={styles.confirmButton}
          >
            {confirmButtonText ?? locale.pickerConfirmButtonText}
          </button>
        </div>
      )}

      <div
        className={cn(styles.columns, classNames?.columns)}
        style={{ height: `${viewportHeight}px` }}
      >
        <div className={styles.maskTop} style={{ height: `${maskHeight}px` }} aria-hidden="true" />
        <div
          className={styles.pickedBand}
          style={{ height: `${optionHeight}px` }}
          aria-hidden="true"
        />
        {resolved.resolvedColumns.map((colOptions, colIndex) => (
          <WheelColumn
            key={colIndex}
            options={colOptions}
            selectedIndex={resolved.indexes[colIndex] ?? 0}
            optionHeight={optionHeight}
            visibleOptionCount={visibleOptionCount}
            optionClassName={classNames?.option}
            onSelectIndex={(idx) => handleColumnSelect(colIndex, idx)}
          />
        ))}
        <div
          className={styles.maskBottom}
          style={{ height: `${maskHeight}px` }}
          aria-hidden="true"
        />
      </div>
    </div>
  )
}
