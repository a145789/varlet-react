import { useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '文本域与最大长度',
  textarea: '文本域',
  maxlength: '最大长度',
}

const EN = {
  title: 'Textarea & Maxlength',
  textarea: 'Textarea',
  maxlength: 'Maxlength',
}

export default function InputTextareaAndCountDemo(): ReactNode {
  const [text, setText] = useState('')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <Input
          variant="outlined"
          textarea
          rows={3}
          placeholder={t.textarea}
          value={text}
          onValueChange={setText}
          maxLength={100}
          showCount
          clearable
        />
        <Input variant="standard" placeholder={t.maxlength} maxLength={10} showCount />
      </div>
    </section>
  )
}
