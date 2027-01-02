import { useNavigate, withBase } from '@rspress/core/runtime'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { DEMO_CATEGORIES, DEMO_LIST, DEMO_REGISTRY } from '../demos/registry'

function buildPreviewUrl(slug: string, lang: string, isDark: boolean): string {
  const safeLang = lang === 'en' ? 'en' : 'zh'
  const theme = isDark ? 'dark' : 'light'
  return withBase(`/?__preview=${encodeURIComponent(slug)}&lang=${safeLang}&theme=${theme}`)
}

function useMediaQuery(query: string): boolean {
  const subscribe = (onChange: () => void): (() => void) => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return () => {}
    }
    const mql = window.matchMedia(query)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }

  const getSnapshot = (): boolean => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false
    }
    return window.matchMedia(query).matches
  }

  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}

function RefreshIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      aria-hidden="true"
    >
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21 3v6h-6" />
    </svg>
  )
}

function ExternalIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      aria-hidden="true"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  )
}

function LinkIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      aria-hidden="true"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  )
}

function CheckIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function ChevronRightIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 shrink-0 text-on-surface-variant"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

function useSyncedPreviewIframe(slug: string, lang: string, isDark: boolean) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const latestRef = useRef<{ slug: string; lang: string; isDark: boolean }>({ slug, lang, isDark })
  const [frameState, setFrameState] = useState<{ src: string; key: number }>(() => ({
    src: buildPreviewUrl(slug, lang, isDark),
    key: 0,
  }))

  useEffect(() => {
    latestRef.current = { slug, lang, isDark }
  }, [slug, lang, isDark])

  useEffect(() => {
    const win = iframeRef.current?.contentWindow
    if (!win) {
      return
    }
    win.postMessage({ type: 'slug-change', slug }, '*')
    win.postMessage({ type: 'theme-change', dark: isDark }, '*')
    win.postMessage({ type: 'lang-change', lang: lang === 'en' ? 'en' : 'zh' }, '*')
  }, [slug, lang, isDark])

  useEffect(() => {
    const handleMessage = (event: MessageEvent): void => {
      if (event.data?.type !== 'varlet-preview-ready') {
        return
      }
      if (event.source && event.source === iframeRef.current?.contentWindow) {
        const win = iframeRef.current.contentWindow
        win.postMessage({ type: 'slug-change', slug: latestRef.current.slug }, '*')
        win.postMessage({ type: 'theme-change', dark: latestRef.current.isDark }, '*')
        win.postMessage(
          { type: 'lang-change', lang: latestRef.current.lang === 'en' ? 'en' : 'zh' },
          '*',
        )
      }
    }
    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  function refresh(): void {
    setFrameState((prev) => ({ src: buildPreviewUrl(slug, lang, isDark), key: prev.key + 1 }))
  }

  return {
    iframeRef,
    src: frameState.src,
    refreshKey: frameState.key,
    refresh,
  }
}

export interface DesktopDevicePreviewProps {
  slug: string
  isDark: boolean
  lang: string
}

/**
 * Fixed right-side phone simulator shown on viewports `>= 960px` for component docs.
 */
export function DesktopDevicePreview({ slug, isDark, lang }: DesktopDevicePreviewProps): ReactNode {
  const { iframeRef, src, refreshKey, refresh } = useSyncedPreviewIframe(slug, lang, isDark)
  const [copied, setCopied] = useState<boolean>(false)
  const entry = DEMO_REGISTRY[slug]
  const title = entry ? (lang === 'en' ? entry.titleEn : entry.titleZh) : slug
  const standaloneUrl = buildPreviewUrl(slug, lang, isDark)

  function handleOpenStandalone(): void {
    window.open(standaloneUrl, '_blank', 'noopener,noreferrer')
  }

  function handleCopyLink(): void {
    const fullUrl = `${window.location.origin}${standaloneUrl}`
    void navigator.clipboard?.writeText(fullUrl).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    })
  }

  return (
    <aside className="varlet-fixed-device" aria-label={lang === 'en' ? 'Live preview' : '实时预览'}>
      <iframe
        key={refreshKey}
        ref={iframeRef}
        src={src}
        title={`${title} preview`}
        className="varlet-fixed-device__iframe"
      />
      <div className="varlet-fixed-device__operations">
        <button
          type="button"
          className="varlet-fixed-device__btn"
          onClick={refresh}
          title={lang === 'en' ? 'Refresh preview' : '刷新预览'}
          aria-label={lang === 'en' ? 'Refresh preview' : '刷新预览'}
        >
          <RefreshIcon />
        </button>
        <button
          type="button"
          className="varlet-fixed-device__btn"
          onClick={handleCopyLink}
          title={
            copied
              ? lang === 'en'
                ? 'Copied'
                : '已复制'
              : lang === 'en'
                ? 'Copy preview link'
                : '复制预览链接'
          }
          aria-label={lang === 'en' ? 'Copy preview link' : '复制预览链接'}
        >
          {copied ? <CheckIcon /> : <LinkIcon />}
        </button>
        <button
          type="button"
          className="varlet-fixed-device__btn"
          onClick={handleOpenStandalone}
          title={lang === 'en' ? 'Open standalone preview' : '独立页面打开预览'}
          aria-label={lang === 'en' ? 'Open standalone preview' : '独立页面打开预览'}
        >
          <ExternalIcon />
        </button>
      </div>
    </aside>
  )
}

