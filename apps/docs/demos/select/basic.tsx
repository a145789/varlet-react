import { useState } from 'react'
import type { ReactNode } from 'react'
import { Select } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SelectBasicDemo(): ReactNode {
  const [framework, setFramework] = useState<string>('')
  const [theme, setTheme] = useState<string>('')
  const [action, setAction] = useState<string>('')
  const t = useDemoLocale(
    {
      title: '标准、描边与填充',
      framework: '框架',
      frameworkPlaceholder: '请选择框架',
      frameworkHint: '标准 MD3 下划线，展开或有值时标签上浮',
      theme: '主题模式',
      themePlaceholder: '选择主题',
      light: '浅色',
      dark: '深色',
      system: '跟随系统',
      filled: '填充风格',
      filledPlaceholder: '请选择',
      eat: '吃饭',
      sleep: '睡觉',
      play: '玩耍（禁用）',
      small: '小尺寸',
      selected: '当前选择',
    },
    {
      title: 'Standard, Outlined & Filled',
      framework: 'Framework',
      frameworkPlaceholder: 'Select a framework',
      frameworkHint: 'Standard MD3 underline with floating label',
      theme: 'Theme Mode',
      themePlaceholder: 'Choose a theme',
      light: 'Light',
      dark: 'Dark',
      system: 'System',
      filled: 'Filled Style',
      filledPlaceholder: 'Choose an item',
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
      <div className="flex flex-col gap-5">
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
          value={theme}
          onValueChange={(next) => {
            if (typeof next === 'string') setTheme(next)
          }}
        />
        <Select
          variant="filled"
          label={t.filled}
          placeholder={t.filledPlaceholder}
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
        <Select
          variant="outlined"
          size="small"
          label={t.small}
          placeholder={t.themePlaceholder}
          options={[
            { label: t.light, value: 'light' },
            { label: t.dark, value: 'dark' },
          ]}
          defaultValue="light"
        />
      </div>
      <p className="demo-status">
        {t.selected}: {framework || '-'} {action ? `/ ${action}` : ''}
      </p>
    </section>
  )
}
