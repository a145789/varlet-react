import type { ReactNode } from 'react'
import { Card } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  showSubtitle: '显示副标题',
  showRipple: '水波效果',
  outlined: '外边框',
  filled: '填充',
  title: '本草纲目',
  subtitle: '我表情悠哉 跳个大概',
  description:
    '如果华佗再世,崇洋都被医治,外邦来学汉字,激发我民族意识。马钱子、决明子、苍耳子，还有莲子；黄药子、苦豆子、川楝子，我要面子。用我的方式，改写一部历史。没什么别的事，跟着我念几个字。山药当归枸杞 GO，山药 当归 枸杞 GO，看我抓一把中药，服下一帖骄傲~',
}

const EN = {
  basicUsage: 'Basic Usage',
  showSubtitle: 'Show Subtitle',
  showRipple: 'Ripple Effect',
  outlined: 'Outlined',
  filled: 'Filled',
  title: 'Dangerous',
  subtitle: 'The girl was dangerous',
  description:
    'The way she came into the place I knew right then and there. There was something different about this girl. The way she moved her hair her face her lines. Divinity in motion as she stalked the room. I could feel the aura of her presence. Every head turned feeling passion and lust. The girl was persuasive the girl I could not trust. The girl was bad. The girl was dangerous.',
}

export default function CardVariantsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basicUsage}</h3>
        <Card title={t.title} description={t.description} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.showSubtitle}</h3>
        <Card title={t.title} subtitle={t.subtitle} description={t.description} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.showRipple}</h3>
        <Card ripple title={t.title} subtitle={t.subtitle} description={t.description} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.outlined}</h3>
        <Card
          variant="outlined"
          title={t.title}
          subtitle={t.subtitle}
          description={t.description}
        />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.filled}</h3>
        <Card variant="filled" title={t.title} subtitle={t.subtitle} description={t.description} />
      </section>
    </div>
  )
}
