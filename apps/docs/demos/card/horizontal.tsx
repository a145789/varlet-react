import type { ReactNode } from 'react'
import { Button, Card, Icon } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const SIDE_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 280"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0288D1"/><stop offset="100%" stop-color="#81D4FA"/></linearGradient></defs><rect width="280" height="280" fill="url(#bg)"/><circle cx="195" cy="78" r="34" fill="#FFF59D" fill-opacity="0.9"/><path d="M0 220 L95 128 L175 198 L235 148 L280 190 L280 280 L0 280 Z" fill="#01579B" fill-opacity="0.65"/></svg>`,
)}`

const ZH = {
  sectionTitle: '横向显示',
  title: '本草纲目',
  description:
    '如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。马钱子、决明子、苍耳子，还有莲子。',
  star: '收藏',
  heart: '喜欢',
}

const EN = {
  sectionTitle: 'Horizontal',
  title: 'Dangerous',
  description:
    'The way she came into the place I knew right then and there. There was something different about this girl.',
  star: 'Star',
  heart: 'Heart',
}

export default function CardHorizontalDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Card
        layout="row"
        src={SIDE_IMAGE}
        alt={t.title}
        title={t.title}
        subtitle={t.description}
        extra={
          <>
            <Button variant="text" shape="round" size="small" aria-label={t.star}>
              <Icon name="star" size={18} />
            </Button>
            <Button variant="text" shape="round" size="small" aria-label={t.heart}>
              <Icon name="heart" size={18} />
            </Button>
          </>
        }
      />
    </section>
  )
}
