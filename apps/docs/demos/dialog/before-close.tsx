import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Dialog, snackbar } from '@clencat/varlet-react'
import type { DialogAction } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '异步关闭',
  trigger: '异步关闭',
  title: '兰亭序',
  message: '兰亭临帖 行书如行云流水',
}

const en = {
  sectionTitle: 'Asynchronous Closing',
  trigger: 'Asynchronous Closing',
  title: 'Beat It',
  message: "Don't Wanna See No Blood, Don't Be A Macho Man",
}

export default function DialogBeforeCloseDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [open, setOpen] = useState(false)
  const [confirmLoading, setConfirmLoading] = useState(false)
  const [cancelLoading, setCancelLoading] = useState(false)
  const [confirmDisabled, setConfirmDisabled] = useState(false)
  const [cancelDisabled, setCancelDisabled] = useState(false)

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
    } else if (action === 'cancel') {
      setCancelLoading(true)
      setConfirmDisabled(true)
    }

    window.setTimeout(() => {
      if (action === 'confirm') {
        snackbar.success('confirm')
      } else if (action === 'cancel') {
        snackbar.danger('cancel')
      } else {
        snackbar.info('close')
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
