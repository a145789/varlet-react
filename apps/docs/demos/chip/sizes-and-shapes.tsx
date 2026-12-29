import type { ReactNode } from 'react'
import { Chip } from 'varlet-react'

export default function ChipSizesAndShapesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Sizes, Shapes &amp; Block</h3>
      <div className="demo-row">
        <Chip size="mini" color="primary">
          Mini
        </Chip>
        <Chip size="small" color="primary">
          Small
        </Chip>
        <Chip size="normal" color="primary">
          Normal
        </Chip>
        <Chip size="large" color="primary">
          Large
        </Chip>
      </div>
      <div className="demo-row mt-1">
        <Chip round={false} variant="tonal" color="info">
          Rounded Rect
        </Chip>
        <Chip block variant="outlined" color="primary">
          Block Chip
        </Chip>
      </div>
    </section>
  )
}
