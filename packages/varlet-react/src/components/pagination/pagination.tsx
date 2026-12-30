import { useState } from 'react'
import type {
  ButtonHTMLAttributes,
  ChangeEvent,
  HTMLAttributes,
  KeyboardEvent,
  ReactNode,
  Ref,
} from 'react'
import { useControllableState } from '../../hooks/use-controllable-state'
import { useRipple } from '../../hooks/use-ripple'
import { useLocale } from '../../provider/varlet-provider'
import { cn } from '../../utils/cn'
import { formatElevation } from '../../utils/style'
import { getPaginationStyles } from './pagination.styles'

export interface PaginationClassNames {
  /**
   * Custom class name for the root `<nav>` container.
   */
  root?: string
  /**
   * Custom class name for each page/prev/next button.
   */
  item?: string
  /**
   * Custom class name added to the active page button.
   */
  active?: string
  /**
   * Custom class name for ellipsis markers.
   */
  ellipsis?: string
  /**
   * Custom class name for the page-size `<select>` element.
   */
  sizeChanger?: string
  /**
   * Custom class name for the quick jumper wrapper.
   */
  jumper?: string
  /**
   * Custom class name for the total summary text.
   */
  total?: string
}

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /**
   * Controlled current page number (1-based).
   */
  current?: number
  /**
   * Initial page number when uncontrolled.
   * @default 1
   */
  defaultCurrent?: number
  /**
   * Callback fired when the current page changes.
   */
  onCurrentChange?: (current: number) => void
  /**
   * Controlled number of items per page.
   */
  size?: number
  /**
   * Initial page size when uncontrolled.
   * @default 10
   */
  defaultSize?: number
  /**
   * Callback fired when the page size changes.
   */
  onSizeChange?: (size: number) => void
  /**
   * Total number of data items.
   * @default 0
   */
  total?: number
  /**
   * Callback fired when either current page or page size changes.
   */
  onChange?: (current: number, size: number) => void
  /**
   * Maximum number of numbered pager buttons rendered between prev/next controls.
   * @default 5
   */
  maxPagerCount?: number
  /**
   * Displays a page-size selector dropdown.
   * @default false
   */
  showSizeChanger?: boolean
  /**
   * Displays a quick jump-to-page input.
   * @default false
   */
  showQuickJumper?: boolean
  /**
   * Renders a compact mobile `current / totalPages` layout.
   * @default false
   */
  simple?: boolean
  /**
   * Optional formatter displaying the total item count and active `[start, end]` range.
   */
  showTotal?: (total: number, range: readonly [number, number]) => ReactNode
  /**
   * Selectable page size options for the size changer.
   * @default [10, 20, 50, 100]
   */
  sizeOption?: readonly number[]
  /**
   * Disables all pagination controls.
   * @default false
   */
  disabled?: boolean
  /**
   * Optional elevation shadow level (`0`–`24`) applied to each non-disabled item button in normal mode.
   * @default true
   */
  elevation?: boolean | number
  /**
   * Custom class name merged onto the root `<nav>` element.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: PaginationClassNames
  /**
   * Native React 19 ref to the root `<nav>` element.
   */
  ref?: Ref<HTMLElement>
}

const DEFAULT_SIZE_OPTION: readonly number[] = [10, 20, 50, 100]

type PagerToken = number | 'prev-ellipsis' | 'next-ellipsis'

function buildPagerTokens(
  current: number,
  totalPages: number,
  maxPagerCount: number,
): PagerToken[] {
  const safeMax = Math.max(3, maxPagerCount)
  if (totalPages <= safeMax) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1)
  }

  const tokens: PagerToken[] = [1]
  const innerCount = safeMax - 2
  let start = Math.max(2, current - Math.floor(innerCount / 2))
  let end = start + innerCount - 1

  if (end >= totalPages) {
    end = totalPages - 1
    start = Math.max(2, end - innerCount + 1)
  }

  if (start > 2) {
    tokens.push('prev-ellipsis')
  }
  for (let p = start; p <= end; p += 1) {
    tokens.push(p)
  }
  if (end < totalPages - 1) {
    tokens.push('next-ellipsis')
  }
  tokens.push(totalPages)

  return tokens
}

