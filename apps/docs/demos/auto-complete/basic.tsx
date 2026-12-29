import { useState } from 'react'
import type { ReactNode } from 'react'
import { AutoComplete } from 'varlet-react'
import type { AutoCompleteOption } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const frameworks: AutoCompleteOption[] = [
  { value: 'React' },
  { value: 'Vue' },
  { value: 'Solid' },
  { value: 'Svelte' },
  { value: 'Angular' },
]

export default function AutoCompleteBasicDemo(): ReactNode {
  const [value, setValue] = useState('')
  const t = useDemoLocale(
    {
      title: '基础用法与外观变体',
      standard: '标准风格',
      outlined: '描边风格',
      filled: '填充风格',
      placeholder: '输入框架名称',
      emptyText: '无匹配结果',
      status: '当前值',
      empty: '（空）',
    },
    {
      title: 'Basic Usage & Variants',
      standard: 'Standard',
      outlined: 'Outlined',
      filled: 'Filled',
      placeholder: 'Type a framework',
      emptyText: 'No matches found',
      status: 'Value',
      empty: '(empty)',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-5">
        <AutoComplete
          variant="standard"
          label={t.standard}
          placeholder={t.placeholder}
          options={frameworks}
          value={value}
          onValueChange={setValue}
          clearable
          emptyText={t.emptyText}
        />
        <AutoComplete
          variant="outlined"
          label={t.outlined}
          placeholder={t.placeholder}
          options={frameworks}
          clearable
        />
        <AutoComplete
          variant="filled"
          size="small"
          label={t.filled}
          placeholder={t.placeholder}
          options={frameworks}
        />
      </div>
      <p className="demo-status">
        {t.status}: {value || t.empty}
      </p>
    </section>
  )
}
