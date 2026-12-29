import type { ReactNode } from 'react'
import { Avatar, Button, Card, Space } from 'varlet-react'

export default function CardCompoundDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Compound Components</h3>
      <Card variant="outlined">
        <Card.Header className="flex items-center gap-3">
          <Avatar color="var(--color-primary)" size="small">
            V
          </Avatar>
          <div>
            <div className="text-sm font-medium text-on-surface">Release Notes</div>
            <div className="text-xs text-on-surface-variant">Updated 2 hours ago</div>
          </div>
        </Card.Header>
        <Card.Body className="text-sm text-on-surface-variant">
          Compose custom headers, bodies, and footers with Card.Header, Card.Body, and Card.Footer.
        </Card.Body>
        <Card.Footer className="flex justify-end">
          <Space size="small">
            <Button variant="text" size="small">
              Dismiss
            </Button>
            <Button variant="tonal" color="primary" size="small">
              View Changes
            </Button>
          </Space>
        </Card.Footer>
      </Card>
    </section>
  )
}
