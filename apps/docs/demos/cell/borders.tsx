import type { ReactNode } from 'react'
import { Cell, Icon } from 'varlet-react'

export default function CellBordersDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Borders &amp; Border Offset</h3>
      <div className="overflow-hidden rounded-2xl bg-surface-container-low">
        <Cell
          title="Wi-Fi"
          icon={<Icon name="wifi" size={20} />}
          extra="Connected"
          border
          borderOffset={48}
        />
        <Cell
          title="Privacy"
          icon={<Icon name="lock" size={20} />}
          extra={<Icon name="chevron-right" size={18} />}
          border
        />
        <Cell title="About" description="Version 1.0.0" />
      </div>
    </section>
  )
}
