import type { ReactNode } from 'react'
import { Fab } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const COLORS = ['default', 'primary', 'info', 'success', 'warning', 'danger'] as const

const ZH = {
  title: '语义色彩',
  default: '默认',
  primary: '主要',
  info: '信息',
  success: '成功',
  warning: '警告',
  danger: '危险',
}

const EN = {
  title: 'Colors',
  default: 'default',
  primary: 'primary',
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
}

export default function FabColorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="grid grid-cols-3 gap-3">
        {COLORS.map((color) => (
          <div
            key={color}
            className="flex flex-col items-center gap-2 rounded-xl border border-outline/20 bg-surface-container-low p-3"
          >
            <Fab fixed={false} color={color} />
            <span className="text-xs text-on-surface-variant">{t[color]}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
