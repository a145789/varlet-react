import type { ReactNode } from 'react'
import { Breadcrumb, Breadcrumbs } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '基础用法',
  home: '首页',
  category: '组件库',
  detail: '面包屑',
}

const EN = {
  title: 'Basic Usage',
  home: 'Home',
  category: 'Components',
  detail: 'Breadcrumbs',
}

export default function BreadcrumbsBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Breadcrumbs>
        <Breadcrumb href="#home">{t.home}</Breadcrumb>
        <Breadcrumb href="#components">{t.category}</Breadcrumb>
        <Breadcrumb current>{t.detail}</Breadcrumb>
      </Breadcrumbs>
    </section>
  )
}
