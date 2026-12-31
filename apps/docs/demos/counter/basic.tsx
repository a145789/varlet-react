import { useState } from 'react'
import type { ReactNode } from 'react'
import { Counter } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  range: '设置取值范围',
  step: '设置步长',
  toFixed: '保留小数',
}

const EN = {
  basicUsage: 'Basic Usage',
  range: 'Set Value Range',
  step: 'Set Step',
  toFixed: 'Decimal Length',
}

export default function CounterBasicDemo(): ReactNode {
  const [value, setValue] = useState<number | null>(0)
  const [rangeVal, setRangeVal] = useState<number | null>(0)
  const [stepVal, setStepVal] = useState<number | null>(0)
  const [decimalVal, setDecimalVal] = useState<number | null>(0)
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basicUsage}</h3>
      <Counter value={value} onValueChange={setValue} />

      <h3 className="demo-title">{t.range}</h3>
      <Counter value={rangeVal} onValueChange={setRangeVal} min={0} max={5} />

      <h3 className="demo-title">{t.step}</h3>
      <Counter value={stepVal} onValueChange={setStepVal} step={10} />

      <h3 className="demo-title">{t.toFixed}</h3>
      <Counter value={decimalVal} onValueChange={setDecimalVal} step={0.1} decimalLength={1} />
    </section>
  )
}
