import { useState } from 'react'
import type { ReactNode } from 'react'
import { AutoComplete } from 'varlet-react'
import type { AutoCompleteOption } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const CITIES: AutoCompleteOption[] = [
  { value: 'Hangzhou' },
  { value: 'Shanghai' },
  { value: 'Beijing' },
  { value: 'Shenzhen' },
]

export default function AutoCompleteMenuRadiusDemo(): ReactNode {
  const [normalVal, setNormalVal] = useState('')
  const [largeVal, setLargeVal] = useState('')
  const t = useDemoLocale(
    {
      radius: '菜单圆角（menuRadius）',
      normal: '常规圆角（normal / 4px）',
      large: '大圆角（large / 12px）',
      placeholder: '选择或输入城市',
      states: '禁用与只读',
      readonly: '只读状态',
    },
    {
      radius: 'Menu Radius (menuRadius)',
      normal: 'Normal (4px)',
      large: 'Large (12px)',
      placeholder: 'Type a city',
      states: 'ReadOnly',
      readonly: 'ReadOnly',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.radius}</h3>
      <div className="flex flex-col gap-5">
        <AutoComplete
          variant="outlined"
          menuRadius="normal"
          label={t.normal}
          placeholder={t.placeholder}
          options={CITIES}
          value={normalVal}
          onValueChange={setNormalVal}
          clearable
        />
        <AutoComplete
          variant="outlined"
          menuRadius="large"
          label={t.large}
          placeholder={t.placeholder}
          options={CITIES}
          value={largeVal}
          onValueChange={setLargeVal}
          clearable
        />
      </div>

      <h3 className="demo-title">{t.states}</h3>
      <AutoComplete
        variant="filled"
        label={t.readonly}
        defaultValue="Hangzhou"
        options={CITIES}
        readOnly
      />
    </section>
  )
}
