import { useState } from 'react'
import type { ReactNode } from 'react'
import { Cell, FloatingPanel } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ANCHORS = [88, 220, 340]

export default function FloatingPanelBasicDemo(): ReactNode {
  const [anchor, setAnchor] = useState(88)
  const t = useDemoLocale(
    {
      title: '可拖拽底部面板',
      current: '当前锚点高度',
      hint: '拖拽顶部把手或内容区在 88 / 220 / 340px 之间切换',
      item: '列表项',
    },
    {
      title: 'Draggable Floating Panel',
      current: 'Current anchor',
      hint: 'Drag the handle or content to snap between 88 / 220 / 340px',
      item: 'List item',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="relative h-[380px] overflow-hidden rounded-2xl border border-outline/30 bg-surface-container">
        <div className="p-4 text-sm text-on-surface-variant">
          <p className="font-medium text-on-surface">
            {t.current}: {anchor}px
          </p>
          <p className="mt-1">{t.hint}</p>
        </div>
        <FloatingPanel
          fixed={false}
          anchors={ANCHORS}
          anchor={anchor}
          onAnchorChange={setAnchor}
          zIndex={10}
        >
          {Array.from({ length: 12 }, (_, idx) => (
            <Cell key={idx} title={`${t.item} ${idx + 1}`} border />
          ))}
        </FloatingPanel>
      </div>
    </section>
  )
}
