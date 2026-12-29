import type { ReactNode } from 'react'
import { Button } from 'varlet-react'

export default function ButtonColorsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Colors</h3>
      <div className="demo-row">
        <Button color="default">Default</Button>
        <Button color="primary">Primary</Button>
        <Button color="info">Info</Button>
        <Button color="success">Success</Button>
        <Button color="warning">Warning</Button>
        <Button color="danger">Danger</Button>
      </div>
    </section>
  )
}
