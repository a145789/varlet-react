import { useState } from 'react'
import type { ReactNode } from 'react'
import { ActionSheet, Button, Icon, Space, snackbar } from '@clencat/varlet-react'
import type { ActionSheetAction } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '组件调用',
  basicUsage: '基本使用',
  modifyTitle: '修改标题',
  customTitle: '选择一个你喜欢的吧',
  selectedPrefix: '您选择的是:',
}

const en = {
  sectionTitle: 'Component Call',
  basicUsage: 'Basic Usage',
  modifyTitle: 'Modify Title',
  customTitle: 'Choose whichever you like',
  selectedPrefix: 'Your selected is:',
}

const ACTIONS: readonly ActionSheetAction[] = [
  { name: 'Item 01', icon: <Icon name="account-circle" size={20} /> },
  { name: 'Item 02', icon: <Icon name="notebook" size={20} /> },
  { name: 'Item 03', icon: <Icon name="wifi" size={20} /> },
]

export default function ActionSheetBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [basicOpen, setBasicOpen] = useState(false)
  const [titleOpen, setTitleOpen] = useState(false)

  function handleSelect(action: ActionSheetAction): void {
    snackbar.open(`${t.selectedPrefix}${String(action.name)}`)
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

      <ActionSheet
        open={basicOpen}
        onOpenChange={setBasicOpen}
        actions={ACTIONS}
        onSelect={handleSelect}
      />
      <ActionSheet
        open={titleOpen}
        onOpenChange={setTitleOpen}
        title={t.customTitle}
        actions={ACTIONS}
        onSelect={handleSelect}
      />
    </section>
  )
}
