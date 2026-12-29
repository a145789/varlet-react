import type { ReactNode } from 'react'
import { Divider } from 'varlet-react'

export default function DividerBasicDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Usage</h3>
      <div className="flex flex-col gap-3 text-sm text-on-surface">
        <span>Section A</span>
        <Divider />
        <span>Section B</span>
        <Divider description="OR" />
        <span>Section C</span>
        <Divider>Custom Content</Divider>
      </div>
    </section>
  )
}
