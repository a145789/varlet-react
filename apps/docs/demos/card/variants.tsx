import type { ReactNode } from 'react'
import { Card } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  elevated: 'Elevated 卡片',
  filled: 'Filled 卡片',
  outlined: 'Outlined 卡片',
  ripple: '水波效果',
  title: '本草纲目',
  subtitle: '副标题示例',
  desc: 'Material Design 3 卡片支持 elevated、filled、outlined 三种表面层级，以及可选的水波纹交互反馈。',
}

const EN = {
  elevated: 'Elevated Card',
  filled: 'Filled Card',
  outlined: 'Outlined Card',
  ripple: 'Ripple Effect',
  title: 'Material Card',
  subtitle: 'Subtitle example',
  desc: 'MD3 cards support elevated, filled, and outlined surface variants along with optional ripple feedback.',
}

export default function CardVariantsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.elevated}</h3>
        <Card variant="elevated" title={t.title} subtitle={t.subtitle} description={t.desc} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.filled}</h3>
        <Card variant="filled" title={t.title} subtitle={t.subtitle} description={t.desc} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.outlined}</h3>
        <Card variant="outlined" title={t.title} subtitle={t.subtitle} description={t.desc} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.ripple}</h3>
        <Card ripple title={t.title} subtitle={t.subtitle} description={t.desc} />
      </section>
    </div>
  )
}
