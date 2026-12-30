import { useState } from 'react'
import type { ReactNode } from 'react'
import { AutoComplete } from 'varlet-react'
import type { AutoCompleteOption } from 'varlet-react'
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
  title: '外观变体',
  standard: '标准外观',
  outlined: '外边框外观',
  filled: '填充外观',
  smallSize: '小尺寸',
  placeholder: '请输入文本',
}

const EN = {
  title: 'Variants',
  standard: 'Standard Variant',
  outlined: 'Outlined Variant',
  filled: 'Filled Variant',
  smallSize: 'Small Size',
  placeholder: 'Please enter text',
}

export default function AutoCompleteBasicDemo(): ReactNode {
  const [standard, setStandard] = useState('')
  const [outlined, setOutlined] = useState('')
  const [filled, setFilled] = useState('')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-5">
        <AutoComplete
          variant="standard"
          placeholder={t.standard}
          options={buildEmailOptions(standard)}
          value={standard}
          onValueChange={setStandard}
          clearable
        />
        <AutoComplete
          variant="outlined"
          placeholder={t.outlined}
          options={buildEmailOptions(outlined)}
          value={outlined}
          onValueChange={setOutlined}
          clearable
        />
        <AutoComplete
          variant="filled"
          size="small"
          placeholder={t.smallSize}
          options={buildEmailOptions(filled)}
          value={filled}
          onValueChange={setFilled}
        />
      </div>
    </section>
  )
}
