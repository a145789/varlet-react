import { useState } from 'react'
import type { ReactNode } from 'react'
import { Slider } from 'varlet-react'

export default function SliderStepAndLabelDemo(): ReactNode {
  const [volume, setVolume] = useState<number>(40)

  return (
    <section className="demo-section">
      <h3 className="demo-title">Always Visible & Formatted Label</h3>
      <div className="pt-6">
        <Slider
          value={volume}
          min={0}
          max={100}
          step={10}
          labelVisible="always"
          formatLabel={(val) => `${val}%`}
          onValueChange={(next) => {
            if (typeof next === 'number') setVolume(next)
          }}
        />
      </div>

      <h3 className="demo-title">Label Visible: Never</h3>
      <Slider defaultValue={60} step={5} labelVisible="never" />

      <h3 className="demo-title">Label Visible: Normal (hover / drag)</h3>
      <Slider defaultValue={30} min={0} max={200} step={20} labelVisible="normal" />
    </section>
  )
}
