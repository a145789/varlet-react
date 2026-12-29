import { useState } from 'react'
import type { ReactNode } from 'react'
import { Tabs } from 'varlet-react'

export default function TabsBasicDemo(): ReactNode {
  const [value, setValue] = useState('overview')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Tabs</h3>
      <Tabs.Root value={value} onValueChange={(next) => setValue(String(next))}>
        <Tabs.List>
          <Tabs.Tab value="overview">Overview</Tabs.Tab>
          <Tabs.Tab value="features">Features</Tabs.Tab>
          <Tabs.Tab value="pricing" disabled>
            Disabled
          </Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="overview" className="py-3 text-sm text-on-surface-variant">
          Overview content built on @base-ui/react/tabs with MD3 active indicators.
        </Tabs.Panel>
        <Tabs.Panel value="features" className="py-3 text-sm text-on-surface-variant">
          Supports keyboard navigation, RTL, controlled and uncontrolled state.
        </Tabs.Panel>
        <Tabs.Panel value="pricing" className="py-3 text-sm text-on-surface-variant">
          This tab is disabled.
        </Tabs.Panel>
      </Tabs.Root>
    </section>
  )
}
