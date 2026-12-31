import type { ReactNode } from 'react'
import { Counter } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  colors: '语义颜色',
  sizes: '预设尺寸',
  size: '设置尺寸',
}

const EN = {
  colors: 'Colors',
  sizes: 'Preset Sizes',
  size: 'Set Size',
}

export default function CounterColorsAndSizesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.colors}</h3>
      <div className="demo-row flex-wrap gap-3">
        <Counter defaultValue={1} color="primary" />
        <Counter defaultValue={2} color="info" />
        <Counter defaultValue={3} color="success" />
        <Counter defaultValue={4} color="warning" />
        <Counter defaultValue={5} color="danger" />
      </div>

      <h3 className="demo-title">{t.sizes}</h3>
      <div className="demo-row flex-wrap items-center gap-3">
        <Counter defaultValue={1} size="small" />
        <Counter defaultValue={2} size="normal" />
        <Counter defaultValue={3} size="large" />
      </div>

      <h3 className="demo-title">{t.size}</h3>
      <Counter defaultValue={0} inputTextSize="18px" inputWidth="50px" buttonSize="36px" />
    </section>
  )
}
