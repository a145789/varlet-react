import type { ReactNode } from 'react'
import { Counter } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function CounterColorsAndSizesDemo(): ReactNode {
  const t = useDemoLocale(
    {
      colors: '语义颜色',
      sizes: '不同尺寸',
    },
    {
      colors: 'Colors',
      sizes: 'Sizes',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.colors}</h3>
      <div className="demo-row gap-4">
        <Counter defaultValue={1} color="primary" />
        <Counter defaultValue={2} color="info" />
        <Counter defaultValue={3} color="success" />
        <Counter defaultValue={4} color="warning" />
        <Counter defaultValue={5} color="danger" />
      </div>

      <h3 className="demo-title">{t.sizes}</h3>
      <div className="demo-row gap-4">
        <Counter defaultValue={1} size="small" />
        <Counter defaultValue={2} size="normal" />
        <Counter defaultValue={3} size="large" />
      </div>
    </section>
  )
}
