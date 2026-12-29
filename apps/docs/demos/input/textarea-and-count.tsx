import { useState } from 'react'
import type { ReactNode } from 'react'
import { Input } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function InputTextareaAndCountDemo(): ReactNode {
  const [bio, setBio] = useState('Building MD3 apps with React 19 and Base UI.')
  const t = useDemoLocale(
    {
      title: '文本域与字数统计',
      bio: '个人简介',
      bioPlaceholder: '介绍一下你自己',
      project: '项目标题',
      projectPlaceholder: '最多输入 24 个字符',
    },
    {
      title: 'Textarea & Character Count',
      bio: 'Bio',
      bioPlaceholder: 'Tell us about yourself',
      project: 'Project Title',
      projectPlaceholder: 'Up to 24 characters',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <Input
          variant="outlined"
          textarea
          rows={4}
          label={t.bio}
          placeholder={t.bioPlaceholder}
          value={bio}
          onValueChange={setBio}
          maxLength={120}
          showCount
          clearable
        />
        <Input
          variant="standard"
          label={t.project}
          placeholder={t.projectPlaceholder}
          maxLength={24}
          showCount
        />
      </div>
    </section>
  )
}
