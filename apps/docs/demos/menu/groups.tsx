import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Menu } from 'varlet-react'

export default function MenuGroupsDemo(): ReactNode {
  const [selected, setSelected] = useState('None')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Grouped Items</h3>
      <div className="demo-row">
        <Menu.Root>
          <Menu.Trigger render={<Button variant="outlined">Workspace</Button>} />
          <Menu.Portal>
            <Menu.Positioner align="start">
              <Menu.Popup>
                <Menu.Group>
                  <Menu.GroupLabel>Account</Menu.GroupLabel>
                  <Menu.Item
                    icon={<Icon name="account-circle" size={18} />}
                    onClick={() => setSelected('View Profile')}
                  >
                    View Profile
                  </Menu.Item>
                  <Menu.Item
                    icon={<Icon name="cog" size={18} />}
                    onClick={() => setSelected('Settings')}
                  >
                    Settings
                  </Menu.Item>
                </Menu.Group>
                <Menu.Separator />
                <Menu.Group>
                  <Menu.GroupLabel>Resources</Menu.GroupLabel>
                  <Menu.Item
                    icon={<Icon name="file-document-outline" size={18} />}
                    onClick={() => setSelected('Documentation')}
                  >
                    Documentation
                  </Menu.Item>
                  <Menu.Item
                    icon={<Icon name="help-circle-outline" size={18} />}
                    onClick={() => setSelected('Help Center')}
                  >
                    Help Center
                  </Menu.Item>
                </Menu.Group>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
      <p className="demo-status">Selected: {selected}</p>
    </section>
  )
}
