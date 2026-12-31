import type { ReactNode } from 'react'
import { Cell, Icon } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  iconTitle: '显示图标',
  descTitle: '显示描述',
  content: '这是单元格',
  description: '描述',
}

const EN = {
  iconTitle: 'Show Icon',
  descTitle: 'Show Description',
  content: 'This is Cell',
  description: 'Description',
}

export default function CellIconsAndExtraDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.iconTitle}</h3>
        <div>
          <Cell
            icon={<Icon name="fire" size={20} />}
            title={t.content}
            extra={<Icon name="information" size={20} />}
          />
          <Cell
            icon={<Icon name="fire" size={20} />}
            title={t.content}
            extra={<Icon name="information" size={20} />}
          />
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.descTitle}</h3>
        <div>
          <Cell
            icon={<Icon name="fire" size={20} />}
            title={t.content}
            description={t.description}
            extra={<Icon name="information" size={20} />}
          />
          <Cell title={t.content} description={t.description} />
        </div>
      </section>
    </div>
  )
}
