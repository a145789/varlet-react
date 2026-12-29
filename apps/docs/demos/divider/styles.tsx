import type { ReactNode } from 'react'
import { Divider } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  dashed: '虚线',
  hairline: '0.5px 分割线',
  inset: '缩进',
  defaultInset: '默认缩进 (72px)',
  customInset: '自定义缩进 (36px)',
}

const EN = {
  dashed: 'Dashed Divider',
  hairline: '0.5px Hairline Divider',
  inset: 'Inset Divider',
  defaultInset: 'Default inset (72px)',
  customInset: 'Custom inset (36px)',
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
        <h3 className="demo-title">{t.hairline}</h3>
        <Divider hairline />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.inset}</h3>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-on-surface-variant">{t.defaultInset}</span>
            <Divider inset />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-on-surface-variant">{t.customInset}</span>
            <Divider inset={36} />
          </div>
        </div>
      </section>
    </div>
  )
}
