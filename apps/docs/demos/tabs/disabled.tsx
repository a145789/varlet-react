import { useState } from 'react'
import type { ReactNode } from 'react'
import { Tabs, useTheme } from '@clencat/varlet-react'
import type { TabsValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  disabled: '禁用选项',
  option: '选项',
}

const EN = {
  disabled: 'Tab Disabled',
  option: 'Option',
}

export default function TabsDisabledDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const theme = useTheme()
  const [active, setActive] = useState<TabsValue>(0)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.disabled}</h3>
      <Tabs.Root
        value={active}
        onValueChange={setActive}
        elevation
        color="var(--color-primary)"
        activeColor="var(--color-on-primary)"
        inactiveColor="var(--color-on-info)"
        disabledColor={theme === 'dark' ? '#bbb' : undefined}
      >
        <Tabs.List>
          <Tabs.Tab value={0}>{t.option}1</Tabs.Tab>
          <Tabs.Tab value={1}>{t.option}2</Tabs.Tab>
          <Tabs.Tab value={2} disabled>
            {t.disabled}
          </Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
      </Tabs.Root>
    </section>
  )
}
