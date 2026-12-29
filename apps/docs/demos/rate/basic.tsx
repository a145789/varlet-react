import { useState } from 'react'
import type { ReactNode } from 'react'
import { Rate } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function RateBasicDemo(): ReactNode {
  const [score, setScore] = useState(3)
  const [halfScore, setHalfScore] = useState(2.5)
  const t = useDemoLocale(
    {
      title: '基础用法与半星评分',
      basic: '基础评分（可清空）',
      half: '半星评分',
      score: '当前评分',
    },
    {
      title: 'Basic & Half-Star Rating',
      basic: 'Basic (clearable)',
      half: 'Half star',
      score: 'Score',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">
            {t.basic} — {t.score}: {score}
          </span>
          <Rate value={score} onValueChange={setScore} clearable />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-on-surface-variant">
            {t.half} — {t.score}: {halfScore}
          </span>
          <Rate value={halfScore} onValueChange={setHalfScore} half color="primary" />
        </div>
      </div>
    </section>
  )
}
