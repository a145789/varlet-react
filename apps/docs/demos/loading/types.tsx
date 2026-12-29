import type { ReactNode } from 'react'
import { Loading } from 'varlet-react'

export default function LoadingTypesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Types</h3>
      <div className="demo-row gap-6">
        <Loading type="circle" />
        <Loading type="wave" />
        <Loading type="dots" />
      </div>
    </section>
  )
}
