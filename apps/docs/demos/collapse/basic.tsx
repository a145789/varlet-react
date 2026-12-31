import { useState } from 'react'
import type { ReactNode } from 'react'
import { Collapse } from '@clencat/varlet-react'
import type { CollapseValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '基本使用',
  title: '标题',
  text: '文本',
}

const en = {
  sectionTitle: 'Basic Usage',
  title: 'Title',
  text: 'Text',
}

export default function CollapseBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [value, setValue] = useState<CollapseValue[]>(['1'])

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Collapse.Root value={value} onValueChange={setValue}>
        <Collapse.Item value="1">
          <Collapse.Trigger>{t.title}</Collapse.Trigger>
          <Collapse.Panel>{t.text}</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="2">
          <Collapse.Trigger>{t.title}</Collapse.Trigger>
          <Collapse.Panel>{t.text}</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>
    </section>
  )
}
