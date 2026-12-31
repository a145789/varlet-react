import type { ReactNode } from 'react'
import { Breadcrumb, Breadcrumbs, Icon } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  custom: '自定义分隔符',
  override: '单项覆盖分隔符',
  icon: '图标分隔符',
  level1: '首页',
  level2: '列表',
  level3: '详情',
}

const EN = {
  custom: 'Custom Separator',
  override: 'Per-Item Separator',
  icon: 'Icon Separator',
  level1: 'Home',
  level2: 'List',
  level3: 'Detail',
}

export default function BreadcrumbsSeparatorDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.custom}</h3>
        <Breadcrumbs separator="\\">
          <Breadcrumb href="#home">{t.level1}</Breadcrumb>
          <Breadcrumb href="#list">{t.level2}</Breadcrumb>
          <Breadcrumb current>{t.level3}</Breadcrumb>
        </Breadcrumbs>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.override}</h3>
        <Breadcrumbs>
          <Breadcrumb href="#home">{t.level1}</Breadcrumb>
          <Breadcrumb href="#list" separator="~">
            {t.level2}
          </Breadcrumb>
          <Breadcrumb current>{t.level3}</Breadcrumb>
        </Breadcrumbs>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.icon}</h3>
        <Breadcrumbs separator={<Icon name="chevron-right" size={16} />}>
          <Breadcrumb href="#home">{t.level1}</Breadcrumb>
          <Breadcrumb href="#list">{t.level2}</Breadcrumb>
          <Breadcrumb current>{t.level3}</Breadcrumb>
        </Breadcrumbs>
      </section>
    </div>
  )
}
