import type { ReactNode } from 'react'
import { Slider } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SliderColorsDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '语义颜色',
    },
    {
      title: 'Colors',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <Slider defaultValue={80} color="primary" />
        <Slider defaultValue={65} color="info" />
        <Slider defaultValue={50} color="success" />
        <Slider defaultValue={35} color="warning" />
        <Slider defaultValue={20} color="danger" />
      </div>
    </section>
  )
}
