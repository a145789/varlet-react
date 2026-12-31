import type { ReactNode } from 'react'
import { Cell } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basic: '基本使用',
  content: '这是单元格',
}

const EN = {
  basic: 'Basic Usage',
  content: 'This is Cell',
}

export default function CellBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basic}</h3>
      <div>
        <Cell>{t.content}</Cell>
        <Cell>{t.content}</Cell>
      </div>
    </section>
  )
}
