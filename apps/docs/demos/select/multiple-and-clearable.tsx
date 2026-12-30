import { useState } from 'react'
import type { ReactNode } from 'react'
import { Select } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SelectMultipleAndClearableDemo(): ReactNode {
  const [role, setRole] = useState<string>('eat')
  const [multi, setMulti] = useState<string[]>(['eat', 'sleep'])
  const [chipMulti, setChipMulti] = useState<string[]>(['eat', 'coding'])
  const t = useDemoLocale(
    {
      title: '可清除、多选与纸片多选',
      clearable: '单选可清除（clearable）',
      multiple: '多选（左侧复选框）',
      chipMultiple: '纸片多选（chip multiple）',
      placeholder: '请选择',
      eat: '吃饭',
      sleep: '睡觉',
      play: '玩耍',
      coding: '写代码',
      legacy: '旧版（禁用）',
      selected: '已选值',
      none: '（无）',
    },
    {
      title: 'Clearable, Multiple & Chip Multiple',
      clearable: 'Clearable Single Select',
      multiple: 'Multiple (Left Checkboxes)',
      chipMultiple: 'Chip Multiple (chip multiple)',
      placeholder: 'Please select',
      eat: 'Eat',
      sleep: 'Sleep',
      play: 'Play',
      coding: 'Coding',
      legacy: 'Legacy (disabled)',
      selected: 'Selected',
      none: '(none)',
    },
  )

  const options = [
    { label: t.eat, value: 'eat' },
    { label: t.sleep, value: 'sleep' },
    { label: t.play, value: 'play' },
    { label: t.coding, value: 'coding' },
    { label: t.legacy, value: 'legacy', disabled: true },
  ]

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-5">
        <Select
          variant="outlined"
          clearable
          label={t.clearable}
          placeholder={t.placeholder}
          options={options}
          value={role}
          onValueChange={(next) => {
            if (typeof next === 'string') setRole(next)
          }}
        />
        <Select
          variant="outlined"
          multiple
          clearable
          label={t.multiple}
          placeholder={t.placeholder}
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
          clearable
          label={t.chipMultiple}
          placeholder={t.placeholder}
          options={options}
          value={chipMulti}
          onValueChange={(next) => {
            if (Array.isArray(next)) setChipMulti(next)
          }}
        />
      </div>
      <p className="demo-status">
        {t.selected}: {role || t.none} | [{chipMulti.join(', ')}]
      </p>
    </section>
  )
}
