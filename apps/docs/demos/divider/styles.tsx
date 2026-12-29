import type { ReactNode } from 'react'
import { Divider } from 'varlet-react'

export default function DividerStylesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Dashed, Hairline &amp; Inset</h3>
      <div className="flex flex-col gap-4 text-sm text-on-surface-variant">
        <div>
          <span className="mb-2 block">Dashed</span>
          <Divider dashed />
        </div>
        <div>
          <span className="mb-2 block">Hairline (0.5px)</span>
          <Divider hairline />
        </div>
        <div>
          <span className="mb-2 block">Inset (default)</span>
          <Divider inset />
        </div>
        <div>
          <span className="mb-2 block">Inset (32px)</span>
          <Divider inset={32} />
        </div>
        <div>
          <span className="mb-2 block">Dashed with Description</span>
          <Divider dashed description="More Details" />
        </div>
      </div>
    </section>
  )
}
