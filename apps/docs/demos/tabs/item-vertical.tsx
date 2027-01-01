import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, Tabs } from '@clencat/varlet-react'
import type { TabsValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  tabVerticalLayout: '选项卡垂直布局',
  option: '选项',
}

const EN = {
  tabVerticalLayout: 'Tab Vertical Layout',
  option: 'Option',
}

export default function TabsItemVerticalDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [active, setActive] = useState<TabsValue>(0)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.tabVerticalLayout}</h3>
      <Tabs.Root
        value={active}
        onValueChange={setActive}
        itemDirection="vertical"
        elevation
        color="var(--color-primary)"
        activeColor="var(--color-on-primary)"
        inactiveColor="var(--color-on-info)"
      >
        <Tabs.List>
          <Tabs.Tab value={0}>
            <Icon name="information" className="mb-[5px]" />
            <div>{t.option}1</div>
          </Tabs.Tab>
          <Tabs.Tab value={1}>
            <Icon name="warning" className="mb-[5px]" />
            <div>{t.option}2</div>
          </Tabs.Tab>
          <Tabs.Tab value={2}>
            <Icon name="error" className="mb-[5px]" />
            <div>{t.option}3</div>
          </Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>
    </section>
  )
}
