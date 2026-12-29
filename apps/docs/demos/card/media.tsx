import type { ReactNode } from 'react'
import { Button, Card, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const COVER_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320"><defs><linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4F378B"/><stop offset="55%" stop-color="#6750A4"/><stop offset="100%" stop-color="#D0BCFF"/></linearGradient></defs><rect width="640" height="320" fill="url(#sky)"/><circle cx="490" cy="86" r="46" fill="#FFD8E4" fill-opacity="0.88"/><path d="M0 245 L140 135 L270 218 L410 112 L560 225 L640 185 L640 320 L0 320 Z" fill="#381E72" fill-opacity="0.65"/><path d="M0 275 L190 190 L330 255 L485 170 L640 255 L640 320 L0 320 Z" fill="#21005D" fill-opacity="0.55"/></svg>`,
)}`

const ZH = {
  mediaTitle: '显示图片与操作插槽',
  title: 'Material Design 3',
  subtitle: '自适应封面与底部操作',
  desc: '通过 src 设置封面图片，并使用 extra 插槽在卡片底部放置操作按钮。',
  action1: '操作 1',
  action2: '操作 2',
}

const EN = {
  mediaTitle: 'Media & Action Slot',
  title: 'Material Design 3',
  subtitle: 'Cover image with extra actions',
  desc: 'Provide a cover image via src and place trailing action buttons inside the extra slot.',
  action1: 'Action 1',
  action2: 'Action 2',
}

export default function CardMediaDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.mediaTitle}</h3>
      <Card
        src={COVER_IMAGE}
        alt={t.title}
        title={t.title}
        subtitle={t.subtitle}
        description={t.desc}
        extra={
          <Space size={[8, 8]}>
            <Button variant="text" color="primary" size="small">
              {t.action1}
            </Button>
            <Button color="primary" size="small">
              {t.action2}
            </Button>
          </Space>
        }
      />
    </section>
  )
}
