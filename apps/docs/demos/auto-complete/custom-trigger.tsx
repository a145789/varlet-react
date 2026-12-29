import { useState } from 'react'
import type { ReactNode } from 'react'
import { AutoComplete } from 'varlet-react'
import type { AutoCompleteOption } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const DOMAINS = ['gmail.com', 'outlook.com', 'varlet.dev']

export default function AutoCompleteEmailDemo(): ReactNode {
  const [email, setEmail] = useState('')
  const prefix = email.split('@')[0] ?? ''
  const options: AutoCompleteOption[] = prefix
    ? DOMAINS.map((domain) => ({ value: `${prefix}@${domain}` }))
    : []

  const t = useDemoLocale(
    {
      title: '自定义显示时机（getShow）',
      label: '邮箱补全',
      placeholder: '输入前缀与 @ 触发补全',
      hint: '输入包含 @ 时展开推荐列表',
      errorLabel: '校验错误',
      error: '请输入有效邮箱地址',
    },
    {
      title: 'Custom Trigger (getShow)',
      label: 'Email Suggestion',
      placeholder: 'Type name and @',
      hint: 'Popup appears once @ is entered',
      errorLabel: 'Invalid State',
      error: 'Please enter a valid email',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-5">
        <AutoComplete
          variant="outlined"
          label={t.label}
          placeholder={t.placeholder}
          hint={t.hint}
          value={email}
          onValueChange={setEmail}
          options={options}
          getShow={(val) => val.includes('@')}
          clearable
        />
        <AutoComplete
          variant="outlined"
          label={t.errorLabel}
          errorMessage={t.error}
          options={options}
          disabled
        />
      </div>
    </section>
  )
}
