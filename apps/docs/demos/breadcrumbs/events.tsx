import type { ReactNode } from 'react'
import { Breadcrumb, Breadcrumbs, snackbar } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '点击事件与禁用项',
  level1: '工作台',
  level2: '已禁用节点',
  level3: '当前页面',
  clicked: '点击了：',
}

const EN = {
  title: 'Click Handler & Disabled',
  level1: 'Workspace',
  level2: 'Disabled Node',
  level3: 'Current Page',
  clicked: 'Clicked: ',
}

export default function BreadcrumbsEventsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Breadcrumbs>
        <Breadcrumb onClick={() => snackbar.open(`${t.clicked}${t.level1}`)}>{t.level1}</Breadcrumb>
        <Breadcrumb disabled onClick={() => snackbar.open(`${t.clicked}${t.level2}`)}>
          {t.level2}
        </Breadcrumb>
        <Breadcrumb current>{t.level3}</Breadcrumb>
      </Breadcrumbs>
    </section>
  )
}
