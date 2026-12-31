import type { ReactNode } from 'react'
import { Divider } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  dashed: '虚线',
  hairline: '0.5px 分割线',
  inset: '缩进',
}

const EN = {
  dashed: 'Dashed Divider',
  hairline: '0.5px Divider',
  inset: 'Inset Divider',
}

export default function DividerStylesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.dashed}</h3>
        <Divider dashed />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.inset}</h3>
        <div className="flex flex-col gap-6">
          <Divider inset />
          <Divider inset={36} />
          <Divider inset="-36px" />
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.hairline}</h3>
        <Divider hairline />
      </section>
    </div>
  )
}
