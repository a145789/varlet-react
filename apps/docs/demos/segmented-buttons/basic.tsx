import { useState } from 'react'
import type { ReactNode } from 'react'
import { SegmentedButton, SegmentedButtons } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SegmentedButtonsBasicDemo(): ReactNode {
  const [period, setPeriod] = useState<string>('week')
  const [formats, setFormats] = useState<string[]>(['bold'])
  const t = useDemoLocale(
    {
      title: '单选与多选',
      single: '单选模式',
      multiple: '多选模式',
      day: '日',
      week: '周',
      month: '月',
      bold: '加粗',
      italic: '斜体',
      underline: '下划线',
    },
    {
      title: 'Single & Multiple Selection',
      single: 'Single',
      multiple: 'Multiple',
      day: 'Day',
      week: 'Week',
      month: 'Month',
      bold: 'Bold',
      italic: 'Italic',
      underline: 'Underline',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <span className="text-xs text-on-surface-variant">
            {t.single}: {period}
          </span>
          <SegmentedButtons
            value={period}
            onValueChange={(val) => setPeriod(String(val))}
            aria-label={t.single}
          >
            <SegmentedButton value="day">{t.day}</SegmentedButton>
            <SegmentedButton value="week">{t.week}</SegmentedButton>
            <SegmentedButton value="month">{t.month}</SegmentedButton>
          </SegmentedButtons>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-xs text-on-surface-variant">
            {t.multiple}: {formats.join(', ') || '-'}
          </span>
          <SegmentedButtons
            multiple
            value={formats}
            onValueChange={(val) => setFormats(Array.isArray(val) ? val : [val])}
            color="info"
            aria-label={t.multiple}
          >
            <SegmentedButton value="bold">{t.bold}</SegmentedButton>
            <SegmentedButton value="italic">{t.italic}</SegmentedButton>
            <SegmentedButton value="underline">{t.underline}</SegmentedButton>
          </SegmentedButtons>
        </div>
      </div>
    </section>
  )
}
