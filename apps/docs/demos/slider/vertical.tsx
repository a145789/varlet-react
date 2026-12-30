import { useState } from 'react'
import type { ReactNode } from 'react'
import { Slider } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SliderVerticalDemo(): ReactNode {
  const [single, setSingle] = useState<number>(50)
  const [range, setRange] = useState<readonly number[]>([20, 75])
  const [colored, setColored] = useState<number>(65)
  const t = useDemoLocale(
    {
      single: '垂直单滑块',
      range: '垂直范围滑块（常显标签）',
      colors: '垂直语义色与禁用',
      valueLabel: '当前值',
      rangeLabel: '范围',
    },
    {
      single: 'Vertical Single Slider',
      range: 'Vertical Range (Always Label)',
      colors: 'Vertical Colors & Disabled',
      valueLabel: 'Value',
      rangeLabel: 'Range',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.single}</h3>
      <div className="flex items-center justify-around py-4">
        <div className="h-[200px]">
          <Slider
            direction="vertical"
            value={single}
            aria-label={t.single}
            onValueChange={(next) => {
              if (typeof next === 'number') setSingle(next)
            }}
          />
        </div>
      </div>

      <h3 className="demo-title">{t.range}</h3>
      <div className="flex items-center justify-around py-4">
        <div className="h-[200px]">
          <Slider
            direction="vertical"
            labelVisible="always"
            value={range}
            aria-label={t.range}
            onValueChange={(next) => {
              if (Array.isArray(next)) setRange(next)
            }}
          />
        </div>
      </div>
      <p className="demo-status">
        {t.valueLabel}: {single} | {t.rangeLabel}: [{range.join(', ')}]
      </p>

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
          <Slider direction="vertical" defaultValue={35} disabled aria-label="Disabled vertical" />
        </div>
      </div>
    </section>
  )
}
