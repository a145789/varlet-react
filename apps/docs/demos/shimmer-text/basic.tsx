import type { ReactNode } from 'react'
import { ShimmerText } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '基本使用',
  generating: '内容生成中',
}

const EN = {
  title: 'Basic Usage',
  generating: 'Generating content',
}

export default function ShimmerTextBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <ShimmerText className="text-base font-medium">{t.generating}</ShimmerText>
    </section>
  )
}
