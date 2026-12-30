import { useState } from 'react'
import type { ReactNode } from 'react'
import { Select } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '可清除与多选',
  clearable: '可清除',
  multiple: '多选',
  chipMultiple: '纸片风格的多选',
  eat: '吃饭',
  sleep: '睡觉',
  play: '打游戏',
  coding: '写代码',
}

const EN = {
  title: 'Clearable & Multiple',
  clearable: 'Clearable',
  multiple: 'Multiple Selection',
  chipMultiple: 'Multiple choice of paper style',
  eat: 'Eat',
  sleep: 'Sleep',
  play: 'Play game',
  coding: 'Coding',
}

export default function SelectMultipleAndClearableDemo(): ReactNode {
  const [role, setRole] = useState<string>('eat')
  const [multi, setMulti] = useState<string[]>([])
  const [chipMulti, setChipMulti] = useState<string[]>([])
  const t = useDemoLocale(ZH, EN)

  const options = [
    { label: t.eat, value: 'eat' },
    { label: t.sleep, value: 'sleep' },
    { label: t.play, value: 'play' },
    { label: t.coding, value: 'coding' },
  ]

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-5">
        <Select
          variant="outlined"
          clearable
          placeholder={t.clearable}
          options={options}
          value={role}
          onValueChange={(next) => {
            if (typeof next === 'string') setRole(next)
          }}
        />
        <Select
          variant="outlined"
          multiple
          placeholder={t.multiple}
          options={options}
          value={multi}
          onValueChange={(next) => {
            if (Array.isArray(next)) setMulti(next)
          }}
        />
        <Select
          variant="outlined"
          multiple
          chip
          placeholder={t.chipMultiple}
          options={options}
          value={chipMulti}
          onValueChange={(next) => {
            if (Array.isArray(next)) setChipMulti(next)
          }}
        />
      </div>
    </section>
  )
}
