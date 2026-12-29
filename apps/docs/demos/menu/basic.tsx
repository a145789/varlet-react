import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Menu } from 'varlet-react'

export default function MenuBasicDemo(): ReactNode {
  const [selected, setSelected] = useState('None')

  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Menu</h3>
      <div className="demo-row">
        <Menu.Root>
          <Menu.Trigger render={<Button color="primary">Open Menu</Button>} />
          <Menu.Portal>
            <Menu.Positioner align="start">
              <Menu.Popup>
                <Menu.Item onClick={() => setSelected('Profile')}>Profile</Menu.Item>
                <Menu.Item onClick={() => setSelected('Preferences')}>Preferences</Menu.Item>
                <Menu.Item onClick={() => setSelected('Keyboard Shortcuts')}>
                  Keyboard Shortcuts
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
      <p className="demo-status">Selected: {selected}</p>
    </section>
  )
}
