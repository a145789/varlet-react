import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Ellipsis } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  ctrlTitle: '双向绑定',
  clickTitle: '点击文字展开',
  toggle: '切换',
  text: '其实没有什么事情是不可能的，我都拿到世界冠军了，真的没有什么事情是不可能的。',
}

const EN = {
  ctrlTitle: 'Two-way Binding',
  clickTitle: 'Click On Text To Expand',
  toggle: 'Toggle',
  text: 'I want to say english to everyone like, even you still are normal people, you still can work a world champion and no one trust you!',
}

export default function EllipsisExpandDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.ctrlTitle}</h3>
        <div>
          <Button size="small" color="primary" onClick={() => setExpanded((prev) => !prev)}>
            {t.toggle}
          </Button>
        </div>
        <Ellipsis expand={expanded} className="max-w-[200px] text-sm text-on-surface">
          {t.text}
        </Ellipsis>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.clickTitle}</h3>
        <Ellipsis
          lineClamp={3}
          expandTrigger="click"
          tooltip={false}
          className="max-w-[200px] text-sm text-on-surface"
        >
          {t.text}
        </Ellipsis>
      </section>
    </div>
  )
}
