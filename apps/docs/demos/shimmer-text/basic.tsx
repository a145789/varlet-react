import type { ReactNode } from 'react'
import { ShimmerText } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '基础流光文字',
  loading: '正在生成智能回复...',
  subtitle: 'Material Design 3 流光渐变效果',
}

const EN = {
  title: 'Basic Shimmer Text',
  loading: 'Generating response...',
  subtitle: 'Material Design 3 gradient sweep effect',
}

export default function ShimmerTextBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-3">
        <ShimmerText className="text-lg font-semibold">{t.loading}</ShimmerText>
        <ShimmerText className="text-sm">{t.subtitle}</ShimmerText>
      </div>
    </section>
  )
}
