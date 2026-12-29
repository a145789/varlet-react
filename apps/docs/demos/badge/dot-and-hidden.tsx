import type { ReactNode } from 'react'
import { useState } from 'react'
import { Badge, Button, Icon } from 'varlet-react'

export default function BadgeDotAndHiddenDemo(): ReactNode {
  const [hidden, setHidden] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Dot &amp; Hidden</h3>
      <div className="demo-row">
        <Badge dot hidden={hidden}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-container-high">
            <Icon name="email-outline" size={20} />
          </div>
        </Badge>
        <Badge value={12} hidden={hidden} color="primary">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-container-high">
            <Icon name="cart-outline" size={20} />
          </div>
        </Badge>
        <Button variant="outlined" size="small" onClick={() => setHidden((prev) => !prev)}>
          {hidden ? 'Show Badges' : 'Hide Badges'}
        </Button>
      </div>
    </section>
  )
}
