import type { ReactNode } from 'react'
import { Icon, Tabs } from 'varlet-react'

export default function TabsVerticalDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Vertical Orientation</h3>
      <Tabs.Root
        defaultValue="general"
        orientation="vertical"
        color="primary"
        className="flex gap-4"
      >
        <Tabs.List>
          <Tabs.Tab value="general" icon={<Icon name="cog" size={18} />}>
            General
          </Tabs.Tab>
          <Tabs.Tab value="alerts" icon={<Icon name="bell" size={18} />}>
            Alerts
          </Tabs.Tab>
          <Tabs.Tab value="starred" icon={<Icon name="star" size={18} />}>
            Starred
          </Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="general" className="flex-1 p-2 text-sm text-on-surface-variant">
          General workspace preferences and language settings.
        </Tabs.Panel>
        <Tabs.Panel value="alerts" className="flex-1 p-2 text-sm text-on-surface-variant">
          Manage push notifications and email summaries.
        </Tabs.Panel>
        <Tabs.Panel value="starred" className="flex-1 p-2 text-sm text-on-surface-variant">
          Quickly access your starred items.
        </Tabs.Panel>
      </Tabs.Root>
    </section>
  )
}
