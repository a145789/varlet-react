import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Input } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '显示图标与可清除',
  clearable: '可清除',
  displayIcon: '显示图标',
  password: '密码',
  placeholder: '请输入文本',
}

const EN = {
  title: 'Display Icon & Clearable',
  clearable: 'Clearable',
  displayIcon: 'Display Icon',
  password: 'Password',
  placeholder: 'Please enter text',
}

export default function InputIconsAndClearableDemo(): ReactNode {
  const [query, setQuery] = useState('Material Design 3')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <Input
          variant="outlined"
          label={t.clearable}
          placeholder={t.placeholder}
          value={query}
          onValueChange={setQuery}
          clearable
          prefix={<Icon name="magnify" size={18} />}
        />
        <Input
          variant="standard"
          label={t.displayIcon}
          placeholder={t.placeholder}
          prefix={<Icon name="account-circle" size={18} />}
          suffix={<Icon name="github" size={18} />}
        />
        <Input
          variant="outlined"
          type="password"
          label={t.password}
          placeholder={t.placeholder}
          prefix={<Icon name="lock-outline" size={18} />}
          clearable
        />
      </div>
    </section>
  )
}
