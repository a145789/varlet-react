import { useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function InputBasicDemo(): ReactNode {
  const [name, setName] = useState('Varlet React')
  const [count, setCount] = useState('')
  const t = useDemoLocale(
    {
      title: '标准与描边',
      username: '用户名',
      usernamePlaceholder: '请输入用户名',
      usernameHint: '标准 MD3 下划线风格',
      email: '邮箱',
      emailPlaceholder: 'name@example.com',
      emailHint: '描边 MD3 容器风格',
      number: '数字输入',
      numberPlaceholder: '请输入数字',
      small: '小尺寸',
      smallPlaceholder: '紧凑型输入框',
      status: '当前值',
      empty: '（空）',
    },
    {
      title: 'Standard & Outlined',
      username: 'Username',
      usernamePlaceholder: 'Enter your username',
      usernameHint: 'Standard MD3 underline style',
      email: 'Email',
      emailPlaceholder: 'name@example.com',
      emailHint: 'Outlined MD3 container style',
      number: 'Number Input',
      numberPlaceholder: 'Enter a number',
      small: 'Small Size',
      smallPlaceholder: 'Compact input',
      status: 'Value',
      empty: '(empty)',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <Input
          variant="standard"
          label={t.username}
          placeholder={t.usernamePlaceholder}
          hint={t.usernameHint}
          value={name}
          onValueChange={setName}
        />
        <Input
          variant="outlined"
          label={t.email}
          placeholder={t.emailPlaceholder}
          hint={t.emailHint}
        />
        <Input
          variant="standard"
          type="number"
          label={t.number}
          placeholder={t.numberPlaceholder}
          value={count}
          onValueChange={setCount}
        />
        <Input variant="outlined" size="small" label={t.small} placeholder={t.smallPlaceholder} />
      </div>
      <p className="demo-status">
        {t.status}: {name || t.empty}
      </p>
    </section>
  )
}
