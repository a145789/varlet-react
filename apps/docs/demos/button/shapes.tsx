import type { ReactNode } from 'react'
import { Button, Icon } from 'varlet-react'

export default function ButtonShapesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Shapes &amp; Block</h3>
      <div className="demo-row">
        <Button color="primary" shape="pill">
          Pill
        </Button>
        <Button color="primary" shape="round" aria-label="Favorite">
          <Icon name="heart" />
        </Button>
        <Button variant="tonal" color="primary" shape="fab" aria-label="Add">
          <Icon name="plus" />
        </Button>
      </div>
      <Button color="primary" block>
        Block Button
      </Button>
    </section>
  )
}
