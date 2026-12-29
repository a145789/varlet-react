import type { ReactNode } from 'react'
import { Fab } from 'varlet-react'

const COLORS = ['default', 'primary', 'info', 'success', 'warning', 'danger'] as const

export default function FabColorsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Colors</h3>
      <div className="grid grid-cols-3 gap-3">
        {COLORS.map((color) => (
          <div
            key={color}
            className="flex flex-col items-center gap-2 rounded-xl border border-outline/20 bg-surface-container-low p-3"
          >
            <Fab fixed={false} color={color} />
            <span className="text-xs text-on-surface-variant">{color}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
