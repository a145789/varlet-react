import type { ReactNode } from 'react'
import { Button } from 'varlet-react'

export default function ButtonSizesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Sizes</h3>
      <div className="demo-row">
        <Button color="primary" size="mini">
          Mini
        </Button>
        <Button color="primary" size="small">
          Small
        </Button>
        <Button color="primary" size="normal">
          Normal
        </Button>
        <Button color="primary" size="large">
          Large
        </Button>
      </div>
    </section>
  )
}
