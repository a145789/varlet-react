import { useState } from 'react'
import type { ReactNode } from 'react'
import { AppBar, Button, Icon, Tabs } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function AppBarWithContentDemo(): ReactNode {
  const [tab, setTab] = useState<string | number>('all')
  const t = useDemoLocale(
    {
      title: '扩展内容与安全区域',
      barTitle: '探索',
      tabAll: '全部',
      tabPopular: '热门',
      tabLatest: '最新',
      current: '当前选项卡',
    },
    {
      title: 'Extended Content & Safe Area',
      barTitle: 'Explore',
      tabAll: 'All',
      tabPopular: 'Popular',
      tabLatest: 'Latest',
      current: 'Active tab',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <AppBar
        title={t.barTitle}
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
        <Tabs.Root value={tab} onValueChange={setTab} color="primary">
          <Tabs.List className="bg-transparent">
            <Tabs.Tab value="all">{t.tabAll}</Tabs.Tab>
            <Tabs.Tab value="popular">{t.tabPopular}</Tabs.Tab>
            <Tabs.Tab value="latest">{t.tabLatest}</Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </AppBar>
      <p className="demo-status">
        {t.current}: {String(tab)}
      </p>
    </section>
  )
}
