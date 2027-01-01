import { useState } from 'react'
import type { ReactNode } from 'react'
import { Tabs } from '@clencat/varlet-react'
import type { TabsValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  indicatorPosition: '指示器位置反转',
  option: '选项',
}

const EN = {
  indicatorPosition: 'Indicator Position Reverse',
  option: 'Option',
}

export default function TabsIndicatorPositionDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [active, setActive] = useState<TabsValue>(0)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.indicatorPosition}</h3>
      <div className="flex flex-col gap-5">
        <Tabs.Root
          value={active}
          onValueChange={setActive}
          indicatorPosition="reverse"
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

        <Tabs.Root
          value={active}
          onValueChange={setActive}
          indicatorPosition="reverse"
          indicatorVariant="short"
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

        <Tabs.Root
          value={active}
          onValueChange={setActive}
          orientation="vertical"
          indicatorPosition="reverse"
          elevation
          color="var(--color-primary)"
          activeColor="var(--color-on-primary)"
          inactiveColor="var(--color-on-info)"
        >
          <Tabs.List className="h-[120px] w-20">
            <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
            <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
            <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>

        <Tabs.Root
          value={active}
          onValueChange={setActive}
          orientation="vertical"
          indicatorPosition="reverse"
          indicatorVariant="short"
          elevation
          color="var(--color-primary)"
          activeColor="var(--color-on-primary)"
          inactiveColor="var(--color-on-info)"
        >
          <Tabs.List className="h-[120px] w-20">
            <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
            <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
            <Tabs.Tab value={2}>{t.option}3</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </div>
      <div style={{ height: '120vh' }} />
    </section>
  )
}
