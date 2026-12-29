import type { ReactNode } from 'react'
import { Badge } from 'varlet-react'

const colors = ['default', 'primary', 'info', 'success', 'warning', 'danger'] as const

export default function BadgeColorsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Semantic Colors</h3>
      <div className="demo-row">
        {colors.map((color) => (
          <Badge key={color} color={color} value={color} />
        ))}
      </div>
      <div className="demo-row mt-2">
        {colors.map((color) => (
          <Badge key={color} color={color} dot>
            <div className="h-9 w-9 rounded-lg bg-surface-container-high" />
          </Badge>
        ))}
      </div>
    </section>
  )
}
