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

const ZH = {
  radius: '菜单圆角',
  normal: '常规圆角',
  large: '大圆角',
  states: '只读',
  readonly: '只读',
}

const EN = {
  radius: 'Menu Radius',
  normal: 'Normal Menu Radius',
  large: 'Large Menu Radius',
  states: 'Readonly',
  readonly: 'Readonly',
}

export default function AutoCompleteMenuRadiusDemo(): ReactNode {
  const [normalVal, setNormalVal] = useState('')
  const [largeVal, setLargeVal] = useState('')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.radius}</h3>
      <div className="flex flex-col gap-5">
        <AutoComplete
          variant="outlined"
          menuRadius="normal"
          placeholder={t.normal}
          options={CITIES}
          value={normalVal}
          onValueChange={setNormalVal}
          clearable
        />
        <AutoComplete
          variant="outlined"
          menuRadius="large"
          placeholder={t.large}
          options={CITIES}
          value={largeVal}
          onValueChange={setLargeVal}
          clearable
        />
      </div>

      <h3 className="demo-title">{t.states}</h3>
      <AutoComplete variant="filled" placeholder={t.readonly} options={CITIES} readOnly />
    </section>
  )
}
