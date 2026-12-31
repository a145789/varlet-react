import type { ReactNode } from 'react'
import { Divider, Icon } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basic: '基本使用',
  withDesc: '带有文字描述的分割线',
  desc: '文字描述',
  custom: '自定义描述内容',
}

const EN = {
  basic: 'Basic Usage',
  withDesc: 'Description Text',
  desc: 'Description',
  custom: 'Custom Description',
}

export default function DividerBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.basic}</h3>
        <Divider />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.withDesc}</h3>
        <Divider description={t.desc} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.custom}</h3>
        <Divider>
          <Icon name="heart-outline" className="mx-3 text-danger" />
        </Divider>
      </section>
    </div>
  )
}
