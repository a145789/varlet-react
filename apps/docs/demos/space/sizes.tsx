import type { ReactNode } from 'react'
import { Button, Space } from 'varlet-react'

export default function SpaceSizesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Sizes &amp; Tuple Gap</h3>
      <div className="flex flex-col gap-3">
        <Space size="mini">
          <Button size="mini">Mini</Button>
          <Button size="mini">Mini</Button>
          <Button size="mini">Mini</Button>
        </Space>
        <Space size="small">
          <Button size="small">Small</Button>
          <Button size="small">Small</Button>
        </Space>
        <Space size="large">
          <Button size="small" color="primary">
            Large
          </Button>
          <Button size="small" color="primary">
            Large
          </Button>
        </Space>
        <Space size={[8, 24]}>
          <Button size="small" variant="tonal">
            Row 8 / Col 24
          </Button>
          <Button size="small" variant="tonal">
            Row 8 / Col 24
          </Button>
          <Button size="small" variant="tonal">
            Row 8 / Col 24
          </Button>
        </Space>
      </div>
    </section>
  )
}
