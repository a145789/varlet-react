import { useState } from 'react'
import type { ReactNode } from 'react'
import { Select } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SelectBasicDemo(): ReactNode {
  const [framework, setFramework] = useState<string>('react')
  const [action, setAction] = useState<string>('')
  const t = useDemoLocale(
    {
      title: '标准与描边',
      framework: '框架',
      frameworkPlaceholder: '请选择框架',
      frameworkHint: '扁平 options 简写用法',
      theme: '主题模式',
      themePlaceholder: '选择主题',
      light: '浅色',
      dark: '深色',
      system: '跟随系统',
      relation: '文本与值关联',
      relationPlaceholder: '请选择',
      eat: '吃饭',
      sleep: '睡觉',
      play: '玩耍（禁用）',
      small: '小尺寸',
      selected: '当前选择',
    },
    {
      title: 'Standard & Outlined',
      framework: 'Framework',
      frameworkPlaceholder: 'Select a framework',
      frameworkHint: 'Flat options shorthand',
      theme: 'Theme Mode',
      themePlaceholder: 'Choose a theme',
      light: 'Light',
      dark: 'Dark',
      system: 'System',
      relation: 'Label & Value Relation',
      relationPlaceholder: 'Choose an item',
      eat: 'Eat',
      sleep: 'Sleep',
      play: 'Play (disabled)',
      small: 'Small Size',
      selected: 'Selected',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <Select
          variant="standard"
          label={t.framework}
          placeholder={t.frameworkPlaceholder}
          hint={t.frameworkHint}
          options={[
            { label: 'React 19', value: 'react' },
            { label: 'Vue 3', value: 'vue' },
            { label: 'SolidJS', value: 'solid' },
            { label: 'Svelte 5', value: 'svelte' },
          ]}
          value={framework}
          onValueChange={(next) => {
            if (typeof next === 'string') setFramework(next)
          }}
        />
        <Select
          variant="outlined"
          label={t.theme}
          placeholder={t.themePlaceholder}
          options={[
            { label: t.light, value: 'light' },
            { label: t.dark, value: 'dark' },
            { label: t.system, value: 'system' },
          ]}
          defaultValue="system"
        />
        <Select
          variant="outlined"
          size="small"
          label={`${t.relation} (${t.small})`}
          placeholder={t.relationPlaceholder}
          options={[
            { label: t.eat, value: '1' },
            { label: t.sleep, value: '2' },
            { label: t.play, value: '3', disabled: true },
          ]}
          value={action}
          onValueChange={(next) => {
            if (typeof next === 'string') setAction(next)
          }}
        />
      </div>
      <p className="demo-status">
        {t.selected}: {framework} {action ? `/ ${action}` : ''}
      </p>
    </section>
  )
}
