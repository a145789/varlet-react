import { useState } from 'react'
import type { ReactNode } from 'react'
import { SegmentedButton, SegmentedButtons } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  multipleSelection: '多选',
  disableCheckmark: '取消勾选图标',
  disabled: '禁用状态',
  day: '天',
  week: '周',
  month: '月',
}

const EN = {
  basicUsage: 'Basic Usage',
  multipleSelection: 'Multiple Selection',
  disableCheckmark: 'Disable Checkmark',
  disabled: 'Disabled',
  day: 'Day',
  week: 'Week',
  month: 'Month',
}

export default function SegmentedButtonsBasicDemo(): ReactNode {
  const [view, setView] = useState<string>('day')
  const [multi, setMulti] = useState<string[]>(['day'])
  const [noCheck, setNoCheck] = useState<string>('day')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basicUsage}</h3>
      <SegmentedButtons
        value={view}
        onValueChange={(val) => setView(String(val))}
        aria-label={t.basicUsage}
      >
        <SegmentedButton value="day">{t.day}</SegmentedButton>
        <SegmentedButton value="week">{t.week}</SegmentedButton>
        <SegmentedButton value="month">{t.month}</SegmentedButton>
      </SegmentedButtons>

      <h3 className="demo-title">{t.multipleSelection}</h3>
      <SegmentedButtons
        multiple
        value={multi}
        onValueChange={(val) => setMulti(Array.isArray(val) ? val : [val])}
        aria-label={t.multipleSelection}
      >
        <SegmentedButton value="day">{t.day}</SegmentedButton>
        <SegmentedButton value="week">{t.week}</SegmentedButton>
        <SegmentedButton value="month">{t.month}</SegmentedButton>
      </SegmentedButtons>

      <h3 className="demo-title">{t.disableCheckmark}</h3>
      <SegmentedButtons
        value={noCheck}
        showCheckIcon={false}
        onValueChange={(val) => setNoCheck(String(val))}
        aria-label={t.disableCheckmark}
      >
        <SegmentedButton value="day">{t.day}</SegmentedButton>
        <SegmentedButton value="week">{t.week}</SegmentedButton>
        <SegmentedButton value="month">{t.month}</SegmentedButton>
      </SegmentedButtons>

      <h3 className="demo-title">{t.disabled}</h3>
      <SegmentedButtons defaultValue="day" disabled aria-label={t.disabled}>
        <SegmentedButton value="day">{t.day}</SegmentedButton>
        <SegmentedButton value="week">{t.week}</SegmentedButton>
        <SegmentedButton value="month">{t.month}</SegmentedButton>
      </SegmentedButtons>
    </section>
  )
}
