import type { ReactNode } from 'react'
import { Cell } from 'varlet-react'

export default function CellBasicDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Usage</h3>
      <div className="overflow-hidden rounded-2xl bg-surface-container-low">
        <Cell title="Account" extra="Active" />
        <Cell title="Notifications" description="Email, push and SMS alerts" extra="On" />
      </div>
    </section>
  )
}
