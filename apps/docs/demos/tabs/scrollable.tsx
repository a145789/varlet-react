import { useState } from 'react'
import type { ReactNode } from 'react'
import { Tabs } from '@clencat/varlet-react'
import type { TabsValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  enableScroll: '开启滚动',
  option: '选项',
}

const EN = {
  enableScroll: 'Enable Scroll',
  option: 'Option',
}

export default function TabsScrollableDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [active, setActive] = useState<TabsValue>(0)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.enableScroll}</h3>
      <Tabs.Root
        value={active}
        onValueChange={setActive}
        elevation
        color="var(--color-primary)"
        activeColor="var(--color-on-primary)"
        inactiveColor="var(--color-on-info)"
      >
        <Tabs.List>
          {Array.from({ length: 8 }, (_, index) => (
            <Tabs.Tab key={index} value={index}>
              {t.option}
              {index + 1}
            </Tabs.Tab>
          ))}
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>
    </section>
  )
}
