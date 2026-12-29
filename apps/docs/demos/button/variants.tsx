import type { ReactNode } from 'react'
import { Button } from 'varlet-react'

export default function ButtonVariantsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Variants</h3>
      <div className="demo-row">
        <Button variant="filled" color="primary">
          Filled
        </Button>
        <Button variant="tonal" color="primary">
          Tonal
        </Button>
        <Button variant="outlined" color="primary">
          Outlined
        </Button>
        <Button variant="text" color="primary">
          Text
        </Button>
        <Button variant="elevated" color="primary">
          Elevated
        </Button>
      </div>
    </section>
  )
}
