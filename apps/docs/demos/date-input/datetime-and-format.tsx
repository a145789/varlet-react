import { useState } from 'react'
import type { ReactNode } from 'react'
import { DateInput, Space } from 'varlet-react'
import type { DateInputValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  datetime: '日期时间',
  valueFormat: '值格式',
  datetimePlaceholder: '请选择日期时间',
  datetimeNoSecondsPlaceholder: '请选择日期时间（到分钟）',
  datetimeMinMax: '限制日期时间范围',
  timestamp: '时间戳绑定值',
  dateObject: 'Date 对象绑定值',
  currentValue: '当前值：',
}

const EN = {
  datetime: 'Date & Time',
  valueFormat: 'Value Format',
  datetimePlaceholder: 'Select datetime',
  datetimeNoSecondsPlaceholder: 'Select datetime to minute',
  datetimeMinMax: 'Datetime Min And Max',
  timestamp: 'Timestamp Value',
  dateObject: 'Date Object Value',
  currentValue: 'Current value: ',
}

export default function DateInputDatetimeAndFormatDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)
  const [datetime, setDatetime] = useState<DateInputValue>('2021-04-08 12:30:45')
  const [datetimeNoSeconds, setDatetimeNoSeconds] = useState<DateInputValue>('2021-04-08 12:30')
  const [datetimeMinMax, setDatetimeMinMax] = useState<DateInputValue>('2021-04-08 12:00:00')
  const [timestampValue, setTimestampValue] = useState<DateInputValue>(1617811200000)
  const [dateValue, setDateValue] = useState<DateInputValue>(new Date(2021, 3, 8, 0, 0, 0, 0))

  return (
    <div className="space-y-8">
      <section className="demo-section">
        <h3 className="demo-title">{t.datetime}</h3>
        <Space direction="column" size={16}>
          <DateInput
            type="datetime"
            placeholder={t.datetimePlaceholder}
            value={datetime}
            hint={`${t.currentValue}${String(datetime)}`}
            onValueChange={(next) => {
              if (!Array.isArray(next)) setDatetime(next)
            }}
          />
          <DateInput
            variant="outlined"
            type="datetime"
            useSeconds={false}
            placeholder={t.datetimeNoSecondsPlaceholder}
            value={datetimeNoSeconds}
            hint={`${t.currentValue}${String(datetimeNoSeconds)}`}
            onValueChange={(next) => {
              if (!Array.isArray(next)) setDatetimeNoSeconds(next)
            }}
          />
          <DateInput
            variant="filled"
            type="datetime"
            min="2021-04-08 09:30:00"
            max="2021-04-20 18:00:00"
            placeholder={t.datetimeMinMax}
            value={datetimeMinMax}
            hint={`${t.currentValue}${String(datetimeMinMax)}`}
            onValueChange={(next) => {
              if (!Array.isArray(next)) setDatetimeMinMax(next)
            }}
          />
        </Space>
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.valueFormat}</h3>
        <Space direction="column" size={16}>
          <DateInput
            variant="outlined"
            valueFormat="timestamp"
            placeholder={t.timestamp}
            value={timestampValue}
            hint={`${t.currentValue}${String(timestampValue)}`}
            onValueChange={(next) => {
              if (!Array.isArray(next)) setTimestampValue(next)
            }}
          />
          <DateInput
            variant="filled"
            valueFormat="date"
            placeholder={t.dateObject}
            value={dateValue}
            hint={`${t.currentValue}${dateValue instanceof Date ? dateValue.toDateString() : String(dateValue)}`}
            onValueChange={(next) => {
              if (!Array.isArray(next)) setDateValue(next)
            }}
          />
        </Space>
      </section>
    </div>
  )
}
