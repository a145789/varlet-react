import type { ReactNode } from 'react'
import { Counter } from 'varlet-react'

export default function CounterStatesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Disabled & ReadOnly</h3>
      <div className="demo-row gap-4">
        <Counter defaultValue={3} disabled />
        <Counter defaultValue={4} readOnly />
      </div>

      <h3 className="demo-title">Disable Direct Input</h3>
      <Counter defaultValue={5} min={1} max={10} allowInput={false} />
    </section>
  )
}
