import { useState } from 'react'
import type { ReactNode } from 'react'
import { Slider } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  vertical: '垂直方向',
  colors: '垂直语义色',
  disabled: '垂直禁用',
}

const EN = {
  vertical: 'Vertical',
  colors: 'Vertical Colors',
  disabled: 'Vertical Disabled',
}

export default function SliderVerticalDemo(): ReactNode {
  const [single, setSingle] = useState<number>(50)
  const [range, setRange] = useState<readonly number[]>([7, 64])
  const [colored, setColored] = useState<number>(65)
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.vertical}</h3>
      <div className="flex items-center justify-around py-4">
        <div className="h-[240px]">
          <Slider
            direction="vertical"
            value={single}
            aria-label={t.vertical}
            onValueChange={(next) => {
              if (typeof next === 'number') setSingle(next)
            }}
          />
        </div>
        <div className="h-[240px]">
          <Slider
            direction="vertical"
            labelVisible="always"
            value={range}
            aria-label={t.vertical}
            onValueChange={(next) => {
              if (Array.isArray(next)) setRange(next)
            }}
          />
        </div>
      </div>

      <h3 className="demo-title">{t.colors}</h3>
      <div className="flex items-center justify-around py-4">
        <div className="h-[180px]">
          <Slider
            direction="vertical"
            color="success"
            value={colored}
            aria-label="Success vertical"
            onValueChange={(next) => {
              if (typeof next === 'number') setColored(next)
            }}
          />
        </div>
        <div className="h-[180px]">
          <Slider
            direction="vertical"
            color="warning"
            defaultValue={45}
            aria-label="Warning vertical"
          />
        </div>
        <div className="h-[180px]">
          <Slider direction="vertical" defaultValue={35} disabled aria-label={t.disabled} />
        </div>
      </div>

      <h3 className="demo-title">{t.disabled}</h3>
      <div className="flex items-center justify-around py-2">
        <div className="h-[140px]">
          <Slider direction="vertical" defaultValue={50} disabled aria-label={t.disabled} />
        </div>
      </div>
    </section>
  )
}
