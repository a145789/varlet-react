import { useState } from 'react'
import type { ReactNode } from 'react'
import { Select } from '@clencat/varlet-react'
import type { SelectOption } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '菜单圆角',
  normalRadius: '常规圆角',
  largeRadius: '大圆角',
  eat: '吃饭',
  sleep: '睡觉',
  play: '打游戏',
}

const EN = {
  title: 'Menu Radius',
  normalRadius: 'Normal Menu Radius',
  largeRadius: 'Large Menu Radius',
  eat: 'Eat',
  sleep: 'Sleep',
  play: 'Play game',
}

export default function SelectRadiusDemo(): ReactNode {
  const [normalValue, setNormalValue] = useState('')
  const [largeValue, setLargeValue] = useState('')
  const t = useDemoLocale(ZH, EN)

  const options: SelectOption[] = [
    { label: t.eat, value: 'eat' },
    { label: t.sleep, value: 'sleep' },
    { label: t.play, value: 'play' },
  ]

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-6">
        <Select
          variant="outlined"
          menuRadius="normal"
          label={t.normalRadius}
          options={options}
          value={normalValue}
          onValueChange={(next) => {
            if (typeof next === 'string') setNormalValue(next)
          }}
        />
        <Select
          variant="outlined"
          menuRadius="large"
          label={t.largeRadius}
          options={options}
          value={largeValue}
          onValueChange={(next) => {
            if (typeof next === 'string') setLargeValue(next)
          }}
        />
      </div>
    </section>
  )
}
