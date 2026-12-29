import type { ReactNode } from 'react'
import { Switch } from 'varlet-react'

export default function SwitchStatesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Loading, Disabled & ReadOnly</h3>
      <div className="demo-row gap-4">
        <div className="flex flex-col items-center gap-1">
          <Switch defaultChecked loading />
          <span className="text-xs text-on-surface-variant">Loading</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Switch defaultChecked disabled />
          <span className="text-xs text-on-surface-variant">Disabled</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Switch defaultChecked={false} disabled />
          <span className="text-xs text-on-surface-variant">Disabled Off</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Switch defaultChecked readOnly />
          <span className="text-xs text-on-surface-variant">ReadOnly</span>
        </div>
      </div>
    </section>
  )
}
