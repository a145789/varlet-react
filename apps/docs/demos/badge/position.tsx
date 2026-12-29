import type { ReactNode } from 'react'
import { Badge } from 'varlet-react'

export default function BadgePositionDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Position &amp; Offset</h3>
      <div className="demo-row gap-4">
        <Badge value={3} position="right-top">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-xs text-on-surface-variant">
            RT
          </div>
        </Badge>
        <Badge value={3} position="right-bottom">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-xs text-on-surface-variant">
            RB
          </div>
        </Badge>
        <Badge value={3} position="left-top">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-xs text-on-surface-variant">
            LT
          </div>
        </Badge>
        <Badge value={3} position="left-bottom">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-xs text-on-surface-variant">
            LB
          </div>
        </Badge>
        <Badge dot position="right-top" offsetX={-4} offsetY={4}>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high text-xs text-on-surface-variant">
            Off
          </div>
        </Badge>
      </div>
    </section>
  )
}
