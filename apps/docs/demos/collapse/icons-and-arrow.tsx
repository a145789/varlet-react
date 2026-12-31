import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Collapse, Icon } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  disabledTitle: '禁用',
  customTitle: '自定义内容',
  disable: '禁用',
  enable: '启用',
  title: '标题',
  slotTitle: '这是标题',
  slotContent: '这是内容',
  text: '文本',
}

const en = {
  disabledTitle: 'Disabled',
  customTitle: 'Custom Content',
  disable: 'Disabled',
  enable: 'Enable',
  title: 'Title',
  slotTitle: 'This is a Title',
  slotContent: 'This is a content',
  text: 'Text',
}

export default function CollapseIconsAndArrowDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [disabled, setDisabled] = useState(false)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.disabledTitle}</h3>
        <div>
          <Button variant="tonal" color="primary" onClick={() => setDisabled((prev) => !prev)}>
            {disabled ? t.enable : t.disable}
          </Button>
        </div>
        <Collapse.Root defaultValue={['1']}>
          <Collapse.Item value="1" disabled={disabled}>
            <Collapse.Trigger>{t.title}</Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
          <Collapse.Item value="2" disabled={disabled}>
            <Collapse.Trigger>{t.title}</Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
        </Collapse.Root>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.customTitle}</h3>
        <Collapse.Root defaultValue={['1']}>
          <Collapse.Item value="1">
            <Collapse.Trigger icon={<Icon name="account-circle" size={20} />}>
              {t.slotTitle}
            </Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
          <Collapse.Item value="2">
            <Collapse.Trigger icon="^_^" hideArrow>
              {t.slotTitle}
            </Collapse.Trigger>
            <Collapse.Panel>{t.slotContent}</Collapse.Panel>
          </Collapse.Item>
        </Collapse.Root>
      </section>
    </div>
  )
}
