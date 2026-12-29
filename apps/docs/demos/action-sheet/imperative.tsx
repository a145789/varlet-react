import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Space, actionSheet, snackbar } from 'varlet-react'
import type { ActionSheetAction, ActionSheetResult } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '函数调用',
  basicUsage: '基本使用',
  modifyTitle: '修改标题',
  disabled: '禁用选项',
  disableClose: '禁用点击选项时关闭',
  customStyles: '自定义选项样式',
  minimal: '无标题与取消按钮',
  customTitle: '选择一个你喜欢的吧',
  waiting: '等待操作',
  dismissed: '已关闭',
  selectedPrefix: '您选择的是：',
  item01: '选项 01',
  item02: '选项 02',
  item03: '选项 03',
  light: '浅色主题',
  dark: '深色主题',
  system: '跟随系统',
}

const en = {
  sectionTitle: 'Function Call',
  basicUsage: 'Basic Usage',
  modifyTitle: 'Modify Title',
  disabled: 'Action Disabled',
  disableClose: 'Disable close on click action',
  customStyles: 'Custom Action Styles',
  minimal: 'No Title / Cancel',
  customTitle: 'Choose whichever you like',
  waiting: 'Waiting for action',
  dismissed: 'Dismissed',
  selectedPrefix: 'Your selected is: ',
  item01: 'Item 01',
  item02: 'Item 02',
  item03: 'Item 03',
  light: 'Light Theme',
  dark: 'Dark Theme',
  system: 'Follow System',
}

export default function ActionSheetImperativeDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [result, setResult] = useState<string | null>(null)

  const baseActions: readonly ActionSheetAction[] = [
    { name: t.item01, key: t.item01, icon: <Icon name="account-circle" size={20} /> },
    { name: t.item02, key: t.item02, icon: <Icon name="notebook" size={20} /> },
    { name: t.item03, key: t.item03, icon: <Icon name="wifi" size={20} /> },
  ]

  function report(selected: ActionSheetResult): void {
    if (selected === 'close') {
      setResult(t.dismissed)
      return
    }
    const label = String(selected.name)
    setResult(`${t.selectedPrefix}${label}`)
    snackbar.open(`${t.selectedPrefix}${label}`)
  }

  async function openBasic(): Promise<void> {
    report(await actionSheet.open({ actions: baseActions }))
  }

  async function openWithTitle(): Promise<void> {
    report(await actionSheet.open({ title: t.customTitle, actions: baseActions }))
  }

  async function openDisabled(): Promise<void> {
    report(
      await actionSheet.open({
        actions: [
          { name: t.item01, key: t.item01, icon: <Icon name="account-circle" size={20} /> },
          { name: t.item02, key: t.item02, icon: <Icon name="notebook" size={20} /> },
          { name: t.item03, key: t.item03, icon: <Icon name="wifi" size={20} />, disabled: true },
        ],
      }),
    )
  }

  function openStayOpen(): void {
    void actionSheet.open({
      actions: baseActions,
      closeOnClickAction: false,
      onSelect: (action) => report(action),
    })
  }

  async function openStyled(): Promise<void> {
    report(
      await actionSheet.open({
        actions: [
          {
            name: t.item01,
            key: t.item01,
            icon: <Icon name="file-document-outline" size={20} />,
            color: 'var(--color-success)',
          },
          {
            name: t.item02,
            key: t.item02,
            icon: <Icon name="image-outline" size={20} />,
            color: 'var(--color-warning)',
          },
          {
            name: t.item03,
            key: t.item03,
            icon: <Icon name="share" size={20} />,
            color: 'var(--color-info)',
          },
        ],
      }),
    )
  }

  async function openMinimal(): Promise<void> {
    report(
      await actionSheet.open({
        title: null,
        cancelButton: false,
        actions: [
          { name: t.light, key: 'light' },
          { name: t.dark, key: 'dark' },
          { name: t.system, key: 'system' },
        ],
      }),
    )
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={11}>
        <Button color="primary" block onClick={openBasic}>
          {t.basicUsage}
        </Button>
        <Button color="primary" block onClick={openWithTitle}>
          {t.modifyTitle}
        </Button>
        <Button color="primary" block onClick={openDisabled}>
          {t.disabled}
        </Button>
        <Button color="primary" block onClick={openStayOpen}>
          {t.disableClose}
        </Button>
        <Button color="primary" block onClick={openStyled}>
          {t.customStyles}
        </Button>
        <Button variant="outlined" color="primary" block onClick={openMinimal}>
          {t.minimal}
        </Button>
      </Space>
      <p className="demo-status">{result ?? t.waiting}</p>
    </section>
  )
}
