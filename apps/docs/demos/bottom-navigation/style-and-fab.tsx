import { useState } from 'react'
import type { ReactNode } from 'react'
import { BottomNavigation, Button, Icon, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const CUSTOM_ACTIVE_CLASS =
  'data-[active]:text-warning [&_[data-active]]:bg-warning-container [&_[data-active]]:text-on-warning-container'

const ZH = {
  customColor: '自定义激活色',
  variant: '边框与阴影（MD3 胶囊风格）',
  fabTitle: '悬浮按钮',
  home: '首页',
  explore: '发现',
  search: '搜索',
  saved: '收藏',
  alerts: '提醒',
  profile: '我的',
  fabHint: '点击中间 FAB 按钮切换导航项数量',
  toggleFab: '切换导航项',
}

const EN = {
  customColor: 'Custom Active Color',
  variant: 'Border & Elevation (MD3 Pill)',
  fabTitle: 'FAB Slot',
  home: 'Home',
  explore: 'Explore',
  search: 'Search',
  saved: 'Saved',
  alerts: 'Alerts',
  profile: 'Profile',
  fabHint: 'Tap the center FAB to toggle item count',
  toggleFab: 'Toggle items',
}

export default function BottomNavigationStyleAndFabDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [isEven, setIsEven] = useState(true)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.customColor}</h3>
        <div className="overflow-hidden rounded-2xl border border-outline/30">
          <BottomNavigation.Root defaultValue={0}>
            <BottomNavigation.Item
              value={0}
              label={t.home}
              icon={<Icon name="home" size={22} />}
              className={CUSTOM_ACTIVE_CLASS}
            />
            <BottomNavigation.Item
              value={1}
              label={t.search}
              icon={<Icon name="magnify" size={22} />}
              className={CUSTOM_ACTIVE_CLASS}
            />
            <BottomNavigation.Item
              value={2}
              label={t.saved}
              icon={<Icon name="heart" size={22} />}
              className={CUSTOM_ACTIVE_CLASS}
            />
            <BottomNavigation.Item
              value={3}
              label={t.profile}
              icon={<Icon name="account-circle" size={22} />}
              className={CUSTOM_ACTIVE_CLASS}
            />
          </BottomNavigation.Root>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.variant}</h3>
        <Space direction="column" size="normal">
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
          <div className="overflow-hidden rounded-2xl pb-1">
            <BottomNavigation.Root defaultValue="home" elevation={3}>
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
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.fabTitle}</h3>
        <div className="pt-6">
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
        <p className="demo-status">{t.fabHint}</p>
      </section>
    </div>
  )
}
