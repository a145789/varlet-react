import type { ReactNode } from 'react'
import { ShimmerText } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  title: '主题色',
  generating: '内容生成中',
}

const EN = {
  title: 'Theme Color',
  generating: 'Generating content',
}

const COLORS = ['default', 'primary', 'info', 'success', 'warning', 'danger'] as const

export default function ShimmerTextColorsDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col items-start gap-3 text-base font-medium">
        {COLORS.map((color) => (
          <ShimmerText key={color} color={color}>
            {t.generating}
          </ShimmerText>
        ))}
      </div>
    </section>
  )
}
