import type { ReactNode } from 'react'
import { Button, Tooltip } from 'varlet-react'

export default function TooltipPlacementDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Placement &amp; Alignment</h3>
      <div className="demo-row">
        <Tooltip content="Top side" side="top">
          <Button variant="tonal" size="small">
            Top
          </Button>
        </Tooltip>
        <Tooltip content="Bottom side" side="bottom">
          <Button variant="tonal" size="small">
            Bottom
          </Button>
        </Tooltip>
        <Tooltip content="Left side" side="left">
          <Button variant="tonal" size="small">
            Left
          </Button>
        </Tooltip>
        <Tooltip content="Right side" side="right">
          <Button variant="tonal" size="small">
            Right
          </Button>
        </Tooltip>
      </div>
      <div className="demo-row">
        <Tooltip content="Top start" side="top" align="start">
          <Button variant="outlined" size="small">
            Start
          </Button>
        </Tooltip>
        <Tooltip content="Top center" side="top" align="center">
          <Button variant="outlined" size="small">
            Center
          </Button>
        </Tooltip>
        <Tooltip content="Top end" side="top" align="end">
          <Button variant="outlined" size="small">
            End
          </Button>
        </Tooltip>
      </div>
    </section>
  )
}
