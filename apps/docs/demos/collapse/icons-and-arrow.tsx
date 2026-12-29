import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Collapse, Icon, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '自定义内容、隐藏箭头与禁用',
  disableBtn: '禁用面板',
  enableBtn: '启用面板',
  slotTitle: '这是标题',
  slotContent: '这是自定义内容',
  hideArrowTitle: '隐藏右侧箭头',
  disabledTitle: '可切换禁用状态',
  text: '文本内容',
}

const en = {
  sectionTitle: 'Custom Content, Arrow & Disabled',
  disableBtn: 'Disable Items',
  enableBtn: 'Enable Items',
  slotTitle: 'This is a Title',
  slotContent: 'This is custom content',
  hideArrowTitle: 'Hidden Arrow',
  disabledTitle: 'Toggleable Disabled State',
  text: 'Text content',
}

export default function CollapseIconsAndArrowDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [disabled, setDisabled] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={10}>
        <Collapse.Root defaultValue={['1']}>
          <Collapse.Item value="1">
            <Collapse.Trigger icon={<Icon name="account-circle" size={20} />}>
              {t.slotTitle}
            </Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
          <Collapse.Item value="2">
            <Collapse.Trigger icon="^_^">{t.slotTitle}</Collapse.Trigger>
            <Collapse.Panel>{t.slotContent}</Collapse.Panel>
          </Collapse.Item>
          <Collapse.Item value="3">
            <Collapse.Trigger hideArrow>{t.hideArrowTitle}</Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
        </Collapse.Root>

        <Button variant="tonal" color="primary" onClick={() => setDisabled((prev) => !prev)}>
          {disabled ? t.enableBtn : t.disableBtn}
        </Button>

        <Collapse.Root defaultValue={['1']}>
          <Collapse.Item value="1" disabled={disabled}>
            <Collapse.Trigger>{t.disabledTitle} 1</Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
          <Collapse.Item value="2" disabled={disabled}>
            <Collapse.Trigger>{t.disabledTitle} 2</Collapse.Trigger>
            <Collapse.Panel>{t.text}</Collapse.Panel>
          </Collapse.Item>
        </Collapse.Root>
      </Space>
    </section>
  )
}
