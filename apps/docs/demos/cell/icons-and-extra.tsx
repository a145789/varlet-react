import type { ReactNode } from 'react'
import { Cell, Icon } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  iconTitle: '显示图标',
  descTitle: '图标与描述',
  content: '这是单元格',
  description: '描述信息',
}

const EN = {
  iconTitle: 'Show Icon',
  descTitle: 'Icon & Description',
  content: 'This is Cell',
  description: 'Description',
}

export default function CellIconsAndExtraDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.iconTitle}</h3>
        <div className="overflow-hidden rounded-xl bg-surface-container-low">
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
        <div className="overflow-hidden rounded-xl bg-surface-container-low">
          <Cell
            icon={<Icon name="fire" size={20} />}
            title={t.content}
            description={t.description}
            extra={<Icon name="information" size={20} />}
          />
        </div>
      </section>
    </div>
  )
}
