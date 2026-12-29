import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Ellipsis, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  clickTitle: '点击展开 / 收起',
  ctrlTitle: '受控展开状态',
  expand: '展开全文',
  collapse: '收起文本',
  text: '点击这段被截断的文字即可平滑切换展开与收起状态，也可以通过受控 expand 属性与外部按钮联动控制。该组件支持键盘 Enter 和 Space 触发展开。',
}

const EN = {
  clickTitle: 'Click to Expand / Collapse',
  ctrlTitle: 'Controlled Expand State',
  expand: 'Expand Text',
  collapse: 'Collapse Text',
  text: 'Click this truncated paragraph to toggle between expanded and collapsed states. It also supports controlled expand props and keyboard Enter/Space activation.',
}

export default function EllipsisExpandDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.clickTitle}</h3>
        <Ellipsis
          lineClamp={2}
          expandTrigger="click"
          tooltip={false}
          className="max-w-[260px] text-sm leading-relaxed text-on-surface"
        >
          {t.text}
        </Ellipsis>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.ctrlTitle}</h3>
        <Space direction="column" size={10}>
          <Button size="small" color="primary" onClick={() => setExpanded((prev) => !prev)}>
            {expanded ? t.collapse : t.expand}
          </Button>
          <Ellipsis
            expand={expanded}
            tooltip={false}
            className="max-w-[260px] text-sm leading-relaxed text-on-surface"
          >
            {t.text}
          </Ellipsis>
        </Space>
      </section>
    </div>
  )
}
