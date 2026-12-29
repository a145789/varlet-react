import type { ReactNode } from 'react'
import { Badge, Button, Icon } from 'varlet-react'

export default function BadgeBasicDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic &amp; Max Value</h3>
      <div className="demo-row">
        <Badge value={5} />
        <Badge value={42} color="primary" />
        <Badge value={120} maxValue={99} />
        <Badge value="NEW" color="success" />
      </div>
      <div className="demo-row mt-2">
        <Badge value={8}>
          <Button variant="tonal" color="primary">
            Messages
          </Button>
        </Badge>
        <Badge value={120} maxValue={99}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-container-high">
            <Icon name="bell-outline" size={20} />
          </div>
        </Badge>
      </div>
    </section>
  )
}
