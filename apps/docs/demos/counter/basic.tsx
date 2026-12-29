import { useState } from 'react'
import type { ReactNode } from 'react'
import { Counter } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function CounterBasicDemo(): ReactNode {
  const [value, setValue] = useState<number | null>(2)
  const [rangeVal, setRangeVal] = useState<number | null>(0)
  const [stepVal, setStepVal] = useState<number | null>(10)
  const t = useDemoLocale(
    {
      basic: '基础用法',
      range: '限制范围（0 ~ 5）',
      step: '设置步长（step = 10）',
      status: '当前值',
    },
    {
      basic: 'Basic Usage',
      range: 'Min & Max Range (0–5)',
      step: 'Step Size (step = 10)',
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
      <Counter value={stepVal} onValueChange={setStepVal} min={0} max={100} step={10} />
    </section>
  )
}
