import type { ReactNode } from 'react'
import { Slider } from 'varlet-react'

export default function SliderColorsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Colors</h3>
      <div className="flex flex-col gap-4">
        <Slider defaultValue={80} color="primary" />
        <Slider defaultValue={65} color="info" />
        <Slider defaultValue={50} color="success" />
        <Slider defaultValue={35} color="warning" />
        <Slider defaultValue={20} color="danger" />
      </div>
    </section>
  )
}
