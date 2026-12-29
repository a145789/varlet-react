import '@varlet/touch-emulator'
import './styles.css'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { enUS, VarletProvider, zhCN } from 'varlet-react'

const THEME_STORAGE_KEY = 'rspress-plugin-preview-theme-appearance'

function readInitialTheme(): boolean {
  if (typeof window === 'undefined') {
    return false
  }
  return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark'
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
        setIsDark(Boolean(event.data.dark))
      }
      if (event.data?.type === 'lang-change') {
        setLang(event.data.lang === 'en' ? 'en' : 'zh')
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  return (
    <VarletProvider theme={isDark ? 'dark' : 'light'} locale={lang === 'zh' ? zhCN : enUS}>
      <div className="min-h-screen bg-surface text-on-surface">{children}</div>
    </VarletProvider>
  )
}
