import { useState } from 'react'
import type { ReactNode } from 'react'
import { Cell, FloatingPanel, Tabs } from '@clencat/varlet-react'
import type { TabsValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  customAnchors: '自定义锚点',
  currentAnchorText: '面板锚点高度为',
  dragHeadOnly: '仅头部拖拽',
}

const EN = {
  basicUsage: 'Basic Usage',
  customAnchors: 'Custom Anchors',
  currentAnchorText: 'The panel anchor height is',
  dragHeadOnly: 'Drag Head Only',
}

const LETTERS = Array.from({ length: 26 }, (_, idx) => String.fromCharCode(idx + 65))
const CUSTOM_ANCHORS = [100, 220, 360]

export default function FloatingPanelBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [active, setActive] = useState<TabsValue>(0)
  const [anchor, setAnchor] = useState(100)

  return (
    <section className="demo-section">
      <Tabs.Root value={active} onValueChange={setActive} canSwipe={false}>
        <Tabs.List className="bg-primary text-on-primary">
          <Tabs.Tab
            value={0}
            className="text-[13px] text-on-primary/70 data-[active]:text-on-primary"
          >
            {t.basicUsage}
          </Tabs.Tab>
          <Tabs.Tab
            value={1}
            className="text-[13px] text-on-primary/70 data-[active]:text-on-primary"
          >
            {t.customAnchors}
          </Tabs.Tab>
          <Tabs.Tab
            value={2}
            className="text-[13px] text-on-primary/70 data-[active]:text-on-primary"
          >
            {t.dragHeadOnly}
          </Tabs.Tab>
          <Tabs.Indicator className="bg-on-primary" />
        </Tabs.List>

        <div className="relative h-[420px] overflow-hidden bg-surface-container-low">
          <Tabs.Panel value={0}>
            <FloatingPanel fixed={false} zIndex={10}>
              {LETTERS.map((letter) => (
                <Cell key={letter} title={letter} border />
              ))}
            </FloatingPanel>
          </Tabs.Panel>

          <Tabs.Panel value={1}>
            <FloatingPanel
              fixed={false}
              anchors={CUSTOM_ANCHORS}
              anchor={anchor}
              onAnchorChange={setAnchor}
              zIndex={10}
            >
              <div className="px-4 py-2 text-center text-sm text-on-surface">
                {t.currentAnchorText} {Math.floor(anchor)} px
              </div>
            </FloatingPanel>
          </Tabs.Panel>

          <Tabs.Panel value={2}>
            <FloatingPanel fixed={false} contentDraggable={false} zIndex={10}>
              {LETTERS.map((letter) => (
                <Cell key={letter} title={letter} border />
              ))}
            </FloatingPanel>
          </Tabs.Panel>
        </div>
      </Tabs.Root>
    </section>
  )
}
