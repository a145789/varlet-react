import type { ReactNode } from 'react'
import { Button, Space } from 'varlet-react'

export default function SpaceBasicDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Usage &amp; Wrap</h3>
      <Space>
        <Button color="primary">Item 1</Button>
        <Button color="primary">Item 2</Button>
        <Button color="primary">Item 3</Button>
        <Button variant="tonal" color="primary">
          Item 4
        </Button>
        <Button variant="tonal" color="primary">
          Item 5
        </Button>
      </Space>
    </section>
  )
}
