import type { ReactNode } from 'react'
import { Switch } from 'varlet-react'

export default function SwitchSizesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Sizes</h3>
      <div className="demo-row gap-4">
        <Switch defaultChecked size="small" />
        <Switch defaultChecked size="normal" />
        <Switch defaultChecked size="large" />
      </div>
    </section>
  )
}
