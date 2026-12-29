import type { ReactNode } from 'react'
import { useState } from 'react'
import { Cell, Icon } from 'varlet-react'

export default function CellInteractiveDemo(): ReactNode {
  const [count, setCount] = useState(0)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Clickable, Ripple &amp; Disabled</h3>
      <div className="overflow-hidden rounded-2xl bg-surface-container-low">
        <Cell
          title="Tap with Ripple"
          description={`Clicked ${count} time${count === 1 ? '' : 's'}`}
          icon={<Icon name="fire" size={20} color="var(--color-primary)" />}
          extra={<Icon name="chevron-right" size={18} />}
          clickable
          ripple
          border
          onClick={() => setCount((prev) => prev + 1)}
        />
        <Cell
          title="Disabled Item"
          description="Cannot be clicked"
          icon={<Icon name="cog" size={20} />}
          clickable
          disabled
        />
      </div>
    </section>
  )
}
