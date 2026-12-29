import type { ReactNode } from 'react'
import { Collapse } from 'varlet-react'

export default function CollapseBasicDemo(): ReactNode {
  return (
    <section className="demo-section">
      <h3 className="demo-title">Basic Collapse</h3>
      <Collapse.Root defaultValue={['1']}>
        <Collapse.Item value="1">
          <Collapse.Trigger>Material Design 3</Collapse.Trigger>
          <Collapse.Panel>
            Adaptive color tokens, elevation layers, and rounded surfaces ported from Varlet.
          </Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="2">
          <Collapse.Trigger>React 19 Native</Collapse.Trigger>
          <Collapse.Panel>
            Uses native ref props, Context values, and React Compiler with zero boilerplate.
          </Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="3">
          <Collapse.Trigger>Base UI Primitives</Collapse.Trigger>
          <Collapse.Panel>
            Built on accessible keyboard navigation and smooth CSS height transitions.
          </Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>
    </section>
  )
}
