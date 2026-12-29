import type { ReactNode } from 'react'
import { Switch } from 'varlet-react'

export default function SwitchColorsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Colors</h3>
      <div className="demo-row gap-4">
        <Switch defaultChecked color="primary" />
        <Switch defaultChecked color="info" />
        <Switch defaultChecked color="success" />
        <Switch defaultChecked color="warning" />
        <Switch defaultChecked color="danger" />
      </div>
    </section>
  )
}
