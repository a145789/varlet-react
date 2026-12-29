import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Popup, Space, snackbar } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '遮罩样式与交互',
  overlayClass: '自定义遮罩类名',
  noOverlay: '无遮罩层',
  locked: '禁用点击遮罩与 Esc 关闭',
  event: '注册事件（open / close）',
  text: '素胚勾勒出青花笔锋浓转淡，瓶身描绘的牡丹一如你初妆，冉冉檀香透过窗心事我了然，宣纸上走笔至此搁一半。',
  noOverlayDesc: '当前弹出层不渲染背景遮罩层。',
  lockedDesc: '已禁用点击遮罩层与 Esc 键关闭，请点击下方按钮关闭。',
  openedMsg: '弹出层已打开',
  closedMsg: '弹出层已关闭',
  dismiss: '关闭',
  gotIt: '知道了',
}

const en = {
  sectionTitle: 'Overlay Style & Behavior',
  overlayClass: 'Overlay Class',
  noOverlay: 'Without Overlay',
  locked: 'Disable Backdrop & Escape Close',
  event: 'Events (open / close)',
  text: 'As he came into the window. It was the sound of a crescendo. He came into her apartment. He left the bloodstains on the carpet.',
  noOverlayDesc: 'No backdrop overlay is rendered behind this popup.',
  lockedDesc: 'Backdrop click and Escape are disabled. Use the button below to close.',
  openedMsg: 'Popup opened',
  closedMsg: 'Popup closed',
  dismiss: 'Dismiss',
  gotIt: 'Got it',
}

export default function PopupOverlayDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [overlayClassOpen, setOverlayClassOpen] = useState(false)
  const [noOverlayOpen, setNoOverlayOpen] = useState(false)
  const [lockedOpen, setLockedOpen] = useState(false)
  const [eventOpen, setEventOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={11}>
        <Button color="primary" block onClick={() => setOverlayClassOpen(true)}>
          {t.overlayClass}
        </Button>
        <Button variant="tonal" color="primary" block onClick={() => setNoOverlayOpen(true)}>
          {t.noOverlay}
        </Button>
        <Button variant="outlined" color="warning" block onClick={() => setLockedOpen(true)}>
          {t.locked}
        </Button>
        <Button variant="outlined" color="primary" block onClick={() => setEventOpen(true)}>
          {t.event}
        </Button>
      </Space>

      <Popup
        open={overlayClassOpen}
        onOpenChange={setOverlayClassOpen}
        classNames={{
          backdrop: 'bg-black/30 backdrop-blur-[2px]',
          popup: 'rounded-[28px]',
        }}
      >
        <div className="flex max-w-70 flex-col gap-3 p-6">
          <p className="m-0 text-sm leading-relaxed text-on-surface">{t.text}</p>
          <div className="flex justify-end">
            <Button variant="text" color="primary" onClick={() => setOverlayClassOpen(false)}>
              {t.dismiss}
            </Button>
          </div>
        </div>
      </Popup>

      <Popup open={noOverlayOpen} onOpenChange={setNoOverlayOpen} position="bottom" overlay={false}>
        <div className="flex flex-col gap-3 p-5">
          <p className="m-0 text-sm text-on-surface">{t.noOverlayDesc}</p>
          <Button color="primary" block onClick={() => setNoOverlayOpen(false)}>
            {t.dismiss}
          </Button>
        </div>
      </Popup>

      <Popup
        open={lockedOpen}
        onOpenChange={setLockedOpen}
        position="center"
        closeOnClickOverlay={false}
        closeOnEscape={false}
      >
        <div className="flex max-w-70 flex-col gap-3 p-6">
          <p className="m-0 text-sm leading-relaxed text-on-surface">{t.lockedDesc}</p>
          <div className="flex justify-end">
            <Button variant="text" color="primary" onClick={() => setLockedOpen(false)}>
              {t.gotIt}
            </Button>
          </div>
        </div>
      </Popup>

      <Popup
        open={eventOpen}
        onOpenChange={(nextOpen) => {
          setEventOpen(nextOpen)
          if (nextOpen) {
            snackbar.info(t.openedMsg)
          } else {
            snackbar.warning(t.closedMsg)
          }
        }}
      >
        <div className="flex max-w-70 flex-col gap-3 p-6">
          <p className="m-0 text-sm leading-relaxed text-on-surface">{t.text}</p>
          <div className="flex justify-end">
            <Button variant="text" color="primary" onClick={() => setEventOpen(false)}>
              {t.dismiss}
            </Button>
          </div>
        </div>
      </Popup>
    </section>
  )
}
