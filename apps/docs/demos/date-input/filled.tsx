import { useState } from 'react'
import type { ReactNode } from 'react'
import { DateInput, Icon } from '@clencat/varlet-react'
import type { DateInputValue } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const allowedDates = (date: string): boolean => Number(date.split('-')[2]) % 2 === 1

const ZH = {
  title: '填充外观',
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
  currentValue: '当前值：',
  smallSize: '小尺寸',
  datetimeMinMax: '限制日期时间范围',
  datetimeRange: '请选择日期时间范围',
}

const EN = {
  title: 'Filled Variant',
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
  currentValue: 'Current value: ',
  smallSize: 'Small Size',
  datetimeMinMax: 'Datetime Min And Max',
  datetimeRange: 'Select datetime range',
}

export default function DateInputFilledDemo(): ReactNode {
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
  const [smallDate, setSmallDate] = useState<DateInputValue>('2021-04-08')
  const [datetimeMinMax, setDatetimeMinMax] = useState<DateInputValue>('2021-04-08 12:00:00')
  const [datetimeRange, setDatetimeRange] = useState<DateInputValue[]>([
    '2021-04-08 09:00:00',
    '2021-04-12 18:30:00',
  ])
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-6">
        <DateInput
          variant="filled"
          label={t.placeholder}
          value={date}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setDate(next)
          }}
        />
        <DateInput
          variant="filled"
          type="month"
          label={t.monthPlaceholder}
          value={month}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setMonth(next)
          }}
        />
        <DateInput
          variant="filled"
          type="year"
          label={t.yearPlaceholder}
          value={year}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setYear(next)
          }}
        />
        <DateInput variant="filled" label={t.readonly} defaultValue="2021-04-08" readOnly />
        <DateInput variant="filled" label={t.disabled} defaultValue="2021-04-08" disabled />
        <DateInput
          variant="filled"
          label={t.clearable}
          clearable
          value={clearableDate}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setClearableDate(next)
          }}
        />
        <DateInput
          variant="filled"
          label={t.validate}
          clearable
          value={validateDate}
          errorMessage={validateDate ? undefined : t.requiredMessage}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setValidateDate(next)
          }}
        />
        <DateInput
          variant="filled"
          label={t.displayIcon}
          value={iconDate}
          prefix={<Icon name="calendar-month-outline" size={20} />}
          suffix={<Icon name="heart-outline" size={20} />}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setIconDate(next)
          }}
        />
        <DateInput
          variant="filled"
          multiple
          label={t.multiplePlaceholder}
          value={multiple}
          onValueChange={(next) => {
            if (Array.isArray(next)) setMultiple(next)
          }}
        />
        <DateInput
          variant="filled"
          range
          label={t.rangePlaceholder}
          value={range}
          onValueChange={(next) => {
            if (Array.isArray(next)) setRange(next)
          }}
        />
        <DateInput
          variant="filled"
          type="month"
          range
          label={t.monthRangePlaceholder}
          value={monthRange}
          onValueChange={(next) => {
            if (Array.isArray(next)) setMonthRange(next)
          }}
        />
        <DateInput
          variant="filled"
          type="year"
          range
          label={t.yearRangePlaceholder}
          value={yearRange}
          onValueChange={(next) => {
            if (Array.isArray(next)) setYearRange(next)
          }}
        />
        <DateInput
          variant="filled"
          min="2021-04-05"
          max="2021-04-20"
          label={t.minMax}
          value={minMaxDate}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setMinMaxDate(next)
          }}
        />
        <DateInput
          variant="filled"
          allowedDates={allowedDates}
          label={t.allowedDates}
          value={allowedDate}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setAllowedDate(next)
          }}
        />
        <DateInput
          variant="filled"
          valueFormat="timestamp"
          label={t.valueFormat}
          value={timestampValue}
          hint={`${t.currentValue}${String(timestampValue)}`}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setTimestampValue(next)
          }}
        />
        <DateInput
          variant="filled"
          size="small"
          label={t.smallSize}
          value={smallDate}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setSmallDate(next)
          }}
        />
        <DateInput
          variant="filled"
          type="datetime"
          min="2021-04-08 09:30:00"
          max="2021-04-20 18:00:00"
          label={t.datetimeMinMax}
          value={datetimeMinMax}
          hint={`${t.currentValue}${String(datetimeMinMax)}`}
          onValueChange={(next) => {
            if (!Array.isArray(next)) setDatetimeMinMax(next)
          }}
        />
        <DateInput
          variant="filled"
          type="datetime"
          range
          label={t.datetimeRange}
          value={datetimeRange}
          hint={`${t.currentValue}${datetimeRange.join(' ~ ')}`}
          onValueChange={(next) => {
            if (Array.isArray(next)) setDatetimeRange(next)
          }}
        />
      </div>
    </section>
  )
}
