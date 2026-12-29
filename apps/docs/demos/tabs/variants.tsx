import type { ReactNode } from 'react'
import { Tabs } from 'varlet-react'

export default function TabsVariantsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Variants & Colors</h3>
      <div className="flex flex-col gap-4">
        <Tabs.Root defaultValue="a" variant="primary" color="primary">
          <Tabs.List>
            <Tabs.Tab value="a">Primary</Tabs.Tab>
            <Tabs.Tab value="b">Active</Tabs.Tab>
            <Tabs.Tab value="c">Style</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>

        <Tabs.Root defaultValue="a" variant="secondary" color="info">
          <Tabs.List>
            <Tabs.Tab value="a">Secondary</Tabs.Tab>
            <Tabs.Tab value="b">Info</Tabs.Tab>
            <Tabs.Tab value="c">Color</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>

        <Tabs.Root defaultValue="a" variant="primary" color="danger">
          <Tabs.List>
            <Tabs.Tab value="a">Danger</Tabs.Tab>
            <Tabs.Tab value="b">Alerts</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </div>
    </section>
  )
}
