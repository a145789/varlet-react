import './styles.css'
import { useDark, useLang, useLocation } from '@rspress/core/runtime'
import { Layout as OriginalLayout } from '@rspress/core/theme-original'
import type { LayoutProps } from '@rspress/core/theme-original'
import { useEffect, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { enUS, VarletProvider, zhCN } from '@clencat/varlet-react'
import { getComponentSlugFromPath } from '../demos/registry'
import {
  DesktopDevicePreview,
  MobileComponentPreviewStage,
  MobileShowcaseHome,
} from './device-preview'
import { MobilePreviewApp } from './mobile-preview-app'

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
  const lang = useLang()
  const location = useLocation()
  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientHydrationSnapshot,
    getServerHydrationSnapshot,
  )

  const previewSlug =
    !import.meta.env.SSG_MD && isHydrated && typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('__preview')
      : null

  const componentSlug = getComponentSlugFromPath(location.pathname)

  useEffect(() => {
    if (previewSlug !== null) {
      return
    }
    const root = document.documentElement
    root.dataset.theme = isDark ? 'dark' : 'light'
    root.classList.toggle('dark', isDark)
  }, [isDark, previewSlug])

  if (import.meta.env.SSG_MD) {
    return <OriginalLayout {...props} />
  }

  if (previewSlug !== null) {
    return <MobilePreviewApp initialSlug={previewSlug} />
  }

  return (
    <VarletProvider
      theme={isHydrated && isDark ? 'dark' : 'light'}
      locale={lang === 'zh' ? zhCN : enUS}
    >
      <OriginalLayout
        {...props}
        beforeHero={
          <>
            {props.beforeHero}
            <MobileShowcaseHome lang={lang} />
          </>
        }
        beforeDocContent={
          <>
            {props.beforeDocContent}
            {componentSlug && (
              <MobileComponentPreviewStage slug={componentSlug} isDark={isDark} lang={lang} />
            )}
          </>
        }
      />
      {componentSlug && <DesktopDevicePreview slug={componentSlug} isDark={isDark} lang={lang} />}
    </VarletProvider>
  )
}
