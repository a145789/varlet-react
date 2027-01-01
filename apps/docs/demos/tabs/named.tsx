import { useState } from 'react'
import type { ReactNode } from 'react'
import { Tabs } from '@clencat/varlet-react'
import type { TabsValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  namedTab: '具名选项卡',
  option: '选项',
}

const EN = {
  namedTab: 'Named Tab',
  option: 'Option',
}

export default function TabsNamedDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [active, setActive] = useState<TabsValue>('option-1')

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.namedTab}</h3>
      <Tabs.Root value={active} onValueChange={setActive}>
        <Tabs.List>
          <Tabs.Tab value="option-1">{t.option}1</Tabs.Tab>
          <Tabs.Tab value="option-2">{t.option}2</Tabs.Tab>
          <Tabs.Tab value="option-3">{t.option}3</Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>
    </section>
  )
}
