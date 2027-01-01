import { useState } from 'react'
import type { ReactNode } from 'react'
import { Tabs } from '@clencat/varlet-react'
import type { TabsValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  stickyLayout: '开启粘性布局',
  option: '选项',
}

const EN = {
  stickyLayout: 'Sticky Layout',
  option: 'Option',
}

export default function TabsStickyDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [active, setActive] = useState<TabsValue>(0)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.stickyLayout}</h3>
      <Tabs.Root
        value={active}
        onValueChange={setActive}
        sticky
        offsetTop="56px"
        elevation
        color="var(--color-primary)"
        activeColor="var(--color-on-primary)"
        inactiveColor="var(--color-on-info)"
      >
        <Tabs.List>
          <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
          <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
          <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>
    </section>
  )
}
