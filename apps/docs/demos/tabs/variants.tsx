import type { ReactNode } from 'react'
import { Tabs } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function TabsVariantsDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '变体与语义色',
      primary: '主变体',
      secondary: '次变体',
      active: '激活',
      style: '样式',
      info: '信息',
      color: '颜色',
      danger: '危险',
      alerts: '提醒',
    },
    {
      title: 'Variants & Colors',
      primary: 'Primary',
      secondary: 'Secondary',
      active: 'Active',
      style: 'Style',
      info: 'Info',
      color: 'Color',
      danger: 'Danger',
      alerts: 'Alerts',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <Tabs.Root defaultValue="a" variant="primary" color="primary">
          <Tabs.List>
            <Tabs.Tab value="a">{t.primary}</Tabs.Tab>
            <Tabs.Tab value="b">{t.active}</Tabs.Tab>
            <Tabs.Tab value="c">{t.style}</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>

        <Tabs.Root defaultValue="a" variant="secondary" color="info">
          <Tabs.List>
            <Tabs.Tab value="a">{t.secondary}</Tabs.Tab>
            <Tabs.Tab value="b">{t.info}</Tabs.Tab>
            <Tabs.Tab value="c">{t.color}</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>

        <Tabs.Root defaultValue="a" variant="primary" color="danger">
          <Tabs.List>
            <Tabs.Tab value="a">{t.danger}</Tabs.Tab>
            <Tabs.Tab value="b">{t.alerts}</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </div>
    </section>
  )
}
