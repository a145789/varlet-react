import type { ReactNode } from 'react'
import { Card } from 'varlet-react'

export default function CardHorizontalDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Horizontal Layout &amp; Ripple</h3>
      <Card
        variant="outlined"
        layout="row"
        src="https://varletjs.org/cat.jpg"
        alt="Card thumbnail"
        imageWidth={112}
        fit="cover"
        title="Row Card"
        subtitle="Interactive"
        description="Tap to preview the MD3 ripple effect."
        ripple
      />
    </section>
  )
}
