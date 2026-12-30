import { createContext, useContext, useImperativeHandle, useRef, useState } from 'react'
import type { HTMLAttributes, PointerEvent, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import {
  getIndexAnchorStyles,
  getIndexBarListItemStyles,
  getIndexBarRootStyles,
} from './index-bar.styles'

export type IndexBarValue = string | number

export interface IndexBarHandle {
  /** Scrolls the container smoothly to the specified anchor index. */
  scrollTo: (index: IndexBarValue) => void
}

export interface IndexBarProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'onClick'
> {
  /**
   * Keeps the current section header sticky while scrolling.
   * @default true
   */
  sticky?: boolean
  /**
   * Uses native CSS `position: sticky` instead of JS-managed `position: fixed` for sticky headers.
   * @default false
   */
  stickyCssMode?: boolean
  /**
   * Top offset for sticky section headers (in px or CSS unit).
   * @default 0
   */
  stickyOffsetTop?: number | string
  /**
   * Hides the right-side index anchor rail.
   * @default false
   */
  hideList?: boolean
  /**
   * Custom highlight color applied to the active anchor item and header.
   */
  highlightColor?: string
  /**
   * Base `z-index` for sticky headers and the anchor rail (`zIndex + 2`).
   * @default 1
   */
  zIndex?: number
  /**
   * Smooth scroll animation duration in milliseconds when jumping to an anchor.
   * @default 0
   */
  duration?: number
  /**
   * Custom positioning for the right-side index rail.
   * Use `'absolute'` when embedding `IndexBar` inside a local scroll box.
   * @default 'fixed'
   */
  listPosition?: 'fixed' | 'absolute'
  /**
   * Custom renderer for each index label in the right-side rail.
   */
  renderAnchorName?: (index: IndexBarValue) => ReactNode
  /**
   * Callback fired when the active anchor changes during scrolling or scrubbing.
   */
  onChange?: (value: IndexBarValue) => void
  /**
   * Callback fired when an anchor in the right-side rail is clicked or selected.
   */
  onClick?: (value: IndexBarValue) => void
  /**
   * `IndexAnchor` section elements.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Native React 19 ref exposing `{ scrollTo }`.
   */
  ref?: Ref<IndexBarHandle>
}

export interface IndexAnchorProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  /**
   * Unique index identifier shown in the rail and default header.
   */
  index: IndexBarValue
  /**
   * Custom header content rendered inside the section anchor bar.
   * Falls back to `index`.
   */
  children?: ReactNode
  /**
   * Custom class name merged onto the anchor header element.
   */
  className?: string
  /**
   * Native React 19 ref to the anchor root `<div>` element.
   */
  ref?: Ref<HTMLDivElement>
}

interface AnchorEntry {
  index: IndexBarValue
  element: HTMLDivElement
  header: HTMLDivElement | null
}

interface IndexBarContextValue {
  active: IndexBarValue | undefined
  sticky: boolean
  stickyCssMode: boolean
  stickyOffsetTop: string
  zIndex: number
  highlightColor: string | undefined
  registerAnchor: (
    index: IndexBarValue,
    element: HTMLDivElement | null,
    header: HTMLDivElement | null,
  ) => void
}

const IndexBarContext = createContext<IndexBarContextValue | null>(null)

function getPxOffset(value: number | string): number {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0
  }
  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) ? parsed : 0
}

function getParentScroller(el: HTMLElement): HTMLElement | Window {
  let node = el.parentElement
  while (node) {
    const { overflowY } = window.getComputedStyle(node)
    if (/(auto|scroll|overlay)/.test(overflowY) && node.scrollHeight >= node.clientHeight) {
      return node
    }
    node = node.parentElement
  }
  return window
}

function getScrollTop(scroller: HTMLElement | Window): number {
  if (scroller === window) {
    return window.scrollY || document.documentElement.scrollTop || 0
  }
  return (scroller as HTMLElement).scrollTop
}

