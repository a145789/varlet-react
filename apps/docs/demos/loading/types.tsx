import type { ReactNode } from 'react'
import { Loading, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '类型',
  circle: 'circle 环形',
  wave: 'wave 波浪',
  dots: 'dots 圆点',
}

const EN = {
  title: 'Type',
  circle: 'circle',
  wave: 'wave',
  dots: 'dots',
}

export default function LoadingTypesDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Space align="center" justify="space-between" className="w-full py-2">
        <div className="flex flex-col items-center gap-2">
          <Loading type="circle" />
          <span className="text-xs text-on-surface-variant">{t.circle}</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Loading type="wave" />
          <span className="text-xs text-on-surface-variant">{t.wave}</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Loading type="dots" />
          <span className="text-xs text-on-surface-variant">{t.dots}</span>
        </div>
      </Space>
    </section>
  )
}
