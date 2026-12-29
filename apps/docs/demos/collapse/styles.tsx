import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Collapse, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '可控分割线与阴影',
  showDivider: '显示分割线',
  hideDivider: '隐藏分割线',
  flatTitle: '无阴影（elevation={false}）',
  title: '标题',
  text: '文本内容',
}

const en = {
  sectionTitle: 'Controlled Divider & Elevation',
  showDivider: 'Show Divider',
  hideDivider: 'Hide Divider',
  flatTitle: 'Flat (elevation={false})',
  title: 'Title',
  text: 'Text content',
}

export default function CollapseStylesDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [divider, setDivider] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={10}>
        <Button variant="outlined" color="primary" onClick={() => setDivider((prev) => !prev)}>
          {divider ? t.hideDivider : t.showDivider}
        </Button>

        <Collapse.Root divider={divider} defaultValue={['1']}>
          <Collapse.Item value="1">
            <Collapse.Trigger>{t.title} 1</Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
          <Collapse.Item value="2">
            <Collapse.Trigger>{t.title} 2</Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
          <Collapse.Item value="3">
            <Collapse.Trigger>{t.title} 3</Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
        </Collapse.Root>

        <h4 className="demo-title mt-2">{t.flatTitle}</h4>
        <Collapse.Root elevation={false} defaultValue={['1']}>
          <Collapse.Item value="1">
            <Collapse.Trigger>{t.title} 1</Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
          <Collapse.Item value="2">
            <Collapse.Trigger>{t.title} 2</Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
        </Collapse.Root>
      </Space>
    </section>
  )
}
