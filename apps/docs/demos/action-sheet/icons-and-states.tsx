import { useState } from 'react'
import type { ReactNode } from 'react'
import { ActionSheet, Button, Icon, Space, snackbar } from '@clencat/varlet-react'
import type { ActionSheetAction } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  disabled: '禁用选项',
  disableClose: '禁用点击选项时关闭动作面板',
  customStyles: '自定义选项样式',
  selectedPrefix: '您选择的是:',
}

const en = {
  disabled: 'Action Disabled',
  disableClose: 'Disable close on click action',
  customStyles: 'Custom Action Styles',
  selectedPrefix: 'Your selected is:',
}

function LayersIcon(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2 2 7l10 5 10-5zm0 7.8L6.45 7 12 4.2 17.55 7zm-8 1.7 8 4 8-4v2.2l-8 4-8-4zm0 4 8 4 8-4v2.2l-8 4-8-4z"
      />
    </svg>
  )
}

const ACTIONS: readonly ActionSheetAction[] = [
  { name: 'Item 01', icon: <Icon name="account-circle" size={20} /> },
  { name: 'Item 02', icon: <Icon name="notebook" size={20} /> },
  { name: 'Item 03', icon: <Icon name="wifi" size={20} /> },
]

const DISABLED_ACTIONS: readonly ActionSheetAction[] = [
  { name: 'Item 01', icon: <Icon name="account-circle" size={20} /> },
  { name: 'Item 02', icon: <Icon name="notebook" size={20} /> },
  { name: 'Item 03', icon: <Icon name="wifi" size={20} />, disabled: true },
]

const STYLED_ACTIONS: readonly ActionSheetAction[] = [
  {
    name: 'Item 01',
    icon: <Icon name="account-circle" size={20} />,
    color: 'var(--color-success)',
  },
  {
    name: 'Item 02',
    icon: <LayersIcon />,
    color: 'var(--color-warning)',
  },
  {
    name: 'Item 03',
    icon: <Icon name="wifi" size={20} />,
    color: 'var(--color-info)',
  },
]

export default function ActionSheetIconsAndStatesDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [disabledOpen, setDisabledOpen] = useState(false)
  const [stayOpen, setStayOpen] = useState(false)
  const [styledOpen, setStyledOpen] = useState(false)

  function handleSelect(action: ActionSheetAction): void {
    snackbar.open(`${t.selectedPrefix}${String(action.name)}`)
  }

  return (
    <section className="demo-section">
      <Space direction="column" size={11}>
        <Button color="warning" block onClick={() => setDisabledOpen(true)}>
          {t.disabled}
        </Button>
        <Button color="warning" block onClick={() => setStayOpen(true)}>
          {t.disableClose}
        </Button>
        <Button color="warning" block onClick={() => setStyledOpen(true)}>
          {t.customStyles}
        </Button>
      </Space>

      <ActionSheet
        open={disabledOpen}
        onOpenChange={setDisabledOpen}
        actions={DISABLED_ACTIONS}
        onSelect={handleSelect}
      />
      <ActionSheet
        open={stayOpen}
        onOpenChange={setStayOpen}
        actions={ACTIONS}
        closeOnClickAction={false}
        onSelect={handleSelect}
      />
      <ActionSheet
        open={styledOpen}
        onOpenChange={setStyledOpen}
        actions={STYLED_ACTIONS}
        onSelect={handleSelect}
      />
    </section>
  )
}
