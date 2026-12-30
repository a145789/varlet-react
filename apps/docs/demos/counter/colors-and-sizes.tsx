import type { ReactNode } from 'react'
import { Counter } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function CounterColorsAndSizesDemo(): ReactNode {
  const t = useDemoLocale(
    {
      colors: '语义颜色',
      sizes: '预设尺寸',
      customSize: '自定义尺寸（buttonSize / inputWidth / inputTextSize）',
    },
    {
      colors: 'Colors',
      sizes: 'Preset Sizes',
      customSize: 'Custom Size (buttonSize / inputWidth / inputTextSize)',
    },
  )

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

      <h3 className="demo-title">{t.customSize}</h3>
      <Counter defaultValue={0} inputTextSize="18px" inputWidth="50px" buttonSize="36px" />
    </section>
  )
}
