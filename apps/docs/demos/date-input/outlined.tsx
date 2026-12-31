import { useState } from 'react'
import type { ReactNode } from 'react'
import { DateInput, Icon } from '@clencat/varlet-react'
import type { DateInputValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const allowedDates = (date: string): boolean => Number(date.split('-')[2]) % 2 === 1

const ZH = {
  title: '外边框外观',
  placeholder: '请选择日期',
  monthPlaceholder: '请选择月份',
  yearPlaceholder: '请选择年份',
  readonly: '只读',
  disabled: '禁用',
  clearable: '可清除',
  validate: '字段校验',
  requiredMessage: '请选择日期',
  displayIcon: '显示图标',
  multiplePlaceholder: '请选择多个日期',
  rangePlaceholder: '请选择日期范围',
  monthRangePlaceholder: '请选择月份范围',
  yearRangePlaceholder: '请选择年份范围',
  minMax: '限制日期范围',
  allowedDates: '限制可选日期',
  valueFormat: '时间戳绑定值',
  dateObject: 'Date 对象绑定值',
  currentValue: '当前值：',
  smallSize: '小尺寸',
  datetimeNoSecondsPlaceholder: '请选择日期时间（到分钟）',
}

const EN = {
  title: 'Outlined Variant',
  placeholder: 'Select date',
  monthPlaceholder: 'Select month',
  yearPlaceholder: 'Select year',
  readonly: 'Readonly',
  disabled: 'Disabled',
  clearable: 'Clearable',
  validate: 'Validate',
  requiredMessage: 'Please select date',
  displayIcon: 'Display Icon',
  multiplePlaceholder: 'Select multiple dates',
  rangePlaceholder: 'Select date range',
  monthRangePlaceholder: 'Select month range',
  yearRangePlaceholder: 'Select year range',
  minMax: 'Min And Max',
  allowedDates: 'Allowed Dates',
  valueFormat: 'Timestamp Value',
  dateObject: 'Date Object Value',
  currentValue: 'Current value: ',
  smallSize: 'Small Size',
  datetimeNoSecondsPlaceholder: 'Select datetime to minute',
}

export default function DateInputOutlinedDemo(): ReactNode {
  const [date, setDate] = useState<DateInputValue>('2021-04-08')
  const [month, setMonth] = useState<DateInputValue>('2021-04')
  const [year, setYear] = useState<DateInputValue>('2021')
  const [clearableDate, setClearableDate] = useState<DateInputValue>('2021-04-08')
  const [validateDate, setValidateDate] = useState<DateInputValue>('')
  const [iconDate, setIconDate] = useState<DateInputValue>('2021-04-08')
  const [multiple, setMultiple] = useState<DateInputValue[]>(['2021-04-08', '2021-04-12'])
  const [range, setRange] = useState<DateInputValue[]>(['2021-04-08', '2021-04-20'])
  const [monthRange, setMonthRange] = useState<DateInputValue[]>(['2021-04', '2021-09'])
  const [yearRange, setYearRange] = useState<DateInputValue[]>(['2021', '2025'])
  const [minMaxDate, setMinMaxDate] = useState<DateInputValue>('2021-04-08')
  const [allowedDate, setAllowedDate] = useState<DateInputValue>('2021-04-09')
  const [timestampValue, setTimestampValue] = useState<DateInputValue>(1617811200000)
  const [dateValue, setDateValue] = useState<DateInputValue>(new Date(2021, 3, 8, 0, 0, 0, 0))
  const [smallDate, setSmallDate] = useState<DateInputValue>('2021-04-08')
  const [datetimeNoSeconds, setDatetimeNoSeconds] = useState<DateInputValue>('2021-04-08 12:30')
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-6">
        <DateInput
          variant="outlined"
          label={t.placeholder}
          value={date}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setDate(next)
          }}
        />
        <DateInput
          variant="outlined"
          type="month"
          label={t.monthPlaceholder}
          value={month}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setMonth(next)
          }}
        />
        <DateInput
          variant="outlined"
          type="year"
          label={t.yearPlaceholder}
          value={year}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setYear(next)
          }}
        />
        <DateInput variant="outlined" label={t.readonly} defaultValue="2021-04-08" readOnly />
        <DateInput variant="outlined" label={t.disabled} defaultValue="2021-04-08" disabled />
        <DateInput
          variant="outlined"
          label={t.clearable}
          clearable
          value={clearableDate}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setClearableDate(next)
          }}
        />
        <DateInput
          variant="outlined"
          label={t.validate}
          clearable
          value={validateDate}
          errorMessage={validateDate ? undefined : t.requiredMessage}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setValidateDate(next)
          }}
        />
        <DateInput
          variant="outlined"
          label={t.displayIcon}
          value={iconDate}
          prefix={<Icon name="calendar-month-outline" size={20} />}
          suffix={<Icon name="heart-outline" size={20} />}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setIconDate(next)
          }}
        />
        <DateInput
          variant="outlined"
          multiple
          label={t.multiplePlaceholder}
          value={multiple}
          onValueChange={(next) => {
            if (Array.isArray(next)) setMultiple(next)
          }}
        />
        <DateInput
          variant="outlined"
          range
          label={t.rangePlaceholder}
          value={range}
          onValueChange={(next) => {
            if (Array.isArray(next)) setRange(next)
          }}
        />
        <DateInput
          variant="outlined"
          type="month"
          range
          label={t.monthRangePlaceholder}
          value={monthRange}
          onValueChange={(next) => {
            if (Array.isArray(next)) setMonthRange(next)
          }}
        />
        <DateInput
          variant="outlined"
          type="year"
          range
          label={t.yearRangePlaceholder}
          value={yearRange}
          onValueChange={(next) => {
            if (Array.isArray(next)) setYearRange(next)
          }}
        />
        <DateInput
          variant="outlined"
          min="2021-04-05"
          max="2021-04-20"
          label={t.minMax}
          value={minMaxDate}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setMinMaxDate(next)
          }}
        />
        <DateInput
          variant="outlined"
          allowedDates={allowedDates}
          label={t.allowedDates}
          value={allowedDate}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setAllowedDate(next)
          }}
        />
        <DateInput
          variant="outlined"
          valueFormat="timestamp"
          label={t.valueFormat}
          value={timestampValue}
          hint={`${t.currentValue}${String(timestampValue)}`}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setTimestampValue(next)
          }}
        />
        <DateInput
          variant="outlined"
          valueFormat="date"
          label={t.dateObject}
          value={dateValue}
          hint={`${t.currentValue}${dateValue instanceof Date ? dateValue.toDateString() : String(dateValue)}`}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setDateValue(next)
          }}
        />
        <DateInput
          variant="outlined"
          size="small"
          label={t.smallSize}
          value={smallDate}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setSmallDate(next)
          }}
        />
        <DateInput
          variant="outlined"
          type="datetime"
          useSeconds={false}
          label={t.datetimeNoSecondsPlaceholder}
          value={datetimeNoSeconds}
          hint={`${t.currentValue}${String(datetimeNoSeconds)}`}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setDatetimeNoSeconds(next)
          }}
        />
      </div>
    </section>
  )
}
