import { useState } from 'react'
import type { ReactNode } from 'react'
import { OtpInput } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function OtpInputBasicDemo(): ReactNode {
  const [code, setCode] = useState('')
  const [completed, setCompleted] = useState('')
  const t = useDemoLocale(
    {
      title: '基础用法与外观变体',
      outlined: '描边（默认）',
      filled: '填充',
      standard: '标准下划线',
      status: '当前值',
      completed: '已完成',
      empty: '（空）',
    },
    {
      title: 'Basic Usage & Variants',
      outlined: 'Outlined (default)',
      filled: 'Filled',
      standard: 'Standard underline',
      status: 'Value',
      completed: 'Completed',
      empty: '(empty)',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.outlined}</span>
          <OtpInput
            length={6}
            variant="outlined"
            value={code}
            onValueChange={setCode}
            onComplete={setCompleted}
            aria-label={t.outlined}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.filled}</span>
          <OtpInput length={4} variant="filled" aria-label={t.filled} />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">{t.standard}</span>
          <OtpInput length={4} variant="standard" aria-label={t.standard} />
        </div>
      </div>
      <p className="demo-status">
        {t.status}: {code || t.empty}
        {completed ? ` · ${t.completed}: ${completed}` : ''}
      </p>
    </section>
  )
}
