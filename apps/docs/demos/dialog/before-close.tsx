import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Dialog, snackbar } from 'varlet-react'
import type { DialogAction } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '异步关闭拦截',
  trigger: '异步关闭',
  title: '兰亭序',
  message: '点击确认或取消后按钮会进入加载状态，并在 1 秒后关闭。',
  idle: '空闲',
  closingConfirm: '正在提交确认...',
  closingCancel: '正在取消...',
  closing: '正在关闭...',
  confirmDone: '已确认并关闭',
  cancelDone: '已取消并关闭',
  closeDone: '已关闭',
}

const en = {
  sectionTitle: 'Async onBeforeClose',
  trigger: 'Async Close',
  title: 'Beat It',
  message: 'Clicking Confirm or Cancel shows button loading and disables the opposite action.',
  idle: 'Idle',
  closingConfirm: 'Confirming...',
  closingCancel: 'Canceling...',
  closing: 'Closing...',
  confirmDone: 'Confirmed and closed',
  cancelDone: 'Canceled and closed',
  closeDone: 'Closed',
}

export default function DialogBeforeCloseDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [open, setOpen] = useState(false)
  const [confirmLoading, setConfirmLoading] = useState(false)
  const [cancelLoading, setCancelLoading] = useState(false)
  const [confirmDisabled, setConfirmDisabled] = useState(false)
  const [cancelDisabled, setCancelDisabled] = useState(false)
  const [status, setStatus] = useState<string | null>(null)

  const isBusy = confirmLoading || cancelLoading

  function resetButtonStates(): void {
    setConfirmLoading(false)
    setCancelLoading(false)
    setConfirmDisabled(false)
    setCancelDisabled(false)
  }

  function handleBeforeClose(action: DialogAction, done: () => void): void {
    if (isBusy) {
      return
    }

    if (action === 'confirm') {
      setConfirmLoading(true)
      setCancelDisabled(true)
      setStatus(t.closingConfirm)
    } else if (action === 'cancel') {
      setCancelLoading(true)
      setConfirmDisabled(true)
      setStatus(t.closingCancel)
    } else {
      setStatus(t.closing)
    }

    window.setTimeout(() => {
      if (action === 'confirm') {
        snackbar.success(t.confirmDone)
        setStatus(t.confirmDone)
      } else if (action === 'cancel') {
        snackbar.danger(t.cancelDone)
        setStatus(t.cancelDone)
      } else {
        snackbar.info(t.closeDone)
        setStatus(t.closeDone)
      }
      resetButtonStates()
      done()
    }, 1000)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Button color="warning" block onClick={() => setOpen(true)}>
        {t.trigger}
      </Button>
      <p className="demo-status">{status ?? t.idle}</p>
      <Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) {
            resetButtonStates()
          }
          setOpen(nextOpen)
        }}
        title={t.title}
        message={t.message}
        closeOnClickOverlay={!isBusy}
        closeOnEscape={!isBusy}
        confirmButtonProps={{
          loading: confirmLoading,
          disabled: confirmDisabled,
        }}
        cancelButtonProps={{
          loading: cancelLoading,
          disabled: cancelDisabled,
        }}
        onBeforeClose={handleBeforeClose}
      />
    </section>
  )
}
