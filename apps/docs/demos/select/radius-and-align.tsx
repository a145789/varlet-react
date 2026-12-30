import { useState } from 'react'
import type { ReactNode } from 'react'
import { Select } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  radius: '菜单圆角',
  normalRadius: '常规圆角',
  largeRadius: '大圆角',
  align: '文本对齐',
  left: '左对齐',
  center: '居中对齐',
  right: '右对齐',
  eat: '吃饭',
  sleep: '睡觉',
  play: '打游戏',
}

const EN = {
  radius: 'Menu Radius',
  normalRadius: 'Normal Menu Radius',
  largeRadius: 'Large Menu Radius',
  align: 'Text Align',
  left: 'Left',
  center: 'Center',
  right: 'Right',
  eat: 'Eat',
  sleep: 'Sleep',
  play: 'Play game',
}

export default function SelectRadiusAndAlignDemo(): ReactNode {
  const [normalVal, setNormalVal] = useState('')
  const [largeVal, setLargeVal] = useState('')
  const [alignVal, setAlignVal] = useState('eat')
  const t = useDemoLocale(ZH, EN)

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
          placeholder={t.normalRadius}
          options={options}
          value={normalVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setNormalVal(next)
          }}
        />
        <Select
          variant="outlined"
          menuRadius="large"
          placeholder={t.largeRadius}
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
          placeholder={t.left}
          options={options}
          value={alignVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setAlignVal(next)
          }}
        />
        <Select
          variant="outlined"
          textAlign="center"
          placeholder={t.center}
          options={options}
          value={alignVal}
          onValueChange={(next) => {
            if (typeof next === 'string') setAlignVal(next)
          }}
        />
        <Select
          variant="outlined"
          textAlign="right"
          placeholder={t.right}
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
