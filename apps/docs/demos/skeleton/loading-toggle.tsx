import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Skeleton } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  fullscreenMode: '全屏模式',
  toggleFullscreenMode: '切换全屏模式',
}

const en = {
  fullscreenMode: 'Fullscreen Mode',
  toggleFullscreenMode: 'Toggle Fullscreen Mode',
}

export default function SkeletonLoadingToggleDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [fullscreenLoading, setFullscreenLoading] = useState(false)

  function openFullscreen(): void {
    setFullscreenLoading(true)
    window.setTimeout(() => {
      setFullscreenLoading(false)
    }, 2000)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.fullscreenMode}</h3>
      <div>
        <Button color="danger" onClick={openFullscreen}>
          {t.toggleFullscreenMode}
        </Button>
      </div>
      <Skeleton fullscreen loading={fullscreenLoading} />
    </section>
  )
}
