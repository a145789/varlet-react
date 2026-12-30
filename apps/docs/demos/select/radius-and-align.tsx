import { useState } from 'react'
import type { ReactNode } from 'react'
import { Select } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SelectRadiusAndAlignDemo(): ReactNode {
  const [normalVal, setNormalVal] = useState('eat')
  const [largeVal, setLargeVal] = useState('sleep')
  const [alignVal, setAlignVal] = useState('eat')
  const t = useDemoLocale(
    {
      radius: '菜单圆角（menuRadius）',
      normalRadius: '常规圆角（normal / 4px）',
      largeRadius: '大圆角（large / 12px）',
      align: '文本对齐（textAlign）',
      left: '左对齐（left）',
      center: '居中对齐（center）',
      right: '右对齐（right）',
      eat: '吃饭',
      sleep: '睡觉',
      play: '玩耍',
    },
    {
      radius: 'Menu Radius (menuRadius)',
      normalRadius: 'Normal (4px)',
      largeRadius: 'Large (12px)',
      align: 'Text Align (textAlign)',
      left: 'Left Align',
      center: 'Center Align',
      right: 'Right Align',
      eat: 'Eat',
      sleep: 'Sleep',
      play: 'Play',
    },
  )

  const options = [
    { label: t.eat, value: 'eat' },
    { label: t.sleep, value: 'sleep' },
    { label: t.play, value: 'play' },
  ]

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.radius}</h3>
      <div className="flex flex-col gap-5">
        <Select
          variant="outlined"
          menuRadius="normal"
          label={t.normalRadius}
          options={options}
          value={normalVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setNormalVal(next)
          }}
        />
        <Select
          variant="outlined"
          menuRadius="large"
          label={t.largeRadius}
          options={options}
          value={largeVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setLargeVal(next)
          }}
        />
      </div>

      <h3 className="demo-title">{t.align}</h3>
      <div className="flex flex-col gap-5">
        <Select
          variant="outlined"
          textAlign="left"
          label={t.left}
          options={options}
          value={alignVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setAlignVal(next)
          }}
        />
        <Select
          variant="outlined"
          textAlign="center"
          label={t.center}
          options={options}
          value={alignVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setAlignVal(next)
          }}
        />
        <Select
          variant="outlined"
          textAlign="right"
          label={t.right}
          options={options}
          value={alignVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setAlignVal(next)
          }}
        />
      </div>
    </section>
  )
}
