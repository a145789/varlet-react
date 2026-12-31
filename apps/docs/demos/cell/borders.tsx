import type { ReactNode } from 'react'
import { Cell } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '显示边框',
  content: '这是单元格',
}

const EN = {
  title: 'Show Border',
  content: 'This is Cell',
}

export default function CellBordersDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div>
        <Cell border>{t.content}</Cell>
        <Cell border borderOffset={56}>
          {t.content}
        </Cell>
        <Cell>{t.content}</Cell>
      </div>
    </section>
  )
}
