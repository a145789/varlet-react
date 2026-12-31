import { useState } from 'react'
import type { ReactNode } from 'react'
import { Slider } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  dualThumb: '双滑块',
  range: '选择范围',
}

const EN = {
  dualThumb: 'Dual Thumbs',
  range: 'Range',
}

export default function SliderRangeDemo(): ReactNode {
  const [range, setRange] = useState<readonly number[]>([24, 50])
  const [signedValue, setSignedValue] = useState<number>(0)
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.dualThumb}</h3>
      <Slider
        value={range}
        onValueChange={(next) => {
          if (Array.isArray(next)) setRange(next)
        }}
      />

      <h3 className="demo-title">{t.range}</h3>
      <div className="pt-6">
        <Slider
          value={signedValue}
          min={-50}
          max={210}
          labelVisible="always"
          onValueChange={(next) => {
            if (typeof next === 'number') setSignedValue(next)
          }}
        />
      </div>
    </section>
  )
}
