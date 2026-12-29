import { useState } from 'react'
import type { ReactNode } from 'react'
import { Checkbox, CheckboxGroup } from 'varlet-react'

export default function CheckboxGroupDemo(): ReactNode {
  const [value, setValue] = useState<string[]>(['react', 'tailwind'])

  return (
    <section className="demo-section">
      <h3 className="demo-title">Checkbox Group</h3>
      <CheckboxGroup value={value} onValueChange={setValue} direction="vertical">
        <Checkbox value="react" color="primary">
          React 19
        </Checkbox>
        <Checkbox value="base-ui" color="info">
          Base UI
        </Checkbox>
        <Checkbox value="tailwind" color="success">
          Tailwind CSS v4
        </Checkbox>
      </CheckboxGroup>
      <p className="demo-status">Value: [{value.join(', ')}]</p>
    </section>
  )
}
