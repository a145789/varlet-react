import { useEffect, useState } from 'react'
import type { ComponentType, ReactNode } from 'react'
import { enUS, VarletProvider, zhCN } from '@clencat/varlet-react'
import { DEMO_CATEGORIES, DEMO_LIST, DEMO_REGISTRY } from '../demos/registry'

const THEME_STORAGE_KEY = 'varlet-preview-theme'

interface MobilePreviewAppProps {
  initialSlug: string
}

interface LoadedDemoItem {
  readonly id: string
  readonly Component: ComponentType
}

function readInitialTheme(): boolean {
  if (typeof window === 'undefined') {
    return false
  }
  const param = new URLSearchParams(window.location.search).get('theme')
  if (param === 'dark') {
    return true
  }
  if (param === 'light') {
    return false
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'dark') {
      return true
    }
    if (stored === 'light') {
      return false
    }
  } catch {
    // Ignore storage access errors in private browsing contexts.
  }
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  )
}

function readInitialLang(): 'zh' | 'en' {
  if (typeof window === 'undefined') {
    return 'zh'
  }
  const param = new URLSearchParams(window.location.search).get('lang')
  if (param === 'en' || param === 'zh') {
    return param
  }
  return 'zh'
}

function SunIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4.5"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  )
}

function MoonIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4.5"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function MenuIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4.5"
      aria-hidden="true"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

function CloseIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4.5"
      aria-hidden="true"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}

