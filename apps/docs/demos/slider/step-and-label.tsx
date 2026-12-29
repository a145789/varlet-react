import { useState } from 'react'
import type { ReactNode } from 'react'
import { Slider } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SliderStepAndLabelDemo(): ReactNode {
  const [volume, setVolume] = useState<number>(40)
  const t = useDemoLocale(
    {
      always: '始终显示与自定义格式',
      never: '不显示标签（step = 5）',
      normal: '正常模式（悬停 / 拖动显示）',
    },
    {
      always: 'Always Visible & Formatted Label',
      never: 'Label Visible: Never (step = 5)',
      normal: 'Label Visible: Normal (hover / drag)',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.always}</h3>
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

      <h3 className="demo-title">{t.never}</h3>
      <Slider defaultValue={60} step={5} labelVisible="never" />

      <h3 className="demo-title">{t.normal}</h3>
      <Slider defaultValue={30} min={0} max={200} step={20} labelVisible="normal" />
    </section>
  )
}
