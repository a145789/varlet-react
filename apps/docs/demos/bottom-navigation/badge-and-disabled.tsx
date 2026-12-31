import type { ReactNode } from 'react'
import { Badge, BottomNavigation, Icon } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  badges: '徽标提示',
  disabled: '禁用状态',
  label: '标签',
}

const EN = {
  badges: 'Show Badge',
  disabled: 'Disabled',
  label: 'label',
}

export default function BottomNavigationBadgeAndDisabledDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.badges}</h3>
        <BottomNavigation.Root defaultValue="home">
          <BottomNavigation.Item
            value="home"
            label={t.label}
            icon={<Icon name="home" size={22} />}
          />
          <BottomNavigation.Item
            value="search"
            label={t.label}
            icon={<Icon name="magnify" size={22} />}
            badge
          />
          <BottomNavigation.Item
            value="heart"
            label={t.label}
            icon={<Icon name="heart" size={22} />}
            badge={<Badge color="primary" value="66" />}
          />
          <BottomNavigation.Item
            value="messages"
            label={t.label}
            icon={<Icon name="account-circle" size={22} />}
          />
        </BottomNavigation.Root>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.disabled}</h3>
        <BottomNavigation.Root defaultValue="home">
          <BottomNavigation.Item
            value="home"
            label={t.label}
            icon={<Icon name="home" size={22} />}
          />
          <BottomNavigation.Item
            value="search"
            label={t.label}
            icon={<Icon name="magnify" size={22} />}
          />
          <BottomNavigation.Item
            value="settings"
            label={t.label}
            icon={<Icon name="lock" size={22} />}
            disabled
          />
          <BottomNavigation.Item
            value="profile"
            label={t.label}
            icon={<Icon name="account-circle" size={22} />}
          />
        </BottomNavigation.Root>
      </section>
    </div>
  )
}
