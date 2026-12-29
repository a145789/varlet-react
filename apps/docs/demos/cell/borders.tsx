import type { ReactNode } from 'react'
import { Cell } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '显示边框',
  content: '这是单元格',
  offset: '带缩进边框 (borderOffset={56})',
}

const EN = {
  title: 'Show Border',
  content: 'This is Cell',
  offset: 'Inset border (borderOffset={56})',
}

export default function CellBordersDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="overflow-hidden rounded-xl bg-surface-container-low">
        <Cell border>{t.content}</Cell>
        <Cell border borderOffset={56}>
          {t.offset}
        </Cell>
        <Cell>{t.content}</Cell>
      </div>
    </section>
  )
}
