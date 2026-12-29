import './styles.css'
import { useDark, useLang } from '@rspress/core/runtime'
import { Layout as OriginalLayout } from '@rspress/core/theme-original'
import type { LayoutProps } from '@rspress/core/theme-original'
import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { enUS, VarletProvider, zhCN } from 'varlet-react'

export * from '@rspress/core/theme-original'

export function Layout(props: LayoutProps): ReactNode {
  const isDark = useDark()
  const lang = useLang()

  useEffect(() => {
    void import('@varlet/touch-emulator')
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = isDark ? 'dark' : 'light'
    root.classList.toggle('dark', isDark)
  }, [isDark])

  useEffect(() => {
    const iframes = document.querySelectorAll<HTMLIFrameElement>('iframe.rp-fixed-device__iframe')
    for (const iframe of iframes) {
      iframe.contentWindow?.postMessage({ type: 'lang-change', lang }, '*')
    }
  }, [lang])

  return (
    <VarletProvider theme={isDark ? 'dark' : 'light'} locale={lang === 'zh' ? zhCN : enUS}>
      <OriginalLayout {...props} />
    </VarletProvider>
  )
}
