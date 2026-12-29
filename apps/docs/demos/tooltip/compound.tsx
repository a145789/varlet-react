import type { ReactNode } from 'react'
import { Button, Icon, Tooltip } from 'varlet-react'

export default function TooltipCompoundDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Compound Components</h3>
      <div className="demo-row">
        <Tooltip.Provider delay={150}>
          <Tooltip.Root>
            <Tooltip.Trigger render={<span className="inline-flex" />}>
              <Button
                variant="elevated"
                color="primary"
                startIcon={<Icon name="information-outline" />}
              >
                Details
              </Button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner side="top" sideOffset={8}>
                <Tooltip.Popup color="primary">
                  Custom compound popup
                  <Tooltip.Arrow color="primary" />
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Tooltip.Provider>
      </div>
    </section>
  )
}
