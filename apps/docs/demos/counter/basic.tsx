import { useState } from 'react'
import type { ReactNode } from 'react'
import { Counter } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function CounterBasicDemo(): ReactNode {
  const [value, setValue] = useState<number | null>(0)
  const [rangeVal, setRangeVal] = useState<number | null>(0)
  const [stepVal, setStepVal] = useState<number | null>(0)
  const [decimalVal, setDecimalVal] = useState<number | null>(0)
  const t = useDemoLocale(
    {
      basic: '基础用法',
      range: '限制范围（0 ~ 5）',
      step: '设置步长（step = 10）',
      decimal: '小数位数（decimalLength = 1）',
      status: '当前值',
    },
    {
      basic: 'Basic Usage',
      range: 'Min & Max Range (0–5)',
      step: 'Step Size (step = 10)',
      decimal: 'Decimal Length (decimalLength = 1)',
      status: 'Value',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basic}</h3>
      <Counter value={value} onValueChange={setValue} />
      <p className="demo-status">
        {t.status}: {value ?? 'null'}
      </p>

      <h3 className="demo-title">{t.range}</h3>
      <Counter value={rangeVal} onValueChange={setRangeVal} min={0} max={5} />

      <h3 className="demo-title">{t.step}</h3>
      <Counter value={stepVal} onValueChange={setStepVal} step={10} />

      <h3 className="demo-title">{t.decimal}</h3>
      <Counter value={decimalVal} onValueChange={setDecimalVal} step={0.1} decimalLength={1} />
    </section>
  )
}
