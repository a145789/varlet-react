import { useState } from 'react'
import type { ReactNode } from 'react'
import { DatePicker } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  basic: '基本使用',
  range: '范围选择',
  month: '月份选择',
  year: '年份选择',
  limit: '日期限制（仅奇数日）',
}

const en = {
  basic: 'Basic Usage',
  range: 'Range Selection',
  month: 'Month Picker',
  year: 'Year Picker',
  limit: 'Date Limits (Odd Days)',
}

export default function DatePickerBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [date, setDate] = useState('2025-05-08')
  const [range, setRange] = useState<string[]>(['2025-05-03', '2025-05-12'])
  const [month, setMonth] = useState('2025-05')
  const [year, setYear] = useState('2025')
  const [limited, setLimited] = useState('2025-05-11')

  return (
    <section className="demo-section space-y-6">
      <div>
        <h3 className="demo-title">{t.basic}</h3>
        <DatePicker value={date} onValueChange={(next) => setDate(next as string)} />
      </div>

      <div>
        <h3 className="demo-title">{t.range}</h3>
        <DatePicker range value={range} onValueChange={(next) => setRange(next as string[])} />
      </div>

      <div>
        <h3 className="demo-title">{t.limit}</h3>
        <DatePicker
          value={limited}
          min="2025-05-05"
          max="2025-05-25"
          allowedDates={(d) => Number(d.split('-')[2]) % 2 === 1}
          onValueChange={(next) => setLimited(next as string)}
        />
      </div>

      <div>
        <h3 className="demo-title">{t.month}</h3>
        <DatePicker type="month" value={month} onValueChange={(next) => setMonth(next as string)} />
      </div>

      <div>
        <h3 className="demo-title">{t.year}</h3>
        <DatePicker type="year" value={year} onValueChange={(next) => setYear(next as string)} />
      </div>
    </section>
  )
}
