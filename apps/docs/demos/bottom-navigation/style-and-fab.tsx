import { useState } from 'react'
import type { ReactNode } from 'react'
import { BottomNavigation, Button, Icon, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function BottomNavigationStyleAndFabDemo(): ReactNode {
  const [isEven, setIsEven] = useState(true)
  const t = useDemoLocale(
    {
      title: '边框、阴影与悬浮按钮',
      home: '首页',
      explore: '发现',
      search: '搜索',
      saved: '收藏',
      alerts: '提醒',
      profile: '我的',
      fabHint: '点击中间 FAB 按钮切换导航项数量',
      toggleFab: '切换导航项',
    },
    {
      title: 'Border, Elevation & FAB',
      home: 'Home',
      explore: 'Explore',
      search: 'Search',
      saved: 'Saved',
      alerts: 'Alerts',
      profile: 'Profile',
      fabHint: 'Tap the center FAB to toggle item count',
      toggleFab: 'Toggle items',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space direction="column" size="large">
        <div className="overflow-hidden rounded-2xl">
          <BottomNavigation.Root defaultValue="home" border>
            <BottomNavigation.Item
              value="home"
              label={t.home}
              icon={<Icon name="home" size={22} />}
            />
            <BottomNavigation.Item
              value="explore"
              label={t.explore}
              icon={<Icon name="star" size={22} />}
            />
            <BottomNavigation.Item
              value="profile"
              label={t.profile}
              icon={<Icon name="account-circle" size={22} />}
            />
          </BottomNavigation.Root>
        </div>

        <div className="pt-4">
          <BottomNavigation.Root
            defaultValue="home"
            elevation={3}
            fab={
              <Button
                shape="fab"
                color="primary"
                aria-label={t.toggleFab}
                onClick={() => setIsEven((prev) => !prev)}
              >
                <Icon name="heart" size={22} />
              </Button>
            }
          >
            <BottomNavigation.Item
              value="home"
              label={t.home}
              icon={<Icon name="home" size={22} />}
            />
            <BottomNavigation.Item
              value="search"
              label={t.search}
              icon={<Icon name="magnify" size={22} />}
            />
            <BottomNavigation.Item
              value="favorites"
              label={t.saved}
              icon={<Icon name="heart-outline" size={22} />}
            />
            <BottomNavigation.Item
              value="alerts"
              label={t.alerts}
              icon={<Icon name="bell-outline" size={22} />}
            />
            {!isEven && (
              <BottomNavigation.Item
                value="profile"
                label={t.profile}
                icon={<Icon name="account-circle" size={22} />}
              />
            )}
          </BottomNavigation.Root>
        </div>
      </Space>
      <p className="demo-status">{t.fabHint}</p>
    </section>
  )
}
