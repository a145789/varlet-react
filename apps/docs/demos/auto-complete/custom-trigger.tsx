import { useState } from 'react'
import type { ReactNode } from 'react'
import { AutoComplete } from 'varlet-react'
import type { AutoCompleteOption } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const SUFFIXES = ['@qq.com', '@163.com', '@gmail.com']

const ZH = {
  title: '自定义菜单显示时机',
  placeholder: '自定义菜单显示时机',
  validate: '字段校验',
  maxMessage: '文本长度必须大于6',
  disabled: '禁用',
}

const EN = {
  title: 'Custom Menu Show Timing',
  placeholder: 'Custom Menu Show Timing',
  validate: 'Validate',
  maxMessage: 'Text length must be greater than 6',
  disabled: 'Disabled',
}

export default function AutoCompleteEmailDemo(): ReactNode {
  const [value, setValue] = useState('')
  const [checked, setChecked] = useState('abc')
  const t = useDemoLocale(ZH, EN)
  const prefix = value.split('@')[0] ?? ''
  const options: AutoCompleteOption[] = SUFFIXES.map((suffix) => ({
    label: `${prefix}${suffix}`,
    value: `${prefix}${suffix}`,
  }))

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-5">
        <AutoComplete
          variant="outlined"
          placeholder={t.placeholder}
          value={value}
          onValueChange={setValue}
          options={options}
          getShow={(val) => val.length > 3}
          clearable
        />
        <AutoComplete
          variant="outlined"
          placeholder={t.validate}
          value={checked}
          onValueChange={setChecked}
          errorMessage={checked.length > 0 && checked.length <= 6 ? t.maxMessage : undefined}
          options={options}
        />
        <AutoComplete variant="outlined" placeholder={t.disabled} options={options} disabled />
      </div>
    </section>
  )
}
