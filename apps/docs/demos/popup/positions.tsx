import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Popup, Space } from '@clencat/varlet-react'
import type { PopupPosition } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '弹出位置',
  center: '居中弹出',
  bottom: '下方弹出',
  top: '上方弹出',
  left: '左侧弹出',
  right: '右侧弹出',
  text: '素胚勾勒出青花笔锋浓转淡, 瓶身描绘的牡丹一如你初妆, 冉冉檀香透过窗心事我了然, 宣纸上走笔至此搁一半。',
}

const en = {
  sectionTitle: 'Popup Position',
  center: 'Center Popup',
  bottom: 'Below Popup',
  top: 'Above Popup',
  left: 'Left Popup',
  right: 'Right Popup',
  text: 'As he came into the window. It was the sound of a crescendo. He came into her apartment. He left the bloodstains on the carpet.',
}

const POSITIONS: readonly PopupPosition[] = ['center', 'bottom', 'top', 'left', 'right']

export default function PopupPositionsDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<PopupPosition>('center')

  const labels: Record<PopupPosition, string> = {
    center: t.center,
    bottom: t.bottom,
    top: t.top,
    left: t.left,
    right: t.right,
  }

  function openWith(nextPosition: PopupPosition): void {
    setPosition(nextPosition)
    setOpen(true)
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Space direction="column" size={11}>
        {POSITIONS.map((item) => (
          <Button key={item} color="primary" block onClick={() => openWith(item)}>
            {labels[item]}
          </Button>
        ))}
      </Space>

      <Popup open={open} onOpenChange={setOpen} position={position} safeArea>
        <div className="w-[280px] p-6 text-sm leading-relaxed text-on-surface">{t.text}</div>
      </Popup>
    </section>
  )
}
