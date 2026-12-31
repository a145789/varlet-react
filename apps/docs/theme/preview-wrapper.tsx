import '@varlet/touch-emulator'
import './styles.css'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { enUS, VarletProvider, zhCN } from '@clencat/varlet-react'

const THEME_STORAGE_KEY = 'rspress-plugin-preview-theme-appearance'

function readInitialTheme(): boolean {
  if (typeof window === 'undefined') {
    return false
  }
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
  if (stored === 'dark') {
    return true
  }
  if (stored === 'light') {
    return false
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
  const pathname = window.location.pathname
  return /_en[_/.]/.test(pathname) || pathname.includes('/en/') ? 'en' : 'zh'
}

export function PreviewWrapper({ children }: { children: ReactNode }): ReactNode {
  const [isDark, setIsDark] = useState<boolean>(readInitialTheme)
  const [lang, setLang] = useState<'zh' | 'en'>(readInitialLang)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', isDark)
    root.classList.toggle('rp-dark', isDark)
    root.dataset.theme = isDark ? 'dark' : 'light'
    root.style.colorScheme = isDark ? 'dark' : 'light'
  }, [isDark])

  useEffect(() => {
    const handleMessage = (event: MessageEvent): void => {
      if (event.data?.type === 'theme-change') {
        const nextDark = Boolean(event.data.dark)
        setIsDark(nextDark)
        window.localStorage.setItem(THEME_STORAGE_KEY, nextDark ? 'dark' : 'light')
      }
      if (event.data?.type === 'lang-change') {
        setLang(event.data.lang === 'en' ? 'en' : 'zh')
      }
    }

    window.addEventListener('message', handleMessage)
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'varlet-preview-ready' }, '*')
    }
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  return (
    <VarletProvider theme={isDark ? 'dark' : 'light'} locale={lang === 'zh' ? zhCN : enUS}>
      <div className="min-h-screen bg-surface text-on-surface">{children}</div>
    </VarletProvider>
  )
}
