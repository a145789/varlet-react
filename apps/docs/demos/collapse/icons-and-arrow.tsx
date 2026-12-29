import type { ReactNode } from 'react'
import { Collapse, Icon } from 'varlet-react'

export default function CollapseIconsAndArrowDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Icons, Arrow &amp; Disabled</h3>
      <Collapse.Root defaultValue={['profile']}>
        <Collapse.Item value="profile">
          <Collapse.Trigger icon={<Icon name="account-circle" size={18} />}>
            Account Settings
          </Collapse.Trigger>
          <Collapse.Panel>Manage your profile details and notification preferences.</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="security">
          <Collapse.Trigger icon={<Icon name="lock-outline" size={18} />} hideArrow>
            Hidden Arrow Trigger
          </Collapse.Trigger>
          <Collapse.Panel>
            Use hideArrow when you want a minimal header without the trailing chevron.
          </Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="disabled" disabled>
          <Collapse.Trigger icon={<Icon name="cog" size={18} />}>Disabled Item</Collapse.Trigger>
          <Collapse.Panel>This panel cannot be toggled.</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>
    </section>
  )
}
