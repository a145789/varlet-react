import type { ReactNode } from 'react'
import { ShimmerText } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '语义色彩',
  default: '默认流光',
  primary: '主要流光',
  info: '信息流光',
  success: '成功流光',
  warning: '警告流光',
  danger: '危险流光',
}

const EN = {
  title: 'Semantic Colors',
  default: 'Default Shimmer',
  primary: 'Primary Shimmer',
  info: 'Info Shimmer',
  success: 'Success Shimmer',
  warning: 'Warning Shimmer',
  danger: 'Danger Shimmer',
}

const COLORS = ['default', 'primary', 'info', 'success', 'warning', 'danger'] as const

export default function ShimmerTextColorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-2.5 text-base font-medium">
        {COLORS.map((color) => (
          <ShimmerText key={color} color={color}>
            {t[color]}
          </ShimmerText>
        ))}
      </div>
    </section>
  )
}
