import { useState } from 'react'
import type { ReactNode } from 'react'
import { Slider } from 'varlet-react'

export default function SliderRangeDemo(): ReactNode {
  const [range, setRange] = useState<readonly number[]>([20, 75])

  return (
    <section className="demo-section">
      <h3 className="demo-title">Range Selection</h3>
      <Slider
        value={range}
        onValueChange={(next) => {
          if (Array.isArray(next)) setRange(next)
        }}
      />
      <p className="demo-status">Range: [{range.join(', ')}]</p>
    </section>
  )
}
