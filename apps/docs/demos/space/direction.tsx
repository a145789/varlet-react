import type { ReactNode } from 'react'
import { Button, Space } from 'varlet-react'

export default function SpaceDirectionDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Direction &amp; Inline</h3>
      <Space direction="column" size="small">
        <Button block color="primary">
          Primary Action
        </Button>
        <Button block variant="tonal" color="primary">
          Secondary Action
        </Button>
        <Button block variant="outlined">
          Cancel
        </Button>
      </Space>
      <div className="mt-3 text-sm text-on-surface-variant">
        <span>Inline: </span>
        <Space inline size={6}>
          <Button size="mini" color="info">
            A
          </Button>
          <Button size="mini" color="info">
            B
          </Button>
        </Space>
      </div>
    </section>
  )
}
