import { useState } from 'react'
import type { ReactNode } from 'react'
import { Slider } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  stepSize: '指定步长',
  showLabel: '显示标签',
  formatLabel: '自定义标签格式',
}

const EN = {
  stepSize: 'Step Size',
  showLabel: 'Show Label',
  formatLabel: 'Formatted Label',
}

export default function SliderStepAndLabelDemo(): ReactNode {
  const [stepVal, setStepVal] = useState<number>(25)
  const [volume, setVolume] = useState<number>(50)
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.stepSize}</h3>
      <Slider
        value={stepVal}
        step={10}
        onValueChange={(next) => {
          if (typeof next === 'number') setStepVal(next)
        }}
      />

      <h3 className="demo-title">{t.showLabel}</h3>
      <div className="flex flex-col gap-6 pt-2">
        <Slider defaultValue={20} labelVisible="never" />
        <Slider defaultValue={70} labelVisible="normal" />
        <div className="pt-4">
          <Slider defaultValue={50} labelVisible="always" />
        </div>
      </div>

      <h3 className="demo-title">{t.formatLabel}</h3>
      <div className="pt-6">
        <Slider
          value={volume}
          step={10}
          labelVisible="always"
          formatLabel={(val) => `${val}%`}
          onValueChange={(next) => {
            if (typeof next === 'number') setVolume(next)
          }}
        />
      </div>
    </section>
  )
}
