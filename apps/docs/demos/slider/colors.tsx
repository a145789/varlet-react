import type { ReactNode } from 'react'
import { Slider } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '语义颜色',
}

const EN = {
  title: 'Colors',
}

export default function SliderColorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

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
