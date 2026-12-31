import { useState } from 'react'
import type { ReactNode } from 'react'
import { AutoComplete } from '@clencat/varlet-react'
import type { AutoCompleteOption } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const SUFFIXES = ['@qq.com', '@163.com', '@gmail.com']

function buildEmailOptions(value: string): AutoCompleteOption[] {
  const [prefix = ''] = value.split('@')
  return SUFFIXES.map((suffix) => ({
    label: `${prefix}${suffix}`,
    value: `${prefix}${suffix}`,
  }))
}

const ZH = {
  title: '菜单圆角',
  normalRadius: '常规圆角',
  largeRadius: '大圆角',
}

const EN = {
  title: 'Menu Radius',
  normalRadius: 'Normal Menu Radius',
  largeRadius: 'Large Menu Radius',
}

export default function AutoCompleteMenuRadiusDemo(): ReactNode {
  const [normalValue, setNormalValue] = useState('')
  const [largeValue, setLargeValue] = useState('')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-6">
        <AutoComplete
          variant="outlined"
          menuRadius="normal"
          label={t.normalRadius}
          options={buildEmailOptions(normalValue)}
          value={normalValue}
          onValueChange={setNormalValue}
        />
        <AutoComplete
          variant="outlined"
          menuRadius="large"
          label={t.largeRadius}
          options={buildEmailOptions(largeValue)}
          value={largeValue}
          onValueChange={setLargeValue}
        />
      </div>
    </section>
  )
}
