import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Space, dialog, snackbar } from 'varlet-react'
import type { DialogAction } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '函数调用',
  basicUsage: '基本使用',
  modifyTitle: '修改标题',
  hideButton: '隐藏按钮',
  customActionButtons: '自定义操作按钮',
  centerAlign: '居中文本对齐',
  handleUserBehavior: '处理用户行为',
  asyncClose: '异步关闭',
  title: '兰亭序',
  message: '兰亭临帖，行书如行云流水。',
  waiting: '等待操作',
  resolvedPrefix: '返回结果：',
  confirm: '确认',
  cancel: '取消',
  close: '关闭',
  closing: '正在异步关闭...',
}

const en = {
  sectionTitle: 'Function Call',
  basicUsage: 'Basic Usage',
  modifyTitle: 'Modify Title',
  hideButton: 'Hide Button',
  customActionButtons: 'Custom Action Buttons',
  centerAlign: 'Centered Message',
  handleUserBehavior: 'Handle User Behavior',
  asyncClose: 'Asynchronous Closing',
  title: 'Beat It',
  message: "Don't wanna see no blood, don't be a macho man.",
  waiting: 'Waiting for action',
  resolvedPrefix: 'Resolved: ',
  confirm: 'confirm',
  cancel: 'cancel',
  close: 'close',
  closing: 'Closing asynchronously...',
}

export default function DialogImperativeDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [result, setResult] = useState<string | null>(null)

  function notifyAction(action: DialogAction): void {
    if (action === 'confirm') {
      snackbar.success(t.confirm)
    } else if (action === 'cancel') {
      snackbar.danger(t.cancel)
    } else {
      snackbar.info(t.close)
    }
    setResult(action)
  }

  function createBasic(): void {
    void dialog.open(t.message)
  }

  function modifyTitle(): void {
    void dialog.open({
      title: t.title,
      message: t.message,
    })
  }

  function hideButton(): void {
    void dialog.open({
      message: t.message,
      confirmButton: false,
      cancelButton: false,
    })
  }

  function customActionButtons(): void {
    void dialog.open({
      message: t.message,
      confirmButtonProps: { color: 'primary', variant: 'filled' },
      cancelButtonProps: { color: 'primary', variant: 'outlined' },
    })
  }

  function centerMessage(): void {
    void dialog.open({
      title: t.title,
      message: t.message,
      messageAlign: 'center',
    })
  }

  async function handleAction(): Promise<void> {
    const action = await dialog.open(t.message)
    notifyAction(action)
  }

  function asyncClose(): void {
    void dialog.open({
      title: t.title,
      message: t.message,
      onBeforeClose: (action) =>
        new Promise<boolean>((resolve) => {
          const handle = snackbar.loading(t.closing)
          window.setTimeout(() => {
            handle.close()
            notifyAction(action)
            resolve(true)
          }, 1000)
        }),
    })
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={11}>
        <Button color="primary" block onClick={createBasic}>
          {t.basicUsage}
        </Button>
        <Button color="primary" block onClick={modifyTitle}>
          {t.modifyTitle}
        </Button>
        <Button color="primary" block onClick={hideButton}>
          {t.hideButton}
        </Button>
        <Button color="primary" block onClick={customActionButtons}>
          {t.customActionButtons}
        </Button>
        <Button color="primary" block onClick={centerMessage}>
          {t.centerAlign}
        </Button>
        <Button color="primary" block onClick={handleAction}>
          {t.handleUserBehavior}
        </Button>
        <Button color="primary" block onClick={asyncClose}>
          {t.asyncClose}
        </Button>
      </Space>
      <p className="demo-status">{result ? `${t.resolvedPrefix}${result}` : t.waiting}</p>
    </section>
  )
}
