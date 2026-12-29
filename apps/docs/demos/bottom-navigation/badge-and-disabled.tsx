import type { ReactNode } from 'react'
import { BottomNavigation, Icon } from 'varlet-react'

export default function BottomNavigationBadgeAndDisabledDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Badges &amp; Disabled State</h3>
      <div className="overflow-hidden rounded-2xl border border-outline/30">
        <BottomNavigation.Root defaultValue="home">
          <BottomNavigation.Item value="home" label="Home" icon={<Icon name="home" size={22} />} />
          <BottomNavigation.Item
            value="updates"
            label="Updates"
            icon={<Icon name="bell-outline" size={22} />}
            badge
          />
          <BottomNavigation.Item
            value="messages"
            label="Inbox"
            icon={<Icon name="message-text-outline" size={22} />}
            badge={12}
          />
          <BottomNavigation.Item
            value="settings"
            label="Locked"
            icon={<Icon name="lock" size={22} />}
            disabled
          />
        </BottomNavigation.Root>
      </div>
    </section>
  )
}
