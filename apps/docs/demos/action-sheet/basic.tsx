import { useState } from 'react'
import type { ReactNode } from 'react'
import { ActionSheet, Button, Icon, Space, snackbar } from 'varlet-react'
import type { ActionSheetAction } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '组件调用',
  basicUsage: '基本使用',
  modifyTitle: '修改标题',
  customTitle: '选择一个你喜欢的吧',
  selectedPrefix: '您选择的是：',
  none: '无',
  item01: '选项 01',
  item02: '选项 02',
  item03: '选项 03',
}

const en = {
  sectionTitle: 'Component Call',
  basicUsage: 'Basic Usage',
  modifyTitle: 'Modify Title',
  customTitle: 'Choose whichever you like',
  selectedPrefix: 'Your selected is: ',
  none: 'None',
  item01: 'Item 01',
  item02: 'Item 02',
  item03: 'Item 03',
}

export default function ActionSheetBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [basicOpen, setBasicOpen] = useState(false)
  const [titleOpen, setTitleOpen] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)

  const actions: readonly ActionSheetAction[] = [
    { name: t.item01, key: t.item01, icon: <Icon name="account-circle" size={20} /> },
    { name: t.item02, key: t.item02, icon: <Icon name="notebook" size={20} /> },
    { name: t.item03, key: t.item03, icon: <Icon name="wifi" size={20} /> },
  ]

  function handleSelect(action: ActionSheetAction): void {
    const label = String(action.key ?? action.name)
    setSelected(label)
    snackbar.open(`${t.selectedPrefix}${label}`)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={11}>
        <Button color="warning" block onClick={() => setBasicOpen(true)}>
          {t.basicUsage}
        </Button>
        <Button color="warning" block onClick={() => setTitleOpen(true)}>
          {t.modifyTitle}
        </Button>
      </Space>
      <p className="demo-status">
        {t.selectedPrefix}
        {selected ?? t.none}
      </p>

      <ActionSheet
        open={basicOpen}
        onOpenChange={setBasicOpen}
        actions={actions}
        onSelect={handleSelect}
      />
      <ActionSheet
        open={titleOpen}
        onOpenChange={setTitleOpen}
        title={t.customTitle}
        actions={actions}
        onSelect={handleSelect}
      />
    </section>
  )
}