export function MobilePreviewApp({ initialSlug }: MobilePreviewAppProps): ReactNode {
  const isEmbedded = typeof window !== 'undefined' && window.self !== window.top
  const resolvedInitialSlug =
    initialSlug === 'all' || Object.hasOwn(DEMO_REGISTRY, initialSlug) ? initialSlug : 'button'

  const [slug, setSlug] = useState<string>(resolvedInitialSlug)
  const [isDark, setIsDark] = useState<boolean>(readInitialTheme)
  const [lang, setLang] = useState<'zh' | 'en'>(readInitialLang)
  const [loadState, setLoadState] = useState<{
    slug: string
    items: readonly LoadedDemoItem[]
    error: string | null
  } | null>(null)
  const [drawerOpen, setDrawerOpen] = useState<boolean>(resolvedInitialSlug === 'all')
  const [query, setQuery] = useState<string>('')

  const entry = slug === 'all' ? undefined : DEMO_REGISTRY[slug]
  const displayTitle = entry
    ? lang === 'en'
      ? entry.titleEn
      : entry.titleZh
    : lang === 'en'
      ? 'Varlet React Demos'
      : 'Varlet React 组件预览'

  // Enable touch emulation only for desktop mouse pointers so native mobile touch is untouched.
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: fine)').matches
    ) {
      void import('@varlet/touch-emulator')
    }
  }, [])

  // Sync theme classes & attributes onto documentElement.
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('varlet-preview-mode')
    root.classList.toggle('dark', isDark)
    root.classList.toggle('rp-dark', isDark)
    root.dataset.theme = isDark ? 'dark' : 'light'
    root.style.colorScheme = isDark ? 'dark' : 'light'
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light')
    } catch {
      // Ignore storage errors.
    }
  }, [isDark])

  // Listen for live sync messages from the parent docs frame.
  useEffect(() => {
    const handleMessage = (event: MessageEvent): void => {
      const data = event.data as
        | { type?: string; dark?: boolean; lang?: string; slug?: string }
        | undefined
      if (!data?.type) {
        return
      }
      if (data.type === 'theme-change') {
        setIsDark(Boolean(data.dark))
      } else if (data.type === 'lang-change') {
        setLang(data.lang === 'en' ? 'en' : 'zh')
      } else if (
        data.type === 'slug-change' &&
        typeof data.slug === 'string' &&
        Object.hasOwn(DEMO_REGISTRY, data.slug)
      ) {
        setSlug(data.slug)
        window.scrollTo({ top: 0 })
      }
    }

    window.addEventListener('message', handleMessage)
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'varlet-preview-ready' }, '*')
    }
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  // Dynamically load all demo modules for the active slug.
  useEffect(() => {
    const activeEntry = slug === 'all' ? undefined : DEMO_REGISTRY[slug]
    if (!activeEntry) {
      return
    }
    let cancelled = false

    void Promise.all(
      activeEntry.demos.map(async (item) => {
        const mod = await item.load()
        return { id: item.id, Component: mod.default }
      }),
    )
      .then((items) => {
        if (!cancelled) {
          setLoadState({ slug: activeEntry.slug, items, error: null })
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setLoadState({
            slug: activeEntry.slug,
            items: [],
            error: err instanceof Error ? err.message : String(err),
          })
        }
      })

    return () => {
      cancelled = true
    }
  }, [slug])

  // Keep standalone URL query in sync when users switch slug/lang/theme directly.
  function selectStandaloneSlug(nextSlug: string): void {
    setSlug(nextSlug)
    setDrawerOpen(false)
    setQuery('')
    window.scrollTo({ top: 0 })
    const url = new URL(window.location.href)
    url.searchParams.set('__preview', nextSlug)
    url.searchParams.set('lang', lang)
    url.searchParams.set('theme', isDark ? 'dark' : 'light')
    window.history.replaceState(null, '', url.toString())
  }

  function toggleTheme(): void {
    const nextDark = !isDark
    setIsDark(nextDark)
    if (!isEmbedded) {
      const url = new URL(window.location.href)
      url.searchParams.set('theme', nextDark ? 'dark' : 'light')
      window.history.replaceState(null, '', url.toString())
    }
  }

  function toggleLang(): void {
    const nextLang = lang === 'zh' ? 'en' : 'zh'
    setLang(nextLang)
    if (!isEmbedded) {
      const url = new URL(window.location.href)
      url.searchParams.set('lang', nextLang)
      window.history.replaceState(null, '', url.toString())
    }
  }

  const normalizedQuery = query.trim().toLowerCase()
  const filteredEntries = normalizedQuery
    ? DEMO_LIST.filter((item) => {
        return (
          item.slug.toLowerCase().includes(normalizedQuery) ||
          item.titleZh.toLowerCase().includes(normalizedQuery) ||
          item.titleEn.toLowerCase().includes(normalizedQuery)
        )
      })
    : DEMO_LIST

  const activeLoad = loadState?.slug === slug ? loadState : null
  const activeError = activeLoad?.error ?? null
  const activeItems = activeLoad?.items ?? null
  const isLoading = Boolean(entry) && activeLoad === null

  return (
    <VarletProvider theme={isDark ? 'dark' : 'light'} locale={lang === 'zh' ? zhCN : enUS}>
      <div className="min-h-screen bg-surface text-on-surface">
        <div className="rp-preview-container">
          <div className="rp-preview-nav varlet-preview-header">
            {!isEmbedded && (
              <button
                type="button"
                className="varlet-preview-icon-btn"
                aria-label={
                  drawerOpen
                    ? lang === 'en'
                      ? 'Close component list'
                      : '关闭组件列表'
                    : lang === 'en'
                      ? 'Switch component'
                      : '切换组件'
                }
                onClick={() => setDrawerOpen((prev) => !prev)}
              >
                {drawerOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            )}
            <span className="varlet-preview-header__title">{displayTitle}</span>
            {!isEmbedded && (
              <div className="varlet-preview-header__actions">
                <button
                  type="button"
                  className="varlet-preview-icon-btn"
                  aria-label={lang === 'en' ? 'Switch to Chinese' : 'Switch to English'}
                  onClick={toggleLang}
                >
                  <span className="text-xs font-medium">{lang === 'en' ? '中' : 'EN'}</span>
                </button>
                <button
                  type="button"
                  className="varlet-preview-icon-btn"
                  aria-label={lang === 'en' ? 'Toggle color theme' : '切换明暗主题'}
                  onClick={toggleTheme}
                >
                  {isDark ? <SunIcon /> : <MoonIcon />}
                </button>
              </div>
            )}
          </div>

          {!isEmbedded && drawerOpen ? (
            <div className="varlet-preview-switcher">
              <input
                type="search"
                className="varlet-preview-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={lang === 'en' ? 'Search 78 components...' : '搜索 78 个组件...'}
              />
              <div className="varlet-preview-switcher__groups">
                {DEMO_CATEGORIES.map((category) => {
                  const items = filteredEntries.filter((item) => item.categoryId === category.id)
                  if (items.length === 0) {
                    return null
                  }
                  return (
                    <section key={category.id} className="varlet-showcase-group">
                      <h3 className="varlet-showcase-group__title">
                        {lang === 'en' ? category.labelEn : category.labelZh}
                      </h3>
                      <div className="varlet-showcase-grid">
                        {items.map((item) => (
                          <button
                            key={item.slug}
                            type="button"
                            className={`varlet-showcase-card${item.slug === slug ? ' is-active' : ''}`}
                            onClick={() => selectStandaloneSlug(item.slug)}
                          >
                            <span className="varlet-showcase-card__title">
                              {lang === 'en' ? item.titleEn : item.titleZh}
                            </span>
                            <span className="varlet-showcase-card__slug">{item.slug}</span>
                          </button>
                        ))}
                      </div>
                    </section>
                  )
                })}
              </div>
            </div>
          ) : activeError ? (
            <div className="px-4 py-8 text-center text-sm text-danger">
              {lang === 'en' ? 'Failed to load demo: ' : '示例加载失败：'}
              {activeError}
            </div>
          ) : isLoading ? (
            <div className="px-4 py-10 text-center text-sm text-on-surface-variant">
              {lang === 'en' ? 'Loading preview...' : '预览加载中...'}
            </div>
          ) : (
            activeItems?.map(({ id, Component }) => <Component key={`${slug}-${id}`} />)
          )}
        </div>
      </div>
    </VarletProvider>
  )
}
