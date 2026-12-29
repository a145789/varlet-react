import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Icon, Snackbar, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  iconsTitle: '图标插槽',
  create: '创建',
  next: '继续',
  remove: '删除',
  eventsTitle: '注册事件',
  click: '点击',
  touchstart: '触摸',
  autoLoading: '自动加载',
  clickSuccess: '点击成功',
  touchstartSuccess: '触摸成功',
  asyncDone: '异步操作成功',
}

const EN = {
  iconsTitle: 'Icon Slots',
  create: 'Create',
  next: 'Continue',
  remove: 'Delete',
  eventsTitle: 'Events',
  click: 'Click',
  touchstart: 'Touchstart',
  autoLoading: 'Auto Loading',
  clickSuccess: 'Click Success',
  touchstartSuccess: 'Touchstart Success',
  asyncDone: 'Async action succeeded',
}

export default function ButtonIconsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [message, setMessage] = useState('')
  const [open, setOpen] = useState(false)

  function showToast(text: string): void {
    setMessage(text)
    setOpen(true)
  }

  function handleAutoLoadingClick(): Promise<void> {
    return new Promise((resolve) => {
      window.setTimeout(() => {
        showToast(t.asyncDone)
        resolve()
      }, 1500)
    })
  }

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.iconsTitle}</h3>
        <Space size={[10, 10]}>
          <Button color="primary" startIcon={<Icon name="plus" />}>
            {t.create}
          </Button>
          <Button variant="tonal" color="info" endIcon={<Icon name="arrow-right" />}>
            {t.next}
          </Button>
          <Button variant="outlined" color="danger" startIcon={<Icon name="trash-can-outline" />}>
            {t.remove}
          </Button>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.eventsTitle}</h3>
        <Space size={[10, 10]}>
          <Button color="success" onClick={() => showToast(t.clickSuccess)}>
            {t.click}
          </Button>
          <Button color="success" onTouchStart={() => showToast(t.touchstartSuccess)}>
            {t.touchstart}
          </Button>
          <Button color="success" autoLoading onClick={handleAutoLoadingClick}>
            {t.autoLoading}
          </Button>
        </Space>
      </section>

      <Snackbar open={open} onOpenChange={setOpen} type="success" content={message} />
    </div>
  )
}
