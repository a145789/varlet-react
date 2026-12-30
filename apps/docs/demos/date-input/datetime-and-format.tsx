import { useState } from 'react'
import type { ReactNode } from 'react'
import { DateInput, Space } from 'varlet-react'
import type { DateInputValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  types: '年份与日期时间（type）',
  year: '选择年份（year）',
  datetime: '日期时间（datetime）',
  datetimeNoSec: '不含秒（useSeconds=false）',
  format: '值格式（valueFormat）',
  timestamp: '时间戳格式（timestamp）',
  dateObj: 'Date 对象格式（date）',
  current: '当前值：',
}

const en = {
  types: 'Year & DateTime Types',
  year: 'Select Year (type="year")',
  datetime: 'Date & Time (type="datetime")',
  datetimeNoSec: 'Without Seconds (useSeconds=false)',
  format: 'Output Value Format (valueFormat)',
  timestamp: 'Timestamp (valueFormat="timestamp")',
  dateObj: 'Date Object (valueFormat="date")',
  current: 'Value: ',
}

export default function DateInputDatetimeAndFormatDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [year, setYear] = useState<DateInputValue>('2025')
  const [datetime, setDatetime] = useState<DateInputValue>('2025-05-10 14:30:00')
  const [datetimeNoSec, setDatetimeNoSec] = useState<DateInputValue>('2025-05-10 09:15')
  const [tsValue, setTsValue] = useState<DateInputValue>(
    new Date(2025, 4, 10, 0, 0, 0, 0).getTime(),
  )
  const [dateValue, setDateValue] = useState<DateInputValue>(new Date(2025, 4, 12, 0, 0, 0, 0))

  return (
    <section className="demo-section space-y-6">
      <div>
        <h3 className="demo-title">{t.types}</h3>
        <Space direction="column" size={16}>
          <DateInput
            variant="outlined"
            type="year"
            label={t.year}
            value={year}
            onValueChange={(next) => {
              if (!Array.isArray(next)) setYear(next)
            }}
          />
          <DateInput
            variant="outlined"
            type="datetime"
            label={t.datetime}
            value={datetime}
            clearable
            onValueChange={(next) => {
              if (!Array.isArray(next)) setDatetime(next)
            }}
          />
          <DateInput
            variant="filled"
            type="datetime"
            useSeconds={false}
            label={t.datetimeNoSec}
            value={datetimeNoSec}
            onValueChange={(next) => {
              if (!Array.isArray(next)) setDatetimeNoSec(next)
            }}
          />
        </Space>
      </div>

      <div>
        <h3 className="demo-title">{t.format}</h3>
        <Space direction="column" size={16}>
          <DateInput
            variant="outlined"
            valueFormat="timestamp"
            label={t.timestamp}
            value={tsValue}
            hint={`${t.current}${String(tsValue)}`}
            onValueChange={(next) => {
              if (!Array.isArray(next)) setTsValue(next)
            }}
          />
          <DateInput
            variant="outlined"
            valueFormat="date"
            label={t.dateObj}
            value={dateValue}
            hint={`${t.current}${dateValue instanceof Date ? dateValue.toDateString() : String(dateValue)}`}
            onValueChange={(next) => {
              if (!Array.isArray(next)) setDateValue(next)
            }}
          />
        </Space>
      </div>
    </section>
  )
}
