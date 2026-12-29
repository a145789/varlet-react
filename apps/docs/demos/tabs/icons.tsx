import type { ReactNode } from 'react'
import { Icon, Tabs } from 'varlet-react'

export default function TabsIconsDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">With Icons</h3>
      <Tabs.Root defaultValue="home" color="primary">
        <Tabs.List>
          <Tabs.Tab value="home" icon={<Icon name="home" size={18} />}>
            Home
          </Tabs.Tab>
          <Tabs.Tab value="favorites" icon={<Icon name="heart" size={18} />}>
            Favorites
          </Tabs.Tab>
          <Tabs.Tab value="profile" icon={<Icon name="account-circle" size={18} />}>
            Profile
          </Tabs.Tab>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Panel value="home" className="py-3 text-sm text-on-surface-variant">
          Welcome home.
        </Tabs.Panel>
        <Tabs.Panel value="favorites" className="py-3 text-sm text-on-surface-variant">
          Your saved favorites live here.
        </Tabs.Panel>
        <Tabs.Panel value="profile" className="py-3 text-sm text-on-surface-variant">
          Account preferences and details.
        </Tabs.Panel>
      </Tabs.Root>
    </section>
  )
}
