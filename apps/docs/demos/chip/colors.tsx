import type { ReactNode } from 'react'
import { Chip } from 'varlet-react'

const colors = ['default', 'primary', 'info', 'success', 'warning', 'danger'] as const

export default function ChipColorsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Semantic Colors</h3>
      <div className="demo-row">
        {colors.map((color) => (
          <Chip key={color} variant="filled" color={color}>
            {color}
          </Chip>
        ))}
      </div>
      <div className="demo-row mt-1">
        {colors.map((color) => (
          <Chip key={color} variant="tonal" color={color}>
            {color}
          </Chip>
        ))}
      </div>
      <div className="demo-row mt-1">
        {colors.map((color) => (
          <Chip key={color} variant="outlined" color={color}>
            {color}
          </Chip>
        ))}
      </div>
    </section>
  )
}
