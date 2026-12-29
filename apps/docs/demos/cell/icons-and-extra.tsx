import type { ReactNode } from 'react'
import { useState } from 'react'
import { Badge, Cell, Icon, Switch } from 'varlet-react'

export default function CellIconsAndExtraDemo(): ReactNode {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Icons &amp; Extra Slots</h3>
      <div className="overflow-hidden rounded-2xl bg-surface-container-low">
        <Cell
          title="Profile"
          description="Edit your public info"
          icon={<Icon name="account-circle" size={22} color="var(--color-primary)" />}
          extra={<Icon name="chevron-right" size={20} />}
          border
        />
        <Cell
          title="Messages"
          icon={<Icon name="email-outline" size={22} color="var(--color-info)" />}
          extra={<Badge value={6} color="danger" />}
          border
        />
        <Cell
          title="Dark Mode"
          icon={<Icon name="palette" size={22} color="var(--color-warning)" />}
          extra={<Switch checked={darkMode} onCheckedChange={setDarkMode} />}
        />
      </div>
    </section>
  )
}
