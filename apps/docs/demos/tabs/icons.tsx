import type { ReactNode } from 'react'
import { Icon, Tabs } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '选项卡垂直布局',
  option: '选项',
}

const EN = {
  title: 'Tab Vertical Layout',
  option: 'Option ',
}

export default function TabsIconsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <Tabs.Root defaultValue={0} variant="primary" color="primary">
          <Tabs.List>
            <Tabs.Tab value={0} icon={<Icon name="information" size={18} />}>
              {t.option}1
            </Tabs.Tab>
            <Tabs.Tab value={1} icon={<Icon name="warning" size={18} />}>
              {t.option}2
            </Tabs.Tab>
            <Tabs.Tab value={2} icon={<Icon name="error" size={18} />}>
              {t.option}3
            </Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>

        <Tabs.Root defaultValue={0} variant="secondary" color="info">
          <Tabs.List>
            <Tabs.Tab value={0} icon={<Icon name="information" size={18} />}>
              {t.option}1
            </Tabs.Tab>
            <Tabs.Tab value={1} icon={<Icon name="warning" size={18} />}>
              {t.option}2
            </Tabs.Tab>
            <Tabs.Tab value={2} icon={<Icon name="error" size={18} />}>
              {t.option}3
            </Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </div>
    </section>
  )
}
