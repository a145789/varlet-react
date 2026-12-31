import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Popup, Space, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  overlayStyle: '遮罩层样式',
  overlayClass: '遮罩层class',
  event: '注册事件',
  text: '素胚勾勒出青花笔锋浓转淡, 瓶身描绘的牡丹一如你初妆, 冉冉檀香透过窗心事我了然, 宣纸上走笔至此搁一半。',
}

const en = {
  overlayStyle: 'Overlay Style',
  overlayClass: 'Overlay Class',
  event: 'Event',
  text: 'As he came into the window. It was the sound of a crescendo. He came into her apartment. He left the bloodstains on the carpet.',
}

export default function PopupOverlayDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [overlayClassOpen, setOverlayClassOpen] = useState(false)
  const [eventOpen, setEventOpen] = useState(false)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.overlayStyle}</h3>
        <Space direction="column" size={11}>
          <Button color="primary" block onClick={() => setOverlayClassOpen(true)}>
            {t.overlayClass}
          </Button>
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.event}</h3>
        <Button color="primary" block onClick={() => setEventOpen(true)}>
          {t.event}
        </Button>
      </section>

      <Popup
        open={overlayClassOpen}
        onOpenChange={setOverlayClassOpen}
        classNames={{
          backdrop: 'bg-black/30',
        }}
      >
        <div className="w-[280px] p-6 text-sm leading-relaxed text-on-surface">{t.text}</div>
      </Popup>

      <Popup
        open={eventOpen}
        onOpenChange={(nextOpen) => {
          setEventOpen(nextOpen)
          if (nextOpen) {
            snackbar.info('open')
          } else {
            snackbar.warning('close')
          }
        }}
      >
        <div className="w-[280px] p-6 text-sm leading-relaxed text-on-surface">{t.text}</div>
      </Popup>
    </div>
  )
}
