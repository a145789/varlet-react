import { useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function InputBasicDemo(): ReactNode {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [bio, setBio] = useState('')
  const t = useDemoLocale(
    {
      title: '标准、描边与填充',
      username: '用户名',
      usernamePlaceholder: '请输入用户名',
      usernameHint: '标准 MD3 下划线，聚焦后标签上浮',
      email: '邮箱',
      emailPlaceholder: 'name@example.com',
      emailHint: '描边 MD3 容器，带动态边框缺口',
      filled: '填充风格',
      filledPlaceholder: '请输入内容',
      filledHint: 'MD3 filled 填充容器风格',
      small: '小尺寸',
      smallPlaceholder: '紧凑型输入框',
      status: '当前值',
      empty: '（空）',
    },
    {
      title: 'Standard, Outlined & Filled',
      username: 'Username',
      usernamePlaceholder: 'Enter your username',
      usernameHint: 'Standard MD3 underline with floating label',
      email: 'Email',
      emailPlaceholder: 'name@example.com',
      emailHint: 'Outlined MD3 container with legend notch',
      filled: 'Filled Style',
      filledPlaceholder: 'Type something',
      filledHint: 'MD3 filled surface container style',
      small: 'Small Size',
      smallPlaceholder: 'Compact input',
      status: 'Value',
      empty: '(empty)',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-5">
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
          value={email}
          onValueChange={setEmail}
        />
        <Input
          variant="filled"
          label={t.filled}
          placeholder={t.filledPlaceholder}
          hint={t.filledHint}
          value={bio}
          onValueChange={setBio}
        />
        <Input variant="outlined" size="small" label={t.small} placeholder={t.smallPlaceholder} />
      </div>
      <p className="demo-status">
        {t.status}: {name || t.empty}
      </p>
    </section>
  )
}
