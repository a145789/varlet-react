import { useState } from 'react'
import type { ReactNode } from 'react'
import { Switch } from 'varlet-react'

export default function SwitchBasicDemo(): ReactNode {
  const [checked, setChecked] = useState(true)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Usage</h3>
      <div className="demo-row gap-4">
        <Switch checked={checked} onCheckedChange={setChecked} />
        <Switch defaultChecked={false} />
      </div>
      <p className="demo-status">Controlled state: {checked ? 'ON' : 'OFF'}</p>
    </section>
  )
}
