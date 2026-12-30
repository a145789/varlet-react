import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { cn } from '../../utils/cn'
import { toSizeUnit } from '../../utils/style'
import { getCodeStyles } from './code.styles'

/**
 * Function that converts raw source code into syntax-highlighted React nodes.
 */
export type CodeHighlighter = (code: string, language?: string, theme?: string) => ReactNode

export interface HighlighterContextValue {
  /**
   * Syntax highlighter function provided by `<HighlighterProvider>`.
   */
  highlight?: CodeHighlighter
  /**
   * Default syntax theme name provided by `<HighlighterProvider>`.
   */
  theme?: string
}

export interface HighlighterProviderProps {
  /**
   * Custom highlighter function applied to descendant `<Code />` components.
   */
  highlight: CodeHighlighter
  /**
   * Default theme name passed to the highlighter when `<Code />` omits `theme`.
   */
  theme?: string
  /**
   * Descendant elements that inherit this highlighter configuration.
   */
  children?: ReactNode
}

const HighlighterContext = createContext<HighlighterContextValue>({})

/**
 * Zero-dependency context provider enabling consumers to plug in Shiki, Prism,
 * Highlight.js, or any custom syntax highlighter without bundling it into `varlet-react`.
 */
export function HighlighterProvider({
  highlight,
  theme,
  children,
}: HighlighterProviderProps): ReactNode {
  return <HighlighterContext value={{ highlight, theme }}>{children}</HighlighterContext>
}

/**
 * Reads the nearest `<HighlighterProvider>` configuration.
 */
export function useHighlighter(): HighlighterContextValue {
  return useContext(HighlighterContext)
}

export interface CodeClassNames {
  /**
   * Custom class name for the outer container.
   */
  root?: string
  /**
   * Custom class name for the optional header bar.
   */
  header?: string
  /**
   * Custom class name for the language badge.
   */
  language?: string
  /**
   * Custom class name for the copy button.
   */
  copyButton?: string
  /**
   * Custom class name for the `<pre>` element.
   */
  pre?: string
  /**
   * Custom class name for the `<code>` element.
   */
  code?: string
  /**
   * Custom class name for the line numbers column.
   */
  lineNumbers?: string
  /**
   * Custom class name for each line number item.
   */
  lineNumber?: string
}

export interface CodeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onCopy'> {
  /**
   * Source code string to display. Falls back to `children` if omitted.
   */
  code?: string
  /**
   * Optional language label shown as a badge in the header.
   */
  language?: string
  /**
   * Optional syntax highlighting theme name passed to `highlight` (overrides `<HighlighterProvider>` theme).
   */
  theme?: string
  /**
   * Custom syntax highlighter function (overrides `<HighlighterProvider>` highlighter).
   */
  highlight?: CodeHighlighter
  /**
   * Displays line numbers along the left edge.
   * @default false
   */
  showLineNumbers?: boolean
  /**
   * Displays a copy-to-clipboard button in the header.
   * @default true
   */
  copyable?: boolean
  /**
   * Maximum height of the scrollable code viewport (number treated as pixels).
   */
  maxHeight?: string | number
  /**
   * Wraps long lines instead of enabling horizontal scrolling.
   * @default false
   */
  wordWrap?: boolean
  /**
   * Trims leading and trailing whitespace/newlines from the displayed code.
   * @default true
   */
  trim?: boolean
  /**
   * Extra content rendered on the right side of the header beside the copy button.
   */
  headerExtra?: ReactNode
  /**
   * Callback fired with the copied code text after a successful copy click.
   */
  onCopy?: (code: string) => void
  /**
   * Custom class name merged onto the root container.
   */
  className?: string
  /**
   * Slot-level class name overrides.
   */
  classNames?: CodeClassNames
  /**
   * Alternative way to pass a plain code string as children.
   */
  children?: string
  /**
   * Native React 19 ref to the root container element.
   */
  ref?: Ref<HTMLDivElement>
}

function CopyIcon(): ReactNode {
  return (
    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10.5 5.5V4A1.5 1.5 0 0 0 9 2.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  )
}

function CheckIcon(): ReactNode {
  return (
    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8.5 6.5 11.5 12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to legacy textarea fallback.
    }
  }

  if (typeof document === 'undefined') {
    return false
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand?.('copy') ?? false
    textarea.remove()
    return ok
  } catch {
    return false
  }
}

/**
 * MD3 code block display featuring an optional language badge, line numbers,
 * word wrapping, max-height scrolling, clipboard copy button, and pluggable syntax highlighting.
 */
export function Code({
  code: codeProp,
  language,
  theme,
  highlight,
  showLineNumbers = false,
  copyable = true,
  maxHeight,
  wordWrap = false,
  trim = true,
  headerExtra,
  onCopy,
  className,
  classNames,
  style,
  children,
  ref,
  ...rest
}: CodeProps): ReactNode {
  const highlighterContext = useHighlighter()
  const [copied, setCopied] = useState<boolean>(false)
  const resetTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  const rawCode = codeProp ?? children ?? ''
  const displayCode = trim ? rawCode.trim() : rawCode
  const lines = displayCode.length > 0 ? displayCode.split('\n') : ['']
  const showHeader = Boolean(language) || copyable || Boolean(headerExtra)
  const bodyStyle: CSSProperties | undefined =
    maxHeight !== undefined ? { maxHeight: toSizeUnit(maxHeight) } : undefined

  const resolvedHighlight = highlight ?? highlighterContext.highlight
  const resolvedTheme = theme ?? highlighterContext.theme
  const renderedCode: ReactNode = resolvedHighlight
    ? resolvedHighlight(displayCode, language, resolvedTheme)
    : displayCode

  const styles = getCodeStyles(wordWrap, copied)

  async function handleCopy(): Promise<void> {
    await copyText(displayCode)
    setCopied(true)
    onCopy?.(displayCode)

    if (typeof window !== 'undefined') {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current)
      }
      resetTimerRef.current = window.setTimeout(() => {
        resetTimerRef.current = null
        setCopied(false)
      }, 1800)
    }
  }

  return (
    <div
      {...rest}
      ref={ref}
      style={style}
      data-code-theme={resolvedTheme}
      className={cn(styles.root, classNames?.root, className)}
    >
      {showHeader && (
        <div className={cn(styles.header, classNames?.header)}>
          {language && (
            <span className={cn(styles.language, classNames?.language)}>{language}</span>
          )}
          <div className={styles.headerRight}>
            {headerExtra}
            {copyable && (
              <button
                type="button"
                aria-label={copied ? 'Copied' : 'Copy code'}
                data-copied={copied ? '' : undefined}
                onClick={() => void handleCopy()}
                className={cn(styles.copyButton, classNames?.copyButton)}
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            )}
          </div>
        </div>
      )}

      <div className={styles.body} style={bodyStyle}>
        <pre className={cn(styles.pre, classNames?.pre)}>
          {showLineNumbers && (
            <span aria-hidden="true" className={cn(styles.lineNumbers, classNames?.lineNumbers)}>
              {lines.map((_, idx) => (
                <span key={idx} className={cn(styles.lineNumber, classNames?.lineNumber)}>
                  {idx + 1}
                </span>
              ))}
            </span>
          )}
          <code className={cn(styles.code, classNames?.code)}>{renderedCode}</code>
        </pre>
      </div>
    </div>
  )
}
