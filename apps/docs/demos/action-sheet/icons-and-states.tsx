import { useState } from 'react'
import type { ReactNode } from 'react'
import { ActionSheet, Button, Icon, Space, snackbar } from 'varlet-react'
import type { ActionSheetAction } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '禁用、拦截关闭与自定义样式',
  disabled: '禁用选项',
  disableClose: '禁用点击选项时关闭',
  customStyles: '自定义选项样式',
  manageTitle: '管理选项',
  dismiss: '关闭',
  selectedPrefix: '您选择的是：',
  none: '无',
  item01: '选项 01',
  item02: '选项 02',
  item03: '选项 03（已禁用）',
  share: '分享',
  copy: '复制链接',
  delete: '删除',
}

const en = {
  sectionTitle: 'Disabled, Stay Open & Custom Styles',
  disabled: 'Action Disabled',
  disableClose: 'Disable close on click action',
  customStyles: 'Custom Action Styles',
  manageTitle: 'Manage Item',
  dismiss: 'Dismiss',
  selectedPrefix: 'Your selected is: ',
  none: 'None',
  item01: 'Item 01',
  item02: 'Item 02',
  item03: 'Item 03 (Disabled)',
  share: 'Share',
  copy: 'Copy Link',
  delete: 'Delete',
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

export default function ActionSheetIconsAndStatesDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [disabledOpen, setDisabledOpen] = useState(false)
  const [stayOpen, setStayOpen] = useState(false)
  const [styledOpen, setStyledOpen] = useState(false)
  const [lastAction, setLastAction] = useState<string | null>(null)

  const disabledActions: readonly ActionSheetAction[] = [
    { name: t.item01, key: t.item01, icon: <Icon name="account-circle" size={20} /> },
    { name: t.item02, key: t.item02, icon: <Icon name="notebook" size={20} /> },
    { name: t.item03, key: t.item03, icon: <Icon name="wifi" size={20} />, disabled: true },
  ]

  const basicActions: readonly ActionSheetAction[] = [
    { name: t.share, key: t.share, icon: <Icon name="share-outline" size={20} /> },
    { name: t.copy, key: t.copy, icon: <Icon name="content-copy" size={20} /> },
    { name: t.delete, key: t.delete, icon: <Icon name="trash-can-outline" size={20} /> },
  ]

  const styledActions: readonly ActionSheetAction[] = [
    {
      name: t.item01,
      key: t.item01,
      icon: <Icon name="account-circle" size={20} />,
      color: 'var(--color-success)',
    },
    {
      name: t.item02,
      key: t.item02,
      icon: <LayersIcon />,
      color: 'var(--color-warning)',
    },
    {
      name: t.item03.replace(/（.*）|\s*\(.*\)/, ''),
      key: 'info',
      icon: <Icon name="wifi" size={20} />,
      color: 'var(--color-info)',
    },
    {
      name: t.delete,
      key: t.delete,
      icon: <Icon name="trash-can-outline" size={20} />,
      color: 'var(--color-danger)',
    },
  ]

  function handleSelect(action: ActionSheetAction): void {
    const label = String(action.name)
    setLastAction(label)
    snackbar.open(`${t.selectedPrefix}${label}`)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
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
      <p className="demo-status">
        {t.selectedPrefix}
        {lastAction ?? t.none}
      </p>

      <ActionSheet
        open={disabledOpen}
        onOpenChange={setDisabledOpen}
        actions={disabledActions}
        onSelect={handleSelect}
      />
      <ActionSheet
        open={stayOpen}
        onOpenChange={setStayOpen}
        title={t.manageTitle}
        actions={basicActions}
        cancelButtonText={t.dismiss}
        closeOnClickAction={false}
        onSelect={handleSelect}
      />
      <ActionSheet
        open={styledOpen}
        onOpenChange={setStyledOpen}
        actions={styledActions}
        onSelect={handleSelect}
      />
    </section>
  )
}
