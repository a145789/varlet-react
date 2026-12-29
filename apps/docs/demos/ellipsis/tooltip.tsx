import type { ReactNode } from 'react'
import { Ellipsis } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  custom: '自定义 Tooltip 样式与内容',
  overflowOnly: '仅在溢出时显示 Tooltip',
  short: '短文本（不会显示提示）',
  long: '悬停查看完整提示内容：这是一段超出容器宽度的长文本示例，会自动包装 Tooltip 组件。',
  tip: '自定义主色提示框内容',
}

const EN = {
  custom: 'Custom Tooltip Color & Content',
  overflowOnly: 'Tooltip Only on Overflow',
  short: 'Short text (no tooltip)',
  long: 'Hover to view full content: this long sample overflows its container and wraps Tooltip automatically.',
  tip: 'Custom primary tooltip content',
}

export default function EllipsisTooltipDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.custom}</h3>
        <Ellipsis
          tooltip={{ color: 'primary', side: 'bottom', content: t.tip }}
          className="max-w-[240px] text-sm text-on-surface"
        >
          {t.long}
        </Ellipsis>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.overflowOnly}</h3>
        <div className="flex flex-col gap-2">
          <Ellipsis tooltipOnOverflow className="max-w-[240px] text-sm text-on-surface-variant">
            {t.short}
          </Ellipsis>
          <Ellipsis tooltipOnOverflow className="max-w-[240px] text-sm text-on-surface">
            {t.long}
          </Ellipsis>
        </div>
      </section>
    </div>
  )
}