function scrollElementTo(scroller: HTMLElement | Window, top: number, duration: number): void {
  const targetTop = Math.max(0, top)
  if (duration <= 0) {
    if (scroller === window) {
      window.scrollTo({ top: targetTop })
    } else {
      ;(scroller as HTMLElement).scrollTop = targetTop
    }
    return
  }

  const startTop = getScrollTop(scroller)
  const delta = targetTop - startTop
  if (delta === 0) {
    return
  }

  const startTime = performance.now()
  const step = (now: number): void => {
    const progress = Math.min(1, (now - startTime) / duration)
    const eased =
      progress < 0.5 ? 4 * progress * progress * progress : 1 - (-2 * progress + 2) ** 3 / 2
    const nextTop = startTop + delta * eased
    if (scroller === window) {
      window.scrollTo({ top: nextTop })
    } else {
      ;(scroller as HTMLElement).scrollTop = nextTop
    }
    if (progress < 1) {
      window.requestAnimationFrame(step)
    }
  }
  window.requestAnimationFrame(step)
}

function sortAnchorsByDomOrder(entries: AnchorEntry[]): AnchorEntry[] {
  return [...entries].sort((a, b) => {
    if (a.element === b.element) {
      return 0
    }
    const pos = a.element.compareDocumentPosition(b.element)
    if (pos & Node.DOCUMENT_POSITION_FOLLOWING) {
      return -1
    }
    if (pos & Node.DOCUMENT_POSITION_PRECEDING) {
      return 1
    }
    return 0
  })
}

/**
 * Alphabet or section anchor jump list with sticky headers and pointer drag scrubbing.
 */
