import type { ReactNode } from 'react'
import { Button, Icon } from 'varlet-react'

export default function ButtonIconsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Icons</h3>
      <div className="demo-row">
        <Button color="primary" startIcon={<Icon name="plus" />}>
          Create
        </Button>
        <Button variant="tonal" color="info" endIcon={<Icon name="arrow-right" />}>
          Continue
        </Button>
        <Button variant="outlined" color="danger" startIcon={<Icon name="trash-can-outline" />}>
          Delete
        </Button>
      </div>
    </section>
  )
}
