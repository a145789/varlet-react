import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Collapse, Space } from 'varlet-react'
import type { CollapseValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  accordionTitle: '手风琴模式',
  toggleTitle: '切换全部 / 展开 / 收起',
  title: '标题',
  slotTitle: '这是标题',
  text: '手风琴模式下同一时间仅允许展开一个面板。',
  panelText: '文本内容',
  toggleAll: '切换全部',
  toggleAllSkip: '切换全部（跳过禁用）',
  openAll: '展开全部',
  openAllSkip: '展开全部（跳过禁用）',
  closeAll: '收起全部',
  closeAllSkip: '收起全部（跳过禁用）',
}

const en = {
  accordionTitle: 'Accordion Mode',
  toggleTitle: 'Toggle All / Open / Close',
  title: 'Title',
  slotTitle: 'This is a Title',
  text: 'Only one panel can be expanded at a time when multiple is false.',
  panelText: 'Text content',
  toggleAll: 'Toggle All',
  toggleAllSkip: 'Toggle All (Skip Disabled)',
  openAll: 'Open All',
  openAllSkip: 'Open All (Skip Disabled)',
  closeAll: 'Close All',
  closeAllSkip: 'Close All (Skip Disabled)',
}

const ITEMS: readonly { value: string; disabled?: boolean }[] = [
  { value: '1' },
  { value: '2' },
  { value: '3', disabled: true },
  { value: '4', disabled: true },
]

export default function CollapseAccordionDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [singleValue, setSingleValue] = useState<CollapseValue[]>(['1'])
  const [multiValue, setMultiValue] = useState<CollapseValue[]>(['2', '4'])

  function applyToggle(expand: boolean | 'inverse', skipDisabled: boolean): void {
    setMultiValue((prev) => {
      const next = new Set(prev)
      for (const item of ITEMS) {
        if (skipDisabled && item.disabled) {
          continue
        }
        const shouldOpen = expand === 'inverse' ? !next.has(item.value) : expand
        if (shouldOpen) {
          next.add(item.value)
        } else {
          next.delete(item.value)
        }
      }
      return Array.from(next)
    })
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.accordionTitle}</h3>
      <Collapse.Root multiple={false} value={singleValue} onValueChange={setSingleValue}>
        <Collapse.Item value="1">
          <Collapse.Trigger>{t.title} 1</Collapse.Trigger>
          <Collapse.Panel>{t.text}</Collapse.Panel>
        </Collapse.Item>
        <Collapse.Item value="2">
          <Collapse.Trigger>{t.title} 2</Collapse.Trigger>
          <Collapse.Panel>{t.text}</Collapse.Panel>
        </Collapse.Item>
      </Collapse.Root>

      <h3 className="demo-title mt-4">{t.toggleTitle}</h3>
      <Space wrap size="small" className="mb-3">
        <Button size="small" onClick={() => applyToggle('inverse', false)}>
          {t.toggleAll}
        </Button>
        <Button size="small" onClick={() => applyToggle('inverse', true)}>
          {t.toggleAllSkip}
        </Button>
        <Button size="small" variant="tonal" onClick={() => applyToggle(true, false)}>
          {t.openAll}
        </Button>
        <Button size="small" variant="tonal" onClick={() => applyToggle(true, true)}>
          {t.openAllSkip}
        </Button>
        <Button size="small" variant="outlined" onClick={() => applyToggle(false, false)}>
          {t.closeAll}
        </Button>
        <Button size="small" variant="outlined" onClick={() => applyToggle(false, true)}>
          {t.closeAllSkip}
        </Button>
      </Space>

      <Collapse.Root value={multiValue} onValueChange={setMultiValue}>
        {ITEMS.map((item) => (
          <Collapse.Item key={item.value} value={item.value} disabled={item.disabled}>
            <Collapse.Trigger>
              {t.slotTitle} {item.value}
            </Collapse.Trigger>
            <Collapse.Panel>{t.panelText}</Collapse.Panel>
          </Collapse.Item>
        ))}
      </Collapse.Root>
    </section>
  )
}