export interface MobileComponentPreviewStageProps {
  slug: string
  isDark: boolean
  lang: string
}

/**
 * Mobile-first preview stage shown on viewports `< 960px` for component pages.
 * Defaults to interactive preview mode so human visitors see components immediately,
 * while letting users switch to the LLM-first specification docs anytime.
 */
export function MobileComponentPreviewStage({
  slug,
  isDark,
  lang,
}: MobileComponentPreviewStageProps): ReactNode {
  const isMobile = useMediaQuery('(max-width: 959px)')
  const [modeState, setModeState] = useState<{ slug: string; mode: 'preview' | 'docs' }>({
    slug,
    mode: 'preview',
  })
  // Reset back to interactive preview whenever the active component slug changes.
  const mode: 'preview' | 'docs' = modeState.slug === slug ? modeState.mode : 'preview'

  const { iframeRef, src, refreshKey, refresh } = useSyncedPreviewIframe(slug, lang, isDark)
  const entry = DEMO_REGISTRY[slug]
  const title = entry ? (lang === 'en' ? entry.titleEn : entry.titleZh) : slug
  const standaloneUrl = buildPreviewUrl(slug, lang, isDark)

  useEffect(() => {
    const active = isMobile && mode === 'preview'
    document.documentElement.classList.toggle('varlet-mobile-preview-active', active)
    return () => {
      document.documentElement.classList.remove('varlet-mobile-preview-active')
    }
  }, [isMobile, mode])

  if (!isMobile) {
    return null
  }

  return (
    <div className="varlet-mobile-stage">
      <div className="varlet-mobile-toolbar">
        <div
          className="varlet-mobile-segmented"
          role="tablist"
          aria-label={lang === 'en' ? 'View mode' : '视图模式'}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'preview'}
            className={`varlet-mobile-segmented__btn${mode === 'preview' ? ' is-active' : ''}`}
            onClick={() => setModeState({ slug, mode: 'preview' })}
          >
            {lang === 'en' ? 'Preview' : '实时预览'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'docs'}
            className={`varlet-mobile-segmented__btn${mode === 'docs' ? ' is-active' : ''}`}
            onClick={() => setModeState({ slug, mode: 'docs' })}
          >
            {lang === 'en' ? 'LLM Docs' : 'LLM 文档'}
          </button>
        </div>

        <div className="varlet-mobile-toolbar__actions">
          {mode === 'preview' && (
            <button
              type="button"
              className="varlet-preview-icon-btn"
              onClick={refresh}
              aria-label={lang === 'en' ? 'Refresh preview' : '刷新预览'}
            >
              <RefreshIcon />
            </button>
          )}
          <button
            type="button"
            className="varlet-preview-icon-btn"
            onClick={() => window.open(standaloneUrl, '_blank', 'noopener,noreferrer')}
            aria-label={lang === 'en' ? 'Open fullscreen preview' : '全屏打开预览'}
          >
            <ExternalIcon />
          </button>
        </div>
      </div>

      {mode === 'preview' && (
        <iframe
          key={refreshKey}
          ref={iframeRef}
          src={src}
          title={`${title} mobile preview`}
          className="varlet-mobile-stage__iframe"
        />
      )}
    </div>
  )
}

