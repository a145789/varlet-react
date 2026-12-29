import type { ReactNode } from 'react'
import { AppBar, Button, Icon, Tabs } from 'varlet-react'

export default function AppBarWithContentDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Extended Content &amp; Safe Area</h3>
      <AppBar
        title="Explore"
        color="surface"
        safeAreaTop
        left={
          <Button variant="text" shape="round" size="small" className="text-inherit">
            <Icon name="arrow-left" size={20} />
          </Button>
        }
        right={
          <Button variant="text" shape="round" size="small" className="text-inherit">
            <Icon name="cog-outline" size={20} />
          </Button>
        }
      >
        <Tabs.Root defaultValue="all" color="primary">
          <Tabs.List>
            <Tabs.Tab value="all">All</Tabs.Tab>
            <Tabs.Tab value="popular">Popular</Tabs.Tab>
            <Tabs.Tab value="latest">Latest</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </AppBar>
    </section>
  )
}
