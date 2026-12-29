import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Overlay } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '嵌入内容',
  showContent: '嵌入内容',
  text: '素胚勾勒出青花笔锋浓转淡，瓶身描绘的牡丹一如你初妆，冉冉檀香透过窗心事我了然，宣纸上走笔至此搁一半。',
  close: '关闭',
}

const en = {
  sectionTitle: 'Overlay Content',
  showContent: 'Overlay Content',
  text: 'As he came into the window. It was the sound of a crescendo. He came into her apartment. He left the bloodstains on the carpet.',
  close: 'Close',
}

export default function OverlayContentDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [open, setOpen] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Button color="primary" block onClick={() => setOpen(true)}>
        {t.showContent}
      </Button>
      <Overlay open={open} onOpenChange={setOpen}>
        <div className="w-[312px] max-w-[calc(100vw-32px)] rounded-[28px] bg-surface-container-highest p-6 text-on-surface shadow-lg">
          <p className="m-0 text-sm leading-relaxed">{t.text}</p>
          <div className="mt-4 flex justify-end">
            <Button variant="text" color="primary" onClick={() => setOpen(false)}>
              {t.close}
            </Button>
          </div>
        </div>
      </Overlay>
    </section>
  )
}
