import type { ReactNode } from 'react'
import { Chip } from 'varlet-react'

export default function ChipVariantsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Variants</h3>
      <div className="demo-row">
        <Chip variant="filled" color="primary">
          Filled
        </Chip>
        <Chip variant="tonal" color="primary">
          Tonal
        </Chip>
        <Chip variant="outlined" color="primary">
          Outlined
        </Chip>
      </div>
    </section>
  )
}
