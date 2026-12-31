import type { ReactNode } from 'react'
import { Tabs } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '容器垂直布局',
  option: '选项',
}

const EN = {
  title: 'Tabs Vertical Layout',
  option: 'Option ',
}

export default function TabsVerticalDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex gap-6">
        <Tabs.Root defaultValue={0} orientation="vertical" color="primary">
          <Tabs.List>
            <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
            <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
            <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>

        <Tabs.Root defaultValue={0} orientation="vertical" indicatorVariant="short" color="primary">
          <Tabs.List>
            <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
            <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
            <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </div>
    </section>
  )
}
