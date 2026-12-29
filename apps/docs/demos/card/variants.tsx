import type { ReactNode } from 'react'
import { Card } from 'varlet-react'

export default function CardVariantsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Variants</h3>
      <div className="flex flex-col gap-3">
        <Card
          variant="elevated"
          title="Elevated Card"
          subtitle="Default MD3 variant"
          description="Uses subtle surface container elevation to separate content from the canvas."
        />
        <Card
          variant="filled"
          title="Filled Card"
          subtitle="Surface container fill"
          description="Lower visual emphasis than elevated cards with no drop shadow."
        />
        <Card
          variant="outlined"
          title="Outlined Card"
          subtitle="Hairline border"
          description="Framed with an outline token for crisp grouping in dense layouts."
        />
      </div>
    </section>
  )
}
