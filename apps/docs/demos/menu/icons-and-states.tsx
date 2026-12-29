import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Menu } from 'varlet-react'

export default function MenuIconsAndStatesDemo(): ReactNode {
  const [lastAction, setLastAction] = useState('None')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Icons, Disabled &amp; Danger</h3>
      <div className="demo-row">
        <Menu.Root>
          <Menu.Trigger
            render={
              <Button variant="tonal" color="primary" startIcon={<Icon name="dots-vertical" />}>
                Actions
              </Button>
            }
          />
          <Menu.Portal>
            <Menu.Positioner align="start">
              <Menu.Popup>
                <Menu.Item
                  icon={<Icon name="content-copy" size={18} />}
                  onClick={() => setLastAction('Copy')}
                >
                  Copy Link
                </Menu.Item>
                <Menu.Item
                  icon={<Icon name="share-outline" size={18} />}
                  onClick={() => setLastAction('Share')}
                >
                  Share
                </Menu.Item>
                <Menu.Item icon={<Icon name="download" size={18} />} disabled>
                  Download (Disabled)
                </Menu.Item>
                <Menu.Separator />
                <Menu.Item
                  icon={<Icon name="trash-can-outline" size={18} />}
                  danger
                  onClick={() => setLastAction('Delete')}
                >
                  Delete Item
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
      <p className="demo-status">Last action: {lastAction}</p>
    </section>
  )
}
