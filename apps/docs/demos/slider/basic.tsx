import { useState } from 'react'
import type { ReactNode } from 'react'
import { Slider } from 'varlet-react'

export default function SliderBasicDemo(): ReactNode {
  const [value, setValue] = useState<number>(36)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Usage</h3>
      <Slider
        value={value}
        onValueChange={(next) => {
          if (typeof next === 'number') setValue(next)
        }}
      />
      <p className="demo-status">Value: {value}</p>

      <h3 className="demo-title">Disabled & ReadOnly</h3>
      <Slider defaultValue={55} disabled />
      <Slider defaultValue={75} readOnly />
    </section>
  )
}
