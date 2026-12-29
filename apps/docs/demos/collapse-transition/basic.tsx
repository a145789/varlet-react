import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, CollapseTransition } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  sectionTitle: '基本使用',
  toggle: '切换展开',
  collapse: '收起内容',
  body: '这是通过 @base-ui/react/collapsible 实现的平滑折叠过渡区域，展开与收起时自动过渡高度与透明度。',
}

const en = {
  sectionTitle: 'Basic Usage',
  toggle: 'Expand Content',
  collapse: 'Collapse Content',
  body: 'Smooth height and opacity transition powered by @base-ui/react/collapsible.',
}

export default function CollapseTransitionBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [expand, setExpand] = useState(false)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.sectionTitle}</h3>
      <Button variant="filled" color="primary" onClick={() => setExpand((prev) => !prev)}>
        {expand ? t.collapse : t.toggle}
      </Button>
      <CollapseTransition expand={expand} className="mt-3">
        <div className="rounded-xl bg-surface-container-low p-4 text-sm text-on-surface-variant">
          {t.body}
        </div>
      </CollapseTransition>
    </section>
  )
}
