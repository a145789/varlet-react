import type { ReactNode } from 'react'
import { Watermark } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '基础文字水印',
  body: '受保护的文档内容区域，自动适配 MD3 明暗主题文字颜色。',
}

const en = {
  sectionTitle: 'Basic Text Watermark',
  body: 'Protected content area with automatic MD3 light/dark ink adaptation.',
}

export default function WatermarkBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Watermark content={['Varlet React', 'Confidential']} gap={[16, 12]} opacity={0.65}>
        <div className="flex h-44 items-center justify-center rounded-xl bg-surface-container-low p-6 text-center text-sm text-on-surface-variant">
          {t.body}
        </div>
      </Watermark>
    </section>
  )
}
