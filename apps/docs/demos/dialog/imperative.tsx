import type { ReactNode } from 'react'
import { Button, Space, dialog, snackbar } from '@clencat/varlet-react'
import type { DialogAction } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '函数调用',
  basicUsage: '基本使用',
  modifyTitle: '修改标题',
  hideButton: '隐藏按钮',
  customActionButtons: '自定义操作按钮',
  handleUserBehavior: '处理用户行为',
  asyncClose: '异步关闭',
  title: '兰亭序',
  message: '兰亭临帖 行书如行云流水',
}

const en = {
  sectionTitle: 'Function Call',
  basicUsage: 'Basic Usage',
  modifyTitle: 'Modify Title',
  hideButton: 'Hide Button',
  customActionButtons: 'Custom Action Buttons',
  handleUserBehavior: 'Handle User Behavior',
  asyncClose: 'Asynchronous Closing',
  title: 'Beat It',
  message: "Don't Wanna See No Blood, Don't Be A Macho Man",
}

function notifyAction(action: DialogAction): void {
  if (action === 'confirm') {
    snackbar.success('confirm')
  } else if (action === 'cancel') {
    snackbar.danger('cancel')
  } else {
    snackbar.info('close')
  }
}

export default function DialogImperativeDemo(): ReactNode {
  const t = useDemoLocale(zh, en)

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

  async function handleAction(): Promise<void> {
    notifyAction(await dialog.open(t.message))
  }

  function asyncClose(): void {
    void dialog.open({
      message: t.message,
      onBeforeClose: (action) =>
        new Promise<boolean>((resolve) => {
          window.setTimeout(() => {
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
        <Button color="primary" block onClick={handleAction}>
          {t.handleUserBehavior}
        </Button>
        <Button color="primary" block onClick={asyncClose}>
          {t.asyncClose}
        </Button>
      </Space>
    </section>
  )
}
