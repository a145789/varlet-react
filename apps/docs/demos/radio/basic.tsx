import { useState } from 'react'
import type { ReactNode } from 'react'
import { Radio, RadioGroup } from 'varlet-react'

export default function RadioBasicDemo(): ReactNode {
  const [value, setValue] = useState<string | number>('react')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Usage</h3>
      <RadioGroup value={value} onValueChange={setValue}>
        <Radio value="react">React 19</Radio>
        <Radio value="base-ui">Base UI</Radio>
        <Radio value="tailwind">Tailwind CSS</Radio>
      </RadioGroup>
      <p className="demo-status">Selected: {value}</p>

      <h3 className="demo-title">Disabled & ReadOnly</h3>
      <div className="demo-row gap-5">
        <RadioGroup defaultValue="a" disabled>
          <Radio value="a">Disabled A</Radio>
          <Radio value="b">Disabled B</Radio>
        </RadioGroup>
        <RadioGroup defaultValue="x" readOnly>
          <Radio value="x">ReadOnly X</Radio>
          <Radio value="y">ReadOnly Y</Radio>
        </RadioGroup>
      </div>
    </section>
  )
}
