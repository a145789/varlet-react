import type { ReactNode } from 'react'
import { BottomNavigation, Button, Icon, Space } from 'varlet-react'

export default function BottomNavigationStyleAndFabDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Border, Elevation &amp; FAB</h3>
      <Space direction="column" size="large">
        <div className="overflow-hidden rounded-2xl">
          <BottomNavigation.Root defaultValue="home" border>
            <BottomNavigation.Item
              value="home"
              label="Home"
              icon={<Icon name="home" size={22} />}
            />
            <BottomNavigation.Item
              value="explore"
              label="Explore"
              icon={<Icon name="star" size={22} />}
            />
            <BottomNavigation.Item
              value="profile"
              label="Profile"
              icon={<Icon name="account-circle" size={22} />}
            />
          </BottomNavigation.Root>
        </div>

        <div className="pt-4">
          <BottomNavigation.Root
            defaultValue="home"
            elevation={3}
            fab={
              <Button shape="fab" color="primary" aria-label="Create">
                <Icon name="plus" size={22} />
              </Button>
            }
          >
            <BottomNavigation.Item
              value="home"
              label="Home"
              icon={<Icon name="home" size={22} />}
            />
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
      </Space>
    </section>
  )
}