function clampPage(page: number, totalPages: number): number {
  return Math.max(1, Math.min(totalPages, Math.floor(page)))
}

function ChevronLeftIcon(): ReactNode {
  return (
    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M10 3.5 5.5 8 10 12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronRightIcon(): ReactNode {
  return (
    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 3.5 10.5 8 6 12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MenuDownIcon({ className }: { className?: string }): ReactNode {
  return (
    <svg
      className={cn('h-4 w-4 shrink-0', className)}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4.5 6.25 8 9.75l3.5-3.5H4.5Z" />
    </svg>
  )
}

function PaginationButton({
  disabled,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>): ReactNode {
  const rippleRef = useRipple({ disabled })
  return (
    <button {...props} ref={rippleRef} type="button" disabled={disabled}>
      {children}
    </button>
  )
}

/**
 * Navigation control for splitting large datasets into pages, with full pager,
 * compact mobile `simple` mode, size changer, quick jumper, and locale labels.
 */
export function Pagination({
  current: currentProp,
  defaultCurrent = 1,
  onCurrentChange,
  size: sizeProp,
  defaultSize = 10,
  onSizeChange,
  total = 0,
  onChange,
  maxPagerCount = 5,
  showSizeChanger = false,
  showQuickJumper = false,
  simple = false,
  showTotal,
  sizeOption = DEFAULT_SIZE_OPTION,
  disabled = false,
  elevation = true,
  className,
  classNames,
  ref,
  ...rest
}: PaginationProps): ReactNode {
  const locale = useLocale()
  const [size, setSize] = useControllableState<number>({
    value: sizeProp,
    defaultValue: defaultSize,
    onChange: onSizeChange,
  })
  const [currentRaw, setCurrent] = useControllableState<number>({
    value: currentProp,
    defaultValue: defaultCurrent,
    onChange: onCurrentChange,
  })
  const [jumperText, setJumperText] = useState<string>('')
  const [simpleText, setSimpleText] = useState<string | null>(null)

  const safeSize = Math.max(1, size)
  const totalPages = Math.max(1, Math.ceil(Math.max(0, total) / safeSize))
  const current = clampPage(currentRaw, totalPages)
  const rangeStart = total === 0 ? 0 : (current - 1) * safeSize + 1
  const rangeEnd = Math.min(total, current * safeSize)

  const styles = getPaginationStyles(disabled)
  const itemElevationClass = !simple && !disabled ? formatElevation(elevation, 2) : undefined
  const isPrevDisabled = disabled || current <= 1
  const isNextDisabled = disabled || current >= totalPages

  function goToPage(nextPage: number): void {
    if (disabled) {
      return
    }
    const clamped = clampPage(nextPage, totalPages)
    if (clamped !== current) {
      setCurrent(clamped)
      onChange?.(clamped, safeSize)
    }
  }

  function handleSizeChange(event: ChangeEvent<HTMLSelectElement>): void {
    if (disabled) {
      return
    }
    const nextSize = Math.max(1, Number(event.target.value))
    const nextTotalPages = Math.max(1, Math.ceil(Math.max(0, total) / nextSize))
    const nextCurrent = clampPage(current, nextTotalPages)
    setSize(nextSize)
    if (nextCurrent !== current) {
      setCurrent(nextCurrent)
    }
    onChange?.(nextCurrent, nextSize)
  }

  function commitJump(rawValue: string): void {
    const parsed = Number.parseInt(rawValue.trim(), 10)
    if (Number.isFinite(parsed)) {
      goToPage(parsed)
    }
  }

  function handleJumperKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key === 'Enter') {
      commitJump(jumperText)
      setJumperText('')
    }
  }

  function handleSimpleKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key === 'Enter') {
      commitJump(simpleText ?? String(current))
      setSimpleText(null)
    }
  }

  const tokens = buildPagerTokens(current, totalPages, maxPagerCount)
  const sizeUnitLabel = locale.paginationItem ? `${locale.paginationItem}/` : '/ '
  const sizeLabelSuffix = `${sizeUnitLabel}${locale.paginationPage}`

  return (
    <nav
      {...rest}
      ref={ref}
      aria-label="Pagination"
      data-disabled={disabled ? '' : undefined}
      className={cn(styles.root, classNames?.root, className)}
    >
      {simple ? (
        <div className={styles.simple}>
          <PaginationButton
            aria-label="Previous page"
            disabled={isPrevDisabled}
            onClick={() => goToPage(current - 1)}
            className={cn(
              styles.item,
              styles.simpleItem,
              isPrevDisabled && styles.disabledItem,
              classNames?.item,
            )}
          >
            <ChevronLeftIcon />
          </PaginationButton>
          <input
            type="text"
            inputMode="numeric"
            aria-label="Current page"
            disabled={disabled}
            value={simpleText ?? String(current)}
            onChange={(event) => setSimpleText(event.target.value)}
            onKeyDown={handleSimpleKeyDown}
            onBlur={() => {
              if (simpleText !== null) {
                commitJump(simpleText)
                setSimpleText(null)
              }
            }}
            className={styles.simpleInput}
          />
          <span className={styles.simpleDivider}>/ {totalPages}</span>
          <PaginationButton
            aria-label="Next page"
            disabled={isNextDisabled}
            onClick={() => goToPage(current + 1)}
            className={cn(
              styles.item,
              styles.simpleItem,
              isNextDisabled && styles.disabledItem,
              classNames?.item,
            )}
          >
            <ChevronRightIcon />
          </PaginationButton>
        </div>
      ) : (
        <ul className={styles.list}>
          <li>
            <PaginationButton
              aria-label="Previous page"
              disabled={isPrevDisabled}
              onClick={() => goToPage(current - 1)}
              className={cn(
                styles.item,
                isPrevDisabled ? styles.disabledItem : itemElevationClass,
                classNames?.item,
              )}
            >
              <ChevronLeftIcon />
            </PaginationButton>
          </li>

          {tokens.map((token) => {
            if (token === 'prev-ellipsis' || token === 'next-ellipsis') {
              return (
                <li key={token} aria-hidden="true">
                  <span className={cn(styles.ellipsis, classNames?.ellipsis)}>…</span>
                </li>
              )
            }
            const isActive = token === current
            return (
              <li key={token}>
                <PaginationButton
                  disabled={disabled}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={`Page ${token}`}
                  data-active={isActive ? '' : undefined}
                  onClick={() => goToPage(token)}
                  className={cn(
                    styles.item,
                    itemElevationClass,
                    classNames?.item,
                    isActive && !disabled && styles.active,
                    disabled && (isActive ? styles.disabledActive : styles.disabledItem),
                    isActive && classNames?.active,
                  )}
                >
                  {token}
                </PaginationButton>
              </li>
            )
          })}

          <li>
            <PaginationButton
              aria-label="Next page"
              disabled={isNextDisabled}
              onClick={() => goToPage(current + 1)}
              className={cn(
                styles.item,
                isNextDisabled ? styles.disabledItem : itemElevationClass,
                classNames?.item,
              )}
            >
              <ChevronRightIcon />
            </PaginationButton>
          </li>
        </ul>
      )}

      {showSizeChanger && (
        <span className={styles.sizeChangerWrapper}>
          <select
            aria-label="Items per page"
            disabled={disabled}
            value={safeSize}
            onChange={handleSizeChange}
            className={cn(styles.sizeChanger, classNames?.sizeChanger)}
          >
            {sizeOption.map((opt) => (
              <option key={opt} value={opt}>
                {opt} {sizeLabelSuffix}
              </option>
            ))}
          </select>
          <MenuDownIcon className={styles.sizeChangerIcon} />
        </span>
      )}

      {showQuickJumper && (
        <label className={cn(styles.jumper, classNames?.jumper)}>
          <span>{locale.paginationJump}</span>
          <input
            type="text"
            inputMode="numeric"
            aria-label={locale.paginationJump}
            disabled={disabled}
            value={jumperText}
            onChange={(event) => setJumperText(event.target.value)}
            onKeyDown={handleJumperKeyDown}
            onBlur={() => {
              if (jumperText.trim() !== '') {
                commitJump(jumperText)
                setJumperText('')
              }
            }}
            className={styles.jumperInput}
          />
          <span>{locale.paginationPage}</span>
        </label>
      )}

      {showTotal && (
        <span className={cn(styles.total, classNames?.total)}>
          {showTotal(total, [rangeStart, rangeEnd])}
        </span>
      )}
    </nav>
  )
}
