import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Sticky } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: 'CSS 吸顶模式',
  stickyLabel: '吸顶标题栏',
  statusPrefix: '吸顶状态：',
  fixed: '已固定',
  normal: '未固定',
  scrollTip: '在容器内向下滚动查看吸顶效果。',
}

const en = {
  sectionTitle: 'CSS Sticky Mode',
  stickyLabel: 'Sticky Header',
  statusPrefix: 'State: ',
  fixed: 'Fixed',
  normal: 'Normal',
  scrollTip: 'Scroll inside the box to see the sticky header in action.',
}

export default function StickyBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [isFixed, setIsFixed] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <p className="demo-status mb-2">
        {t.statusPrefix}
        {isFixed ? t.fixed : t.normal}
      </p>
      <div className="h-56 overflow-y-auto rounded-xl border border-outline/40 bg-surface-container-low p-3">
        <p className="mb-3 text-xs text-on-surface-variant">{t.scrollTip}</p>
        <div className="h-12" />
        <Sticky cssMode offsetTop={0} onChange={setIsFixed}>
          <Button variant="filled" color="primary" block>
            {t.stickyLabel}
          </Button>
        </Sticky>
        <div className="mt-3 space-y-2">
          {Array.from({ length: 12 }, (_, idx) => (
            <div
              key={idx}
              className="rounded-lg bg-surface px-3 py-2 text-xs text-on-surface-variant"
            >
              Row #{idx + 1}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
