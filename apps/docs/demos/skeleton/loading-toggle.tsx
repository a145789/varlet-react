import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Skeleton, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '切换加载状态与全屏模式',
  showContent: '显示真实内容',
  showSkeleton: '显示骨架屏',
  fullscreenBtn: '切换全屏模式（2s）',
  loadedTitle: '加载的数据',
  loadedText: '内容已加载完成，骨架屏自动切换为真实视图。',
}

const en = {
  sectionTitle: 'Loading Toggle & Fullscreen',
  showContent: 'Show Content',
  showSkeleton: 'Show Skeleton',
  fullscreenBtn: 'Toggle Fullscreen Mode (2s)',
  loadedTitle: 'Loaded Data',
  loadedText: 'Content has finished loading and replaced the skeleton placeholder.',
}

export default function SkeletonLoadingToggleDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [loading, setLoading] = useState(true)
  const [fullscreenLoading, setFullscreenLoading] = useState(false)

  function openFullscreen(): void {
    setFullscreenLoading(true)
    window.setTimeout(() => {
      setFullscreenLoading(false)
    }, 2000)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={12}>
        <Space wrap size="small">
          <Button color="primary" onClick={() => setLoading((prev) => !prev)}>
            {loading ? t.showContent : t.showSkeleton}
          </Button>
          <Button color="danger" onClick={openFullscreen}>
            {t.fullscreenBtn}
          </Button>
        </Space>

        <Skeleton loading={loading} title avatar rows={2}>
          <div className="rounded-xl bg-surface-container-low p-4">
            <div className="text-sm font-medium text-on-surface">{t.loadedTitle}</div>
            <p className="m-0 mt-1 text-xs leading-relaxed text-on-surface-variant">
              {t.loadedText}
            </p>
          </div>
        </Skeleton>

        <Skeleton fullscreen loading={fullscreenLoading} />
      </Space>
    </section>
  )
}