export interface MobileShowcaseHomeProps {
  lang: string
}

/**
 * Mobile-first component directory shown on viewports `< 960px` on the home page.
 */
export function MobileShowcaseHome({ lang }: MobileShowcaseHomeProps): ReactNode {
  const isMobile = useMediaQuery('(max-width: 959px)')
  const navigate = useNavigate()
  const [mode, setMode] = useState<'showcase' | 'docs'>('showcase')
  const [query, setQuery] = useState<string>('')

  useEffect(() => {
    const active = isMobile && mode === 'showcase'
    document.documentElement.classList.toggle('varlet-mobile-home-showcase', active)
    return () => {
      document.documentElement.classList.remove('varlet-mobile-home-showcase')
    }
  }, [isMobile, mode])

  if (!isMobile) {
    return null
  }

  const normalizedQuery = query.trim().toLowerCase()
  const filteredEntries = normalizedQuery
    ? DEMO_LIST.filter((item) => {
        const category = DEMO_CATEGORIES.find((cat) => cat.id === item.categoryId)
        return (
          item.slug.toLowerCase().includes(normalizedQuery) ||
          item.titleZh.toLowerCase().includes(normalizedQuery) ||
          item.titleEn.toLowerCase().includes(normalizedQuery) ||
          category?.labelZh.toLowerCase().includes(normalizedQuery) ||
          category?.labelEn.toLowerCase().includes(normalizedQuery)
        )
      })
    : DEMO_LIST

  function openComponent(slug: string): void {
    const target = lang === 'en' ? `/en/components/${slug}` : `/components/${slug}`
    void navigate(withBase(target))
  }

  return (
    <div className="varlet-mobile-showcase">
      <div className="varlet-mobile-toolbar">
        <div
          className="varlet-mobile-segmented"
          role="tablist"
          aria-label={lang === 'en' ? 'Home view mode' : '首页视图模式'}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'showcase'}
            className={`varlet-mobile-segmented__btn${mode === 'showcase' ? ' is-active' : ''}`}
            onClick={() => setMode('showcase')}
          >
            {lang === 'en' ? 'Live Preview' : '组件预览'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'docs'}
            className={`varlet-mobile-segmented__btn${mode === 'docs' ? ' is-active' : ''}`}
            onClick={() => setMode('docs')}
          >
            {lang === 'en' ? 'Docs Home' : '文档首页'}
          </button>
        </div>
      </div>

      {mode === 'showcase' && (
        <div className="varlet-mobile-showcase__body">
          <div className="varlet-mobile-showcase__intro">
            <h1 className="varlet-mobile-showcase__title">Varlet React</h1>
            <p className="varlet-mobile-showcase__subtitle">
              {lang === 'en'
                ? 'Tap any component to open its interactive preview. Full specs live in /llms.txt.'
                : '点击任意组件即可进入交互预览；完整 LLM 文档位于 /llms.txt。'}
            </p>
          </div>

          <input
            type="search"
            className="varlet-preview-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={
              lang === 'en' ? 'Search 78 components & hooks...' : '搜索 78 个组件与 Hooks...'
            }
          />

          <div className="varlet-mobile-showcase__groups">
            {DEMO_CATEGORIES.map((category) => {
              const items = filteredEntries.filter((item) => item.categoryId === category.id)
              if (items.length === 0) {
                return null
              }
              return (
                <section key={category.id} className="varlet-showcase-group">
                  <h2 className="varlet-showcase-group__title">
                    {lang === 'en' ? category.labelEn : category.labelZh}
                  </h2>
                  <div className="varlet-showcase-list">
                    {items.map((item) => (
                      <button
                        key={item.slug}
                        type="button"
                        className="varlet-showcase-row"
                        onClick={() => openComponent(item.slug)}
                      >
                        <div className="varlet-showcase-row__text">
                          <span className="varlet-showcase-card__title">
                            {lang === 'en' ? item.titleEn : item.titleZh}
                          </span>
                          <span className="varlet-showcase-card__slug">{item.slug}</span>
                        </div>
                        <ChevronRightIcon />
                      </button>
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
