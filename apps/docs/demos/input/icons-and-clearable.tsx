import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Input } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function InputIconsAndClearableDemo(): ReactNode {
  const [query, setQuery] = useState('Material Design 3')
  const [cleared, setCleared] = useState(0)
  const t = useDemoLocale(
    {
      title: '图标与可清除',
      search: '搜索',
      searchPlaceholder: '搜索组件...',
      account: '账号',
      accountPlaceholder: '请输入账号名',
      password: '密码',
      passwordPlaceholder: '请输入密码',
      clearCount: '清除次数',
    },
    {
      title: 'Icons & Clearable',
      search: 'Search',
      searchPlaceholder: 'Search components...',
      account: 'Account',
      accountPlaceholder: 'Your handle',
      password: 'Password',
      passwordPlaceholder: 'Enter password',
      clearCount: 'Cleared count',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <Input
          variant="outlined"
          label={t.search}
          placeholder={t.searchPlaceholder}
          value={query}
          onValueChange={setQuery}
          onClear={() => setCleared((prev) => prev + 1)}
          clearable
          prefix={<Icon name="magnify" size={18} />}
        />
        <Input
          variant="standard"
          label={t.account}
          placeholder={t.accountPlaceholder}
          prefix={<Icon name="account-circle" size={18} />}
          suffix={<span className="text-xs text-on-surface-variant">.dev</span>}
        />
        <Input
          variant="outlined"
          type="password"
          label={t.password}
          placeholder={t.passwordPlaceholder}
          prefix={<Icon name="lock-outline" size={18} />}
          clearable
        />
      </div>
      {cleared > 0 && (
        <p className="demo-status">
          {t.clearCount}: {cleared}
        </p>
      )}
    </section>
  )
}
