import { useState } from 'react'
import type { ReactNode } from 'react'
import { Tabs } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function TabsBasicDemo(): ReactNode {
  const [value, setValue] = useState<string | number>('overview')
  const t = useDemoLocale(
    {
      title: '基础用法与禁用态',
      overview: '概览',
      features: '特性',
      disabled: '禁用',
      panel1: '基于 @base-ui/react/tabs 构建，自带 MD3 动画指示条。',
      panel2: '支持键盘方向键导航、RTL 以及受控/非受控状态。',
      panel3: '此选项卡已禁用。',
      scrollTitle: '开启滚动',
      option: '选项',
    },
    {
      title: 'Basic & Disabled Tabs',
      overview: 'Overview',
      features: 'Features',
      disabled: 'Disabled',
      panel1: 'Overview content built on @base-ui/react/tabs with MD3 active indicators.',
      panel2: 'Supports keyboard navigation, RTL, controlled and uncontrolled state.',
      panel3: 'This tab is disabled.',
      scrollTitle: 'Scrollable Tabs',
      option: 'Option ',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Tabs.Root value={value} onValueChange={setValue}>
        <Tabs.List>
          <Tabs.Tab value="overview">{t.overview}</Tabs.Tab>
          <Tabs.Tab value="features">{t.features}</Tabs.Tab>
          <Tabs.Tab value="disabled" disabled>
            {t.disabled}
          </Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="overview" className="py-3 text-sm text-on-surface-variant">
          {t.panel1}
        </Tabs.Panel>
        <Tabs.Panel value="features" className="py-3 text-sm text-on-surface-variant">
          {t.panel2}
        </Tabs.Panel>
        <Tabs.Panel value="disabled" className="py-3 text-sm text-on-surface-variant">
          {t.panel3}
        </Tabs.Panel>
      </Tabs.Root>

      <h3 className="demo-title">{t.scrollTitle}</h3>
      <Tabs.Root defaultValue={0} color="primary">
        <Tabs.List className="overflow-x-auto">
          {Array.from({ length: 8 }, (_, idx) => (
            <Tabs.Tab key={idx} value={idx}>
              {t.option}
              {idx + 1}
            </Tabs.Tab>
          ))}
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>
    </section>
  )
}
