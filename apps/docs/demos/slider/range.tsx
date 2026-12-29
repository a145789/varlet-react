import { useState } from 'react'
import type { ReactNode } from 'react'
import { Slider } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SliderRangeDemo(): ReactNode {
  const [range, setRange] = useState<readonly number[]>([24, 68])
  const [committed, setCommitted] = useState<string>('')
  const [signedValue, setSignedValue] = useState<number>(0)
  const t = useDemoLocale(
    {
      dual: '双滑块范围选择',
      rangeLabel: '当前范围',
      committedLabel: '已提交值',
      minMax: '取值范围（-50 ~ 210）',
    },
    {
      dual: 'Dual Thumb Range',
      rangeLabel: 'Range',
      committedLabel: 'Committed',
      minMax: 'Range (-50 to 210)',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.dual}</h3>
      <Slider
        value={range}
        onValueChange={(next) => {
          if (Array.isArray(next)) setRange(next)
        }}
        onValueCommitted={(next) => {
          if (Array.isArray(next)) setCommitted(`[${next.join(', ')}]`)
        }}
      />
      <p className="demo-status">
        {t.rangeLabel}: [{range.join(', ')}]
        {committed ? ` | ${t.committedLabel}: ${committed}` : ''}
      </p>

      <h3 className="demo-title">{t.minMax}</h3>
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
