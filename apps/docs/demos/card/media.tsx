import type { ReactNode } from 'react'
import { Button, Card, Space } from 'varlet-react'

export default function CardMediaDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Media &amp; Extra Actions</h3>
      <Card
        variant="elevated"
        src="https://varletjs.org/cat.jpg"
        alt="Sleeping cat"
        imageHeight={160}
        title="Varlet Design"
        subtitle="Material Design 3"
        description="Lightweight mobile-first React 19 components styled with Tailwind CSS v4."
        extra={
          <Space size="small">
            <Button variant="text" color="primary" size="small">
              Learn More
            </Button>
            <Button color="primary" size="small">
              Explore
            </Button>
          </Space>
        }
      />
    </section>
  )
}
