import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Watermark } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '自定义样式与全屏切换',
  body: '可自定义角度、间距、字体颜色，也可开启 fullscreen 覆盖整个视口。',
  enableFullscreen: '开启全屏水印',
  disableFullscreen: '关闭全屏水印',
}

const en = {
  sectionTitle: 'Custom Style & Fullscreen',
  body: 'Customize angle, gap, and font color, or toggle fullscreen viewport overlay.',
  enableFullscreen: 'Enable Fullscreen',
  disableFullscreen: 'Disable Fullscreen',
}

export default function WatermarkStyleDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [fullscreen, setFullscreen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Button
        variant="tonal"
        color="primary"
        size="small"
        className="mb-3"
        onClick={() => setFullscreen((prev) => !prev)}
      >
        {fullscreen ? t.disableFullscreen : t.enableFullscreen}
      </Button>
      <Watermark
        content="MD3 Preview"
        rotate={-18}
        gap={[24, 16]}
        fullscreen={fullscreen}
        font={{ color: 'rgba(103, 80, 164, 0.35)', fontSize: 13, fontWeight: '600' }}
      >
        <div className="flex h-36 items-center justify-center rounded-xl bg-surface-container-low p-5 text-center text-sm text-on-surface-variant">
          {t.body}
        </div>
      </Watermark>
    </section>
  )
}
