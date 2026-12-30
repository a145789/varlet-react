import type { ReactNode } from 'react'
import { Badge, BottomNavigation, Icon } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  badges: '徽标提示',
  disabled: '禁用状态',
  home: '首页',
  search: '搜索',
  saved: '收藏',
  profile: '我的',
  locked: '禁用',
}

const EN = {
  badges: 'Badges',
  disabled: 'Disabled State',
  home: 'Home',
  search: 'Search',
  saved: 'Saved',
  profile: 'Profile',
  locked: 'Locked',
}

export default function BottomNavigationBadgeAndDisabledDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.badges}</h3>
        <div className="overflow-hidden rounded-2xl border border-outline/30">
          <BottomNavigation.Root defaultValue="home">
            <BottomNavigation.Item
              value="home"
              label={t.home}
              icon={<Icon name="home" size={22} />}
            />
            <BottomNavigation.Item
              value="search"
              label={t.search}
              icon={<Icon name="magnify" size={22} />}
              badge
            />
            <BottomNavigation.Item
              value="heart"
              label={t.saved}
              icon={<Icon name="heart" size={22} />}
              badge={<Badge color="primary" value="66" />}
            />
            <BottomNavigation.Item
              value="messages"
              label={t.profile}
              icon={<Icon name="account-circle" size={22} />}
              badge={9}
            />
          </BottomNavigation.Root>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.disabled}</h3>
        <div className="overflow-hidden rounded-2xl border border-outline/30">
          <BottomNavigation.Root defaultValue="home">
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
              value="settings"
              label={t.locked}
              icon={<Icon name="lock" size={22} />}
              disabled
            />
            <BottomNavigation.Item
              value="profile"
              label={t.profile}
              icon={<Icon name="account-circle" size={22} />}
            />
          </BottomNavigation.Root>
        </div>
      </section>
    </div>
  )
}
