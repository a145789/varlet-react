import type { ReactNode } from 'react'
import { Loading } from 'varlet-react'

export default function LoadingColorsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Colors</h3>
      <div className="demo-row gap-5">
        <Loading color="default" />
        <Loading color="primary" />
        <Loading color="info" />
        <Loading color="success" />
        <Loading color="warning" />
        <Loading color="danger" />
      </div>
      <div className="demo-row gap-5">
        <Loading type="dots" color="#009688" />
        <Loading type="wave" color="#ff5722" />
      </div>
    </section>
  )
}
