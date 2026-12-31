import type { ReactNode } from 'react'
import { Button, Card, Space } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const COVER_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 320"><defs><linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4F378B"/><stop offset="55%" stop-color="#6750A4"/><stop offset="100%" stop-color="#D0BCFF"/></linearGradient></defs><rect width="640" height="320" fill="url(#sky)"/><circle cx="490" cy="86" r="46" fill="#FFD8E4" fill-opacity="0.88"/><path d="M0 245 L140 135 L270 218 L410 112 L560 225 L640 185 L640 320 L0 320 Z" fill="#381E72" fill-opacity="0.65"/><path d="M0 275 L190 190 L330 255 L485 170 L640 255 L640 320 L0 320 Z" fill="#21005D" fill-opacity="0.55"/></svg>`,
)}`

const ZH = {
  showImage: '显示图片',
  useSlot: '使用插槽',
  title: '本草纲目',
  subtitle: '我表情悠哉 跳个大概',
  description:
    '如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。马钱子、决明子、苍耳子，还有莲子；黄药子、苦豆子、川楝子，我要面子。',
  action1: '操作 1',
  action2: '操作 2',
}

const EN = {
  showImage: 'Show Image',
  useSlot: 'Use Slot',
  title: 'Dangerous',
  subtitle: 'The girl was dangerous',
  description:
    'The way she came into the place I knew right then and there. There was something different about this girl.',
  action1: 'ACTION 1',
  action2: 'ACTION 2',
}

export default function CardMediaDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.showImage}</h3>
        <Card
          src={COVER_IMAGE}
          alt={t.title}
          title={t.title}
          subtitle={t.subtitle}
          description={t.description}
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.useSlot}</h3>
        <Card
          src={COVER_IMAGE}
          alt={t.title}
          title={t.title}
          subtitle={t.subtitle}
          description={t.description}
          extra={
            <Space size={[8, 8]}>
              <Button color="primary" size="small">
                {t.action1}
              </Button>
              <Button color="primary" size="small">
                {t.action2}
              </Button>
            </Space>
          }
        />
      </section>
    </div>
  )
}
