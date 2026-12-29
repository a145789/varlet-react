import type { ReactNode } from 'react'
import { BottomNavigation, Icon } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function BottomNavigationBadgeAndDisabledDemo(): ReactNode {
  const t = useDemoLocale(
    {
      title: '显示徽标与禁用态',
      home: '首页',
      updates: '通知',
      inbox: '消息',
      locked: '禁用',
    },
    {
      title: 'Badges & Disabled State',
      home: 'Home',
      updates: 'Updates',
      inbox: 'Inbox',
      locked: 'Locked',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="overflow-hidden rounded-2xl border border-outline/30">
        <BottomNavigation.Root defaultValue="home">
          <BottomNavigation.Item
            value="home"
            label={t.home}
            icon={<Icon name="home" size={22} />}
          />
          <BottomNavigation.Item
            value="updates"
            label={t.updates}
            icon={<Icon name="bell-outline" size={22} />}
            badge
          />
          <BottomNavigation.Item
            value="messages"
            label={t.inbox}
            icon={<Icon name="message-text-outline" size={22} />}
            badge={66}
          />
          <BottomNavigation.Item
            value="settings"
            label={t.locked}
            icon={<Icon name="lock" size={22} />}
            disabled
          />
        </BottomNavigation.Root>
      </div>
    </section>
  )
}
