import { useState } from 'react'
import type { ReactNode } from 'react'
import { BottomNavigation, Icon } from 'varlet-react'

export default function BottomNavigationBasicDemo(): ReactNode {
  const [value, setValue] = useState<string | number>('home')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Navigation</h3>
      <div className="overflow-hidden rounded-2xl border border-outline/30">
        <BottomNavigation.Root value={value} onValueChange={setValue}>
          <BottomNavigation.Item value="home" label="Home" icon={<Icon name="home" size={22} />} />
          <BottomNavigation.Item
            value="search"
            label="Search"
            icon={<Icon name="magnify" size={22} />}
          />
          <BottomNavigation.Item
            value="favorites"
            label="Saved"
            icon={<Icon name="heart-outline" size={22} />}
          />
          <BottomNavigation.Item
            value="profile"
            label="Profile"
            icon={<Icon name="account-circle" size={22} />}
          />
        </BottomNavigation.Root>
      </div>
      <p className="demo-status">Active tab: {String(value)}</p>
    </section>
  )
}
