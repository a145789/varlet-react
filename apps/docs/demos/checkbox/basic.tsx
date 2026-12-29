import { useState } from 'react'
import type { ReactNode } from 'react'
import { Checkbox } from 'varlet-react'

export default function CheckboxBasicDemo(): ReactNode {
  const [checked, setChecked] = useState(true)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Usage</h3>
      <div className="demo-row gap-5">
        <Checkbox checked={checked} onCheckedChange={setChecked}>
          Accept terms
        </Checkbox>
        <Checkbox defaultChecked disabled>
          Disabled
        </Checkbox>
        <Checkbox defaultChecked readOnly>
          ReadOnly
        </Checkbox>
      </div>
      <p className="demo-status">Checked: {checked ? 'true' : 'false'}</p>
    </section>
  )
}
