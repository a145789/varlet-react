import type { ReactNode } from 'react'
import { Loading } from 'varlet-react'

export default function LoadingSizesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Sizes</h3>
      <div className="demo-row gap-5">
        <Loading type="circle" size="mini" />
        <Loading type="circle" size="small" />
        <Loading type="circle" size="normal" />
        <Loading type="circle" size="large" />
      </div>
      <div className="demo-row gap-5">
        <Loading type="wave" size="mini" />
        <Loading type="wave" size="small" />
        <Loading type="wave" size="normal" />
        <Loading type="wave" size="large" />
      </div>
    </section>
  )
}
