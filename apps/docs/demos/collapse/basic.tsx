import { useState } from 'react'
import type { ReactNode } from 'react'
import { Collapse } from 'varlet-react'
import type { CollapseValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '基本使用',
  title1: '标题 1',
  title2: '标题 2',
  text: '文本内容，支持同时展开多个折叠面板。',
  expandedPrefix: '当前展开：',
  none: '无',
}

const en = {
  sectionTitle: 'Basic Usage',
  title1: 'Title 1',
  title2: 'Title 2',
  text: 'Text content. Multiple collapse panels can remain expanded simultaneously.',
  expandedPrefix: 'Expanded: ',
  none: 'None',
}

export default function CollapseBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [value, setValue] = useState<CollapseValue[]>(['1'])

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Collapse.Root value={value} onValueChange={setValue}>
        <Collapse.Item value="1">
          <Collapse.Trigger>{t.title1}</Collapse.Trigger>
          <Collapse.Panel>{t.text}</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="2">
          <Collapse.Trigger>{t.title2}</Collapse.Trigger>
          <Collapse.Panel>{t.text}</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>
      <p className="demo-status">
        {t.expandedPrefix}
        {value.length > 0 ? value.join(', ') : t.none}
      </p>
    </section>
  )
}
