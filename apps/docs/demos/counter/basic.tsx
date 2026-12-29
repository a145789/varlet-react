import { useState } from 'react'
import type { ReactNode } from 'react'
import { Counter } from 'varlet-react'

export default function CounterBasicDemo(): ReactNode {
  const [value, setValue] = useState<number | null>(2)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Usage</h3>
      <div className="demo-row gap-4">
        <Counter value={value} onValueChange={setValue} min={0} max={10} />
        <Counter defaultValue={10} min={0} max={100} step={5} />
      </div>
      <p className="demo-status">Value: {value ?? 'null'}</p>
    </section>
  )
}
