import type { ReactNode } from 'react'
import { Divider } from 'varlet-react'

export default function DividerVerticalDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Vertical</h3>
      <div className="flex items-center gap-3 text-sm text-on-surface">
        <span>Home</span>
        <Divider orientation="vertical" />
        <span>Components</span>
        <Divider orientation="vertical" dashed />
        <span>Divider</span>
      </div>
    </section>
  )
}
