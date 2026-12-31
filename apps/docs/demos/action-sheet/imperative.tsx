import type { ReactNode } from 'react'
import { Button, Icon, Space, actionSheet, snackbar } from '@clencat/varlet-react'
import type { ActionSheetAction, ActionSheetResult } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '函数调用',
  basicUsage: '基本使用',
  modifyTitle: '修改标题',
  disabled: '禁用选项',
  disableClose: '禁用点击选项时关闭动作面板',
  customStyles: '自定义选项样式',
  customTitle: '选择一个你喜欢的吧',
  selectedPrefix: '您选择的是:',
}

const en = {
  sectionTitle: 'Function Call',
  basicUsage: 'Basic Usage',
  modifyTitle: 'Modify Title',
  disabled: 'Action Disabled',
  disableClose: 'Disable close on click action',
  customStyles: 'Custom Action Styles',
  customTitle: 'Choose whichever you like',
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

const BASE_ACTIONS: readonly ActionSheetAction[] = [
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

export default function ActionSheetImperativeDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

  function report(selected: ActionSheetResult): void {
    if (selected !== 'close') {
      snackbar.open(`${t.selectedPrefix}${String(selected.name)}`)
    }
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={11}>
        <Button
          color="primary"
          block
          onClick={async () => report(await actionSheet.open({ actions: BASE_ACTIONS }))}
        >
          {t.basicUsage}
        </Button>
        <Button
          color="primary"
          block
          onClick={async () =>
            report(await actionSheet.open({ title: t.customTitle, actions: BASE_ACTIONS }))
          }
        >
          {t.modifyTitle}
        </Button>
        <Button
          color="primary"
          block
          onClick={async () => report(await actionSheet.open({ actions: DISABLED_ACTIONS }))}
        >
          {t.disabled}
        </Button>
        <Button
          color="primary"
          block
          onClick={() =>
            void actionSheet.open({
              actions: BASE_ACTIONS,
              closeOnClickAction: false,
              onSelect: (action) => report(action),
            })
          }
        >
          {t.disableClose}
        </Button>
        <Button
          color="primary"
          block
          onClick={async () => report(await actionSheet.open({ actions: STYLED_ACTIONS }))}
        >
          {t.customStyles}
        </Button>
      </Space>
    </section>
  )
}
