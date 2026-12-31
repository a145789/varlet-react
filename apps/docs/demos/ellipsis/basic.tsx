import type { ReactNode } from 'react'
import { Ellipsis } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  single: '单行省略',
  multi: '多行省略',
  text: '其实没有什么事情是不可能的，我都拿到世界冠军了，真的没有什么事情是不可能的。',
}

const EN = {
  single: 'Single Line Ellipsis',
  multi: 'Multiple Line Ellipsis',
  text: 'I want to say english to everyone like, even you still are normal people, you still can work a world champion and no one trust you!',
}

export default function EllipsisBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.single}</h3>
        <Ellipsis className="max-w-[200px] text-sm text-on-surface">{t.text}</Ellipsis>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.multi}</h3>
        <Ellipsis lineClamp={3} className="max-w-[200px] text-sm text-on-surface">
          {t.text}
        </Ellipsis>
      </section>
    </div>
  )
}
