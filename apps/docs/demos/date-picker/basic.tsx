import { useState } from 'react'
import type { ReactNode } from 'react'
import { Button, DatePicker } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  multiple: '多选',
  range: '选择范围',
  monthRange: '月份范围',
  yearRange: '年份范围',
  dateLimit: '日期限制',
  hideTitle: '隐藏标题',
  actionsSlot: '操作插槽',
  resetPreview: '重置',
  monthPicker: '月份选择器',
  yearPicker: '年份选择器',
}

const EN = {
  basicUsage: 'Basic Usage',
  multiple: 'Multiple',
  range: 'Range',
  monthRange: 'Month Range',
  yearRange: 'Year Range',
  dateLimit: 'Date Limit',
  hideTitle: 'Hide Title',
  actionsSlot: 'Actions Slot',
  resetPreview: 'Reset',
  monthPicker: 'Month Picker',
  yearPicker: 'Year Picker',
}

export default function DatePickerBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [date, setDate] = useState('2021-04-08')
  const [multipleDates, setMultipleDates] = useState<string[]>([])
  const [range, setRange] = useState<string[]>(['2021-02-01', '2021-02-15'])
  const [monthRange, setMonthRange] = useState<string[]>(['2021-02', '2021-05'])
  const [yearRange, setYearRange] = useState<string[]>(['2021', '2025'])
  const [limited, setLimited] = useState('2020-11-11')
  const [noTitle, setNoTitle] = useState('2021-04-08')
  const [withActions, setWithActions] = useState('2021-04-08')
  const [month, setMonth] = useState('2021-04')
  const [year, setYear] = useState('2021')

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basicUsage}</h3>
      <DatePicker value={date} onValueChange={(next) => setDate(next as string)} />

      <h3 className="demo-title">{t.multiple}</h3>
      <DatePicker
        type="date"
        multiple
        value={multipleDates}
        onValueChange={(next) => setMultipleDates(next as string[])}
      />

      <h3 className="demo-title">{t.range}</h3>
      <DatePicker
        type="date"
        range
        value={range}
        onValueChange={(next) => setRange(next as string[])}
      />

      <h3 className="demo-title">{t.monthRange}</h3>
      <DatePicker
        type="month"
        range
        value={monthRange}
        onValueChange={(next) => setMonthRange(next as string[])}
      />

      <h3 className="demo-title">{t.yearRange}</h3>
      <DatePicker
        type="year"
        range
        value={yearRange}
        onValueChange={(next) => setYearRange(next as string[])}
      />

      <h3 className="demo-title">{t.dateLimit}</h3>
      <DatePicker
        value={limited}
        min="2020-10-15"
        max="2021-01-15"
        allowedDates={(d) => parseInt(d.split('-')[2] ?? '0', 10) % 2 === 1}
        onValueChange={(next) => setLimited(next as string)}
      />

      <h3 className="demo-title">{t.hideTitle}</h3>
      <DatePicker
        value={noTitle}
        showTitle={false}
        onValueChange={(next) => setNoTitle(next as string)}
      />

      <h3 className="demo-title">{t.actionsSlot}</h3>
      <DatePicker
        value={withActions}
        onValueChange={(next) => setWithActions(next as string)}
        actions={
          <Button variant="tonal" color="primary" onClick={() => setWithActions('2021-04-08')}>
            {t.resetPreview}
          </Button>
        }
      />

      <h3 className="demo-title">{t.monthPicker}</h3>
      <DatePicker type="month" value={month} onValueChange={(next) => setMonth(next as string)} />

      <h3 className="demo-title">{t.yearPicker}</h3>
      <DatePicker type="year" value={year} onValueChange={(next) => setYear(next as string)} />
    </section>
  )
}
