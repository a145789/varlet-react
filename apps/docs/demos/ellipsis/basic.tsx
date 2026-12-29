import type { ReactNode } from 'react'
import { Ellipsis } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  single: '单行省略',
  multi: '多行省略（3 行）',
  text: '这是一段很长的示例文本，用于展示 Ellipsis 组件在单行与多行模式下的自动截断省略效果。它遵循 Material Design 3 排版规范，并在溢出时自动隐藏多余内容。',
}

const EN = {
  single: 'Single Line',
  multi: 'Multi Line (3 lines)',
  text: 'This is a very long sample paragraph demonstrating how the Ellipsis component gracefully truncates single-line and multi-line text while preserving Material Design 3 typography.',
}

export default function EllipsisBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.single}</h3>
        <Ellipsis className="max-w-[260px] text-sm text-on-surface">{t.text}</Ellipsis>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.multi}</h3>
        <Ellipsis lineClamp={3} className="max-w-[260px] text-sm leading-relaxed text-on-surface">
          {t.text}
        </Ellipsis>
      </section>
    </div>
  )
}
