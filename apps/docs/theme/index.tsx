import './styles.css'
import { useDark, useLang } from '@rspress/core/runtime'
import { Layout as OriginalLayout } from '@rspress/core/theme-original'
import type { LayoutProps } from '@rspress/core/theme-original'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { enUS, VarletProvider, zhCN } from '@clencat/varlet-react'

const THEME_STORAGE_KEY = 'rspress-plugin-preview-theme-appearance'

function subscribeToHydration(): () => void {
  return () => {}
}

function getClientHydrationSnapshot(): boolean {
  return true
}

function getServerHydrationSnapshot(): boolean {
  return false
}

export * from '@rspress/core/theme-original'

export function Layout(props: LayoutProps): ReactNode {
  const isDark = useDark()
  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientHydrationSnapshot,
    getServerHydrationSnapshot,
  )
  const lang = useLang()
  const latestStateRef = useRef<{ isDark: boolean; lang: string }>({ isDark, lang })

  useEffect(() => {
    void import('@varlet/touch-emulator')
  }, [])

  useEffect(() => {
    latestStateRef.current = { isDark, lang }
  }, [isDark, lang])

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = isDark ? 'dark' : 'light'
    root.classList.toggle('dark', isDark)
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light')

    const iframes = document.querySelectorAll<HTMLIFrameElement>('iframe.rp-fixed-device__iframe')
    for (const iframe of iframes) {
      iframe.contentWindow?.postMessage({ type: 'theme-change', dark: isDark }, '*')
    }
  }, [isDark])

  useEffect(() => {
    const iframes = document.querySelectorAll<HTMLIFrameElement>('iframe.rp-fixed-device__iframe')
    for (const iframe of iframes) {
      iframe.contentWindow?.postMessage({ type: 'lang-change', lang }, '*')
    }
  }, [lang])

  useEffect(() => {
    const handleMessage = (event: MessageEvent): void => {
      if (event.data?.type !== 'varlet-preview-ready') {
        return
      }
      const source = event.source
      if (source && 'postMessage' in source) {
        const target = source as Window
        target.postMessage({ type: 'theme-change', dark: latestStateRef.current.isDark }, '*')
        target.postMessage({ type: 'lang-change', lang: latestStateRef.current.lang }, '*')
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  return (
    <VarletProvider
      theme={isHydrated && isDark ? 'dark' : 'light'}
      locale={lang === 'zh' ? zhCN : enUS}
    >
      <OriginalLayout {...props} />
    </VarletProvider>
  )
}
