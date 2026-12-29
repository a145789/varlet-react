import { useState } from 'react'
import type { ReactNode } from 'react'
import { Collapse } from 'varlet-react'

export default function CollapseAccordionDemo(): ReactNode {
  const [value, setValue] = useState<(string | number)[]>(['a'])

  return (
    <section className="demo-section">
      <h3 className="demo-title">Accordion (Controlled)</h3>
      <Collapse.Root multiple={false} value={value} onValueChange={setValue}>
        <Collapse.Item value="a">
          <Collapse.Trigger>Step 1: Install</Collapse.Trigger>
          <Collapse.Panel>Install varlet-react with pnpm, npm, or yarn.</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="b">
          <Collapse.Trigger>Step 2: Configure Theme</Collapse.Trigger>
          <Collapse.Panel>Wrap your app in VarletProvider and import styles.css.</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="c">
          <Collapse.Trigger>Step 3: Build</Collapse.Trigger>
          <Collapse.Panel>Compose mobile-first UIs with accessible MD3 components.</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>
      <p className="demo-status">Expanded: {value.length > 0 ? value.join(', ') : 'None'}</p>
    </section>
  )
}
