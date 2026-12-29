import type { ReactNode } from 'react'
import { Button, Tooltip } from 'varlet-react'

const COLORS = ['default', 'primary', 'info', 'success', 'warning', 'danger'] as const

export default function TooltipColorsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Colors</h3>
      <div className="demo-row">
        {COLORS.map((color) => (
          <Tooltip key={color} content={`${color} tooltip`} color={color}>
            <Button variant="tonal" color={color} size="small">
              {color}
            </Button>
          </Tooltip>
        ))}
      </div>
    </section>
  )
}
