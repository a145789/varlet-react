import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Collapse } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '可控的分割线',
  showDivider: '显示分割线',
  hideDivider: '隐藏分割线',
  flatTitle: '无阴影',
  title: '标题',
  text: '文本',
}

const en = {
  sectionTitle: 'Controlled Divider',
  showDivider: 'Show Divider',
  hideDivider: 'Hide Divider',
  flatTitle: 'Flat',
  title: 'Title',
  text: 'Text',
}

export default function CollapseStylesDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [divider, setDivider] = useState(false)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.sectionTitle}</h3>
        <div>
          <Button variant="outlined" color="primary" onClick={() => setDivider((prev) => !prev)}>
            {divider ? t.hideDivider : t.showDivider}
          </Button>
        </div>

        <Collapse.Root divider={divider} defaultValue={['1']}>
          <Collapse.Item value="1">
            <Collapse.Trigger>{t.title}</Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
          <Collapse.Item value="2">
            <Collapse.Trigger>{t.title}</Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
          <Collapse.Item value="3">
            <Collapse.Trigger>{t.title}</Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
        </Collapse.Root>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.flatTitle}</h3>
        <Collapse.Root elevation={false} defaultValue={['1']}>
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
    </div>
  )
}
