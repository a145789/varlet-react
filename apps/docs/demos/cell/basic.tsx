import type { ReactNode } from 'react'
import { Cell } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basic: '基本使用',
  descTitle: '显示描述',
  content: '这是单元格',
  description: '这是一段单元格描述文字',
}

const EN = {
  basic: 'Basic Usage',
  descTitle: 'Show Description',
  content: 'This is Cell',
  description: 'Secondary description text for this cell',
}

export default function CellBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basic}</h3>
        <div className="overflow-hidden rounded-xl bg-surface-container-low">
          <Cell>{t.content}</Cell>
          <Cell>{t.content}</Cell>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.descTitle}</h3>
        <div className="overflow-hidden rounded-xl bg-surface-container-low">
          <Cell title={t.content} description={t.description} />
        </div>
      </section>
    </div>
  )
}
