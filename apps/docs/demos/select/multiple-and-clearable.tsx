import { useState } from 'react'
import type { ReactNode } from 'react'
import { Select } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SelectMultipleAndClearableDemo(): ReactNode {
  const [tags, setTags] = useState<string[]>(['ui', 'md3'])
  const [role, setRole] = useState<string>('frontend')
  const t = useDemoLocale(
    {
      title: '多选与可清除',
      tags: '标签',
      tagsPlaceholder: '选择一个或多个标签',
      ui: 'UI 组件库',
      md3: 'Material 3',
      a11y: '无障碍',
      ts: 'TypeScript',
      legacy: '旧版（禁用）',
      role: '角色',
      rolePlaceholder: '选择你的角色',
      frontend: '前端工程师',
      design: '设计工程师',
      fullstack: '全栈工程师',
      tagsLabel: '已选标签',
      roleLabel: '角色',
      none: '（无）',
    },
    {
      title: 'Multiple & Clearable',
      tags: 'Tags',
      tagsPlaceholder: 'Select one or more tags',
      ui: 'UI Library',
      md3: 'Material 3',
      a11y: 'Accessible',
      ts: 'TypeScript',
      legacy: 'Legacy (disabled)',
      role: 'Role',
      rolePlaceholder: 'Pick your role',
      frontend: 'Frontend Engineer',
      design: 'Design Engineer',
      fullstack: 'Full-Stack Engineer',
      tagsLabel: 'Tags',
      roleLabel: 'Role',
      none: '(none)',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <Select
          variant="outlined"
          multiple
          clearable
          label={t.tags}
          placeholder={t.tagsPlaceholder}
          options={[
            { label: t.ui, value: 'ui' },
            { label: t.md3, value: 'md3' },
            { label: t.a11y, value: 'a11y' },
            { label: t.ts, value: 'ts' },
            { label: t.legacy, value: 'legacy', disabled: true },
          ]}
          value={tags}
          onValueChange={(next) => {
            if (Array.isArray(next)) setTags(next)
          }}
        />
        <Select
          variant="outlined"
          clearable
          label={t.role}
          placeholder={t.rolePlaceholder}
          options={[
            { label: t.frontend, value: 'frontend' },
            { label: t.design, value: 'design' },
            { label: t.fullstack, value: 'fullstack' },
          ]}
          value={role}
          onValueChange={(next) => {
            if (typeof next === 'string') setRole(next)
          }}
        />
      </div>
      <p className="demo-status">
        {t.tagsLabel}: [{tags.join(', ')}] | {t.roleLabel}: {role || t.none}
      </p>
    </section>
  )
}
