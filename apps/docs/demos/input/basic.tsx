import { useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '外观变体',
  standard: '标准外观',
  outlined: '外边框外观',
  filled: '填充外观',
  small: '小尺寸',
  placeholder: '请输入文本',
}

const EN = {
  title: 'Variants',
  standard: 'Standard Variant',
  outlined: 'Outlined Variant',
  filled: 'Filled Variant',
  small: 'Small Size',
  placeholder: 'Please enter text',
}

export default function InputBasicDemo(): ReactNode {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [bio, setBio] = useState('')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-5">
        <Input
          variant="standard"
          label={t.standard}
          placeholder={t.placeholder}
          value={name}
          onValueChange={setName}
        />
        <Input
          variant="outlined"
          label={t.outlined}
          placeholder={t.placeholder}
          value={email}
          onValueChange={setEmail}
        />
        <Input
          variant="filled"
          label={t.filled}
          placeholder={t.placeholder}
          value={bio}
          onValueChange={setBio}
        />
        <Input variant="outlined" size="small" label={t.small} placeholder={t.placeholder} />
      </div>
    </section>
  )
}
