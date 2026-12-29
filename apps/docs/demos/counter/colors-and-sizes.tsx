import type { ReactNode } from 'react'
import { Counter } from 'varlet-react'

export default function CounterColorsAndSizesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Colors</h3>
      <div className="demo-row gap-4">
        <Counter defaultValue={1} color="primary" />
        <Counter defaultValue={2} color="info" />
        <Counter defaultValue={3} color="success" />
        <Counter defaultValue={4} color="warning" />
        <Counter defaultValue={5} color="danger" />
      </div>

      <h3 className="demo-title">Sizes</h3>
      <div className="demo-row gap-4">
        <Counter defaultValue={1} size="small" />
        <Counter defaultValue={2} size="normal" />
        <Counter defaultValue={3} size="large" />
      </div>
    </section>
  )
}
