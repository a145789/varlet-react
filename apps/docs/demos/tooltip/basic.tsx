import type { ReactNode } from 'react'
import { Button, Tooltip } from 'varlet-react'

export default function TooltipBasicDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Tooltip</h3>
      <div className="demo-row">
        <Tooltip content="Default tooltip with arrow">
          <Button color="primary">Hover or Focus</Button>
        </Tooltip>
        <Tooltip content="Tooltip without arrow" arrow={false}>
          <Button variant="tonal" color="primary">
            No Arrow
          </Button>
        </Tooltip>
        <Tooltip content="You will not see this" disabled>
          <Button variant="outlined">Disabled</Button>
        </Tooltip>
      </div>
    </section>
  )
}
