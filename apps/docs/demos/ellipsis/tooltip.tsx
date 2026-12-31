import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Ellipsis, Icon } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  overflowOnly: '溢出检测',
  toggleSize: '切换文本容器尺寸',
  line: '单行省略',
  multiLine: '多行省略',
  overflowSingle: '文本溢出时才可以点击展开。',
  overflowMulti: '只有文本被截断时才可以点击展开，展开后可以查看完整内容并再次收起。',
  custom: '自定义 Tooltip',
  text: '其实没有什么事情是不可能的，我都拿到世界冠军了，真的没有什么事情是不可能的。',
}

const EN = {
  overflowOnly: 'Overflow Detection',
  toggleSize: 'Toggle Text Container Size',
  line: 'Single Line Ellipsis',
  multiLine: 'Multiple Line Ellipsis',
  overflowSingle: 'Click to expand only when this text overflows.',
  overflowMulti:
    'Only truncated text can be expanded. Click it to view the full content, then click it again to collapse.',
  custom: 'Custom Tooltip',
  text: 'I want to say english to everyone like, even you still are normal people, you still can work a world champion and no one trust you!',
}

export default function EllipsisTooltipDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [narrow, setNarrow] = useState(true)

  return (
    <div className="flex flex-col gap-5">
      <section className="demo-section">
        <h3 className="demo-title">{t.overflowOnly}</h3>
        <div>
          <Button size="small" color="primary" onClick={() => setNarrow((prev) => !prev)}>
            {t.toggleSize}
          </Button>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-on-surface-variant">{t.line}</span>
          <Ellipsis
            expandTrigger="click"
            expandableOnOverflow
            tooltipOnOverflow
            style={{ maxWidth: narrow ? '50%' : '100%' }}
            className="text-sm text-on-surface"
          >
            {t.overflowSingle}
          </Ellipsis>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs text-on-surface-variant">{t.multiLine}</span>
          <Ellipsis
            expandTrigger="click"
            expandableOnOverflow
            tooltipOnOverflow
            lineClamp={2}
            style={{ maxWidth: narrow ? '50%' : '100%' }}
            className="text-sm text-on-surface"
          >
            {t.overflowMulti}
          </Ellipsis>
        </div>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.custom}</h3>
        <Ellipsis
          tooltip={{ color: 'primary', content: <Icon name="github" size={16} /> }}
          className="max-w-[200px] text-sm text-on-surface"
        >
          {t.text}
        </Ellipsis>
      </section>
    </div>
  )
}