export function IndexBar({
  sticky = true,
  stickyCssMode = false,
  stickyOffsetTop = 0,
  hideList = false,
  highlightColor,
  zIndex = 1,
  duration = 0,
  listPosition = 'fixed',
  renderAnchorName,
  onChange,
  onClick,
  children,
  className,
  ref,
  ...rest
}: IndexBarProps): ReactNode {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const railRef = useRef<HTMLUListElement | null>(null)
  const anchorMapRef = useRef<
    Map<IndexBarValue, { element: HTMLDivElement; header: HTMLDivElement | null }>
  >(new Map())
  const isScrubbingRef = useRef(false)
  const scrubbingIndexRef = useRef<IndexBarValue | undefined>(undefined)

  const [anchorList, setAnchorList] = useState<IndexBarValue[]>([])
  const [active, setActive] = useState<IndexBarValue | undefined>(undefined)

  const offsetTopCss = toSizeUnit(stickyOffsetTop) ?? '0px'
  const offsetTopPx = getPxOffset(stickyOffsetTop)
  const styles = getIndexBarRootStyles()

  const syncAnchorList = (): void => {
    const entries: AnchorEntry[] = []
    anchorMapRef.current.forEach(({ element, header }, index) => {
      entries.push({ index, element, header })
    })
    const sorted = sortAnchorsByDomOrder(entries)
    const nextNames = sorted.map((item) => item.index)
    setAnchorList((prev) => {
      if (prev.length === nextNames.length && prev.every((v, i) => v === nextNames[i])) {
        return prev
      }
      return nextNames
    })
    setActive((prev) => {
      if (prev !== undefined && anchorMapRef.current.has(prev)) {
        return prev
      }
      return nextNames[0]
    })
  }

  const registerAnchor = (
    index: IndexBarValue,
    element: HTMLDivElement | null,
    header: HTMLDivElement | null,
  ): void => {
    if (element) {
      anchorMapRef.current.set(index, { element, header })
    } else {
      anchorMapRef.current.delete(index)
    }
    syncAnchorList()
  }

  const getOrderedEntries = (): AnchorEntry[] => {
    const entries: AnchorEntry[] = []
    anchorMapRef.current.forEach(({ element, header }, index) => {
      entries.push({ index, element, header })
    })
    return sortAnchorsByDomOrder(entries)
  }

  const clearFixedStyles = (entry: AnchorEntry): void => {
    entry.element.style.minHeight = ''
    if (entry.header) {
      entry.header.style.position = ''
      entry.header.style.top = sticky ? offsetTopCss : ''
      entry.header.style.left = ''
      entry.header.style.width = ''
      delete entry.header.dataset.stickyFixed
    }
  }

  const updateFixedHeaders = (entries: AnchorEntry[], scrollerTop: number): void => {
    if (!sticky || stickyCssMode) {
      for (const entry of entries) {
        clearFixedStyles(entry)
      }
      return
    }

    for (let i = 0; i < entries.length; i += 1) {
      const entry = entries[i]
      const headerEl = entry.header
      if (!headerEl) {
        continue
      }

      const rect = entry.element.getBoundingClientRect()
      const relTop = rect.top - scrollerTop
      const nextEntry = entries[i + 1]
      const nextRelTop = nextEntry
        ? nextEntry.element.getBoundingClientRect().top - scrollerTop
        : Infinity

      if (relTop <= offsetTopPx && nextRelTop > offsetTopPx) {
        const headerHeight = headerEl.getBoundingClientRect().height || headerEl.offsetHeight
        const pushTop =
          nextRelTop - headerHeight < offsetTopPx ? nextRelTop - headerHeight : offsetTopPx

        if (headerHeight > 0) {
          entry.element.style.minHeight = `${headerHeight}px`
        }
        headerEl.style.position = 'fixed'
        headerEl.style.top = `${scrollerTop + pushTop}px`
        headerEl.style.left = `${rect.left}px`
        headerEl.style.width = `${rect.width}px`
        headerEl.style.zIndex = `${zIndex}`
        headerEl.dataset.stickyFixed = ''
      } else {
        clearFixedStyles(entry)
      }
    }
  }

  const scrollTo = (index: IndexBarValue, emitClick = false): void => {
    if (emitClick) {
      onClick?.(index)
    }

    const targetEntry = anchorMapRef.current.get(index)
    const rootEl = rootRef.current
    if (!targetEntry || !rootEl) {
      return
    }

    if (active !== index) {
      setActive(index)
      onChange?.(index)
    }

    const scroller = getParentScroller(rootEl)
    const scrollerTop =
      scroller === window ? 0 : (scroller as HTMLElement).getBoundingClientRect().top
    const currentScroll = getScrollTop(scroller)
    const targetTop =
      targetEntry.element.getBoundingClientRect().top - scrollerTop + currentScroll - offsetTopPx

    scrollElementTo(scroller, targetTop, duration)
  }

  useImperativeHandle(ref, () => ({
    scrollTo: (index: IndexBarValue) => scrollTo(index, false),
  }))

  const setRootRef = (node: HTMLDivElement | null): (() => void) => {
    rootRef.current = node
    if (!node) {
      return () => {}
    }

    const scroller = getParentScroller(node)
    const handleScroll = (): void => {
      const entries = getOrderedEntries()
      if (entries.length === 0) {
        return
      }

      const scrollerTop =
        scroller === window ? 0 : (scroller as HTMLElement).getBoundingClientRect().top

      updateFixedHeaders(entries, scrollerTop)

      if (isScrubbingRef.current) {
        return
      }

      let nextActive: IndexBarValue = entries[0].index

      for (const entry of entries) {
        const relTop = entry.element.getBoundingClientRect().top - scrollerTop
        if (relTop <= offsetTopPx + 1) {
          nextActive = entry.index
        } else {
          break
        }
      }

      if (nextActive !== active) {
        setActive(nextActive)
        onChange?.(nextActive)
      }
    }

    const handleResize = (): void => {
      const entries = getOrderedEntries()
      const scrollerTop =
        scroller === window ? 0 : (scroller as HTMLElement).getBoundingClientRect().top
      updateFixedHeaders(entries, scrollerTop)
    }

    scroller.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)
    return () => {
      scroller.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      for (const entry of getOrderedEntries()) {
        clearFixedStyles(entry)
      }
      rootRef.current = null
    }
  }

  const pickIndexByClientY = (clientY: number): IndexBarValue | undefined => {
    const rail = railRef.current
    if (!rail) {
      return undefined
    }
    const items = rail.querySelectorAll<HTMLLIElement>('[data-index-item]')
    if (items.length === 0) {
      return undefined
    }

    let matched: IndexBarValue | undefined
    let nearestDist = Infinity

    items.forEach((item, idx) => {
      const rect = item.getBoundingClientRect()
      const centerY = rect.top + rect.height / 2
      const dist = Math.abs(clientY - centerY)
      if (clientY >= rect.top && clientY <= rect.bottom) {
        matched = anchorList[idx]
        nearestDist = 0
      } else if (dist < nearestDist) {
        nearestDist = dist
        matched = anchorList[idx]
      }
    })

    return matched
  }

  const handleRailPointerDown = (event: PointerEvent<HTMLUListElement>): void => {
    isScrubbingRef.current = true
    event.currentTarget.setPointerCapture?.(event.pointerId)
    const picked = pickIndexByClientY(event.clientY)
    if (picked !== undefined) {
      scrubbingIndexRef.current = picked
      scrollTo(picked, true)
    }
  }

  const handleRailPointerMove = (event: PointerEvent<HTMLUListElement>): void => {
    if (!isScrubbingRef.current) {
      return
    }
    const picked = pickIndexByClientY(event.clientY)
    if (picked !== undefined && picked !== scrubbingIndexRef.current) {
      scrubbingIndexRef.current = picked
      scrollTo(picked, false)
    }
  }

  const handleRailPointerEnd = (event: PointerEvent<HTMLUListElement>): void => {
    if (!isScrubbingRef.current) {
      return
    }
    isScrubbingRef.current = false
    scrubbingIndexRef.current = undefined
    event.currentTarget.releasePointerCapture?.(event.pointerId)
  }

  return (
    <IndexBarContext
      value={{
        active,
        sticky,
        stickyCssMode,
        stickyOffsetTop: offsetTopCss,
        zIndex,
        highlightColor,
        registerAnchor,
      }}
    >
      <div
        {...rest}
        ref={setRootRef}
        data-sticky-mode={sticky ? (stickyCssMode ? 'css' : 'fixed') : undefined}
        className={cn(styles.root, className)}
      >
        {children}

        {!hideList && anchorList.length > 0 && (
          <ul
            ref={railRef}
            aria-label="Index bar"
            data-index-rail=""
            style={{ zIndex: zIndex + 2 }}
            className={cn(styles.list, listPosition === 'absolute' ? 'absolute' : 'fixed')}
            onPointerDown={handleRailPointerDown}
            onPointerMove={handleRailPointerMove}
            onPointerUp={handleRailPointerEnd}
            onPointerCancel={handleRailPointerEnd}
          >
            {anchorList.map((index) => {
              const isActive = active === index
              return (
                <li
                  key={String(index)}
                  data-index-item={String(index)}
                  data-active={isActive ? '' : undefined}
                  aria-current={isActive ? 'true' : undefined}
                  style={
                    isActive && highlightColor
                      ? { backgroundColor: highlightColor, color: 'var(--color-on-primary)' }
                      : undefined
                  }
                  className={getIndexBarListItemStyles(isActive)}
                >
                  {renderAnchorName ? renderAnchorName(index) : index}
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </IndexBarContext>
  )
}

/**
 * Sticky section anchor header registered inside an `<IndexBar>`.
 */
export function IndexAnchor({
  index,
  children,
  className,
  style,
  ref,
  ...rest
}: IndexAnchorProps): ReactNode {
  const ctx = useContext(IndexBarContext)
  const anchorElRef = useRef<HTMLDivElement | null>(null)
  const headerElRef = useRef<HTMLDivElement | null>(null)
  const isActive = ctx?.active === index
  const sticky = ctx?.sticky ?? true
  const stickyCssMode = ctx?.stickyCssMode ?? false
  const styles = getIndexAnchorStyles({ sticky, stickyCssMode, active: isActive })

  const setAnchorRef = (node: HTMLDivElement | null): (() => void) => {
    anchorElRef.current = node
    ctx?.registerAnchor(index, node, headerElRef.current)
    let cleanupUserRef: (() => void) | void

    if (typeof ref === 'function') {
      cleanupUserRef = ref(node)
    } else if (ref != null) {
      ref.current = node
    }

    return () => {
      anchorElRef.current = null
      ctx?.registerAnchor(index, null, null)
      if (typeof cleanupUserRef === 'function') {
        cleanupUserRef()
      } else if (ref != null && typeof ref !== 'function') {
        ref.current = null
      }
    }
  }

  const setHeaderRef = (node: HTMLDivElement | null): (() => void) => {
    headerElRef.current = node
    if (anchorElRef.current) {
      ctx?.registerAnchor(index, anchorElRef.current, node)
    }
    return () => {
      headerElRef.current = null
    }
  }

  return (
    <div {...rest} ref={setAnchorRef} data-index-anchor={String(index)} className={styles.anchor}>
      <div
        ref={setHeaderRef}
        data-active={isActive ? '' : undefined}
        data-sticky-mode={sticky ? (stickyCssMode ? 'css' : 'fixed') : undefined}
        style={{
          top: sticky ? (ctx?.stickyOffsetTop ?? '0px') : undefined,
          zIndex: ctx?.zIndex ?? 1,
          color: isActive && ctx?.highlightColor ? ctx.highlightColor : undefined,
          ...style,
        }}
        className={cn(styles.anchorHeader, className)}
      >
        {children ?? index}
      </div>
    </div>
  )
}
