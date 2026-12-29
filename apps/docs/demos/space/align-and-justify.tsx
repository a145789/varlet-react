import type { ReactNode } from 'react'
import { Space } from 'varlet-react'

export default function SpaceAlignAndJustifyDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Align &amp; Justify</h3>
      <Space
        justify="space-between"
        align="center"
        className="rounded-xl bg-surface-container p-3 text-xs text-on-surface"
      >
        <span className="rounded-lg bg-primary-container px-2.5 py-1 text-on-primary-container">
          Start
        </span>
        <span className="rounded-lg bg-primary-container px-2.5 py-3 text-on-primary-container">
          Center
        </span>
        <span className="rounded-lg bg-primary-container px-2.5 py-2 text-on-primary-container">
          End
        </span>
      </Space>
      <Space
        justify="space-around"
        align="end"
        className="rounded-xl bg-surface-container p-3 text-xs text-on-surface"
      >
        <span className="rounded-lg bg-info-container px-2.5 py-1 text-on-info-container">1</span>
        <span className="rounded-lg bg-info-container px-2.5 py-4 text-on-info-container">2</span>
        <span className="rounded-lg bg-info-container px-2.5 py-2 text-on-info-container">3</span>
      </Space>
    </section>
  )
}
