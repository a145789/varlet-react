import type { ReactNode } from 'react'
import { Collapse } from 'varlet-react'

export default function CollapseStylesDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Divider &amp; Elevation</h3>
      <Collapse.Root divider={false} elevation={2} defaultValue={['1']}>
        <Collapse.Item value="1">
          <Collapse.Trigger>No Divider, Elevation 2</Collapse.Trigger>
          <Collapse.Panel>
            Hide separators with divider=&#123;false&#125; and customize shadow depth via elevation.
          </Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="2">
          <Collapse.Trigger>Second Panel</Collapse.Trigger>
          <Collapse.Panel>Clean surface hierarchy without horizontal borders.</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>
      <Collapse.Root elevation={false}>
        <Collapse.Item value="flat">
          <Collapse.Trigger>Flat (No Elevation)</Collapse.Trigger>
          <Collapse.Panel>
            Set elevation=&#123;false&#125; to remove the default shadow.
          </Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>
    </section>
  )
}
