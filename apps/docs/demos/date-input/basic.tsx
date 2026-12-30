import { useState } from 'react'
import type { ReactNode } from 'react'
import { DateInput, Icon, Space } from 'varlet-react'
import type { DateInputValue } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  standard: '标准外观',
  outlined: '外边框外观',
  filled: '填充外观',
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
  smallSize: '小尺寸',
}

const EN = {
  standard: 'Standard Variant',
  outlined: 'Outlined Variant',
  filled: 'Filled Variant',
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
  smallSize: 'Small Size',
}

const allowedDates = (date: string): boolean => Number(date.split('-')[2]) % 2 === 1

interface VariantGroupProps {
  variant: 'standard' | 'outlined' | 'filled'
  t: typeof ZH
}

function DateInputVariantGroup({ variant, t }: VariantGroupProps): ReactNode {
  const [date, setDate] = useState<DateInputValue>('2021-04-08')
  const [month, setMonth] = useState<DateInputValue>('2021-04')
  const [year, setYear] = useState<DateInputValue>('2021')
  const [clearableDate, setClearableDate] = useState<DateInputValue>('2021-04-08')
  const [iconDate, setIconDate] = useState<DateInputValue>('2021-04-08')
  const [multiple, setMultiple] = useState<DateInputValue[]>(['2021-04-08', '2021-04-12'])
  const [range, setRange] = useState<DateInputValue[]>(['2021-04-08', '2021-04-20'])
  const [monthRange, setMonthRange] = useState<DateInputValue[]>(['2021-04', '2021-09'])
  const [yearRange, setYearRange] = useState<DateInputValue[]>(['2021', '2025'])
  const [minMaxDate, setMinMaxDate] = useState<DateInputValue>('2021-04-08')
  const [allowedDate, setAllowedDate] = useState<DateInputValue>('2021-04-09')
  const [smallDate, setSmallDate] = useState<DateInputValue>('2021-04-08')

  return (
    <Space direction="column" size={16}>
      <DateInput
        variant={variant}
        placeholder={t.placeholder}
        value={date}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setDate(next)
        }}
      />
      <DateInput
        variant={variant}
        type="month"
        placeholder={t.monthPlaceholder}
        value={month}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setMonth(next)
        }}
      />
      <DateInput
        variant={variant}
        type="year"
        placeholder={t.yearPlaceholder}
        value={year}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setYear(next)
        }}
      />
      <DateInput variant={variant} placeholder={t.readonly} defaultValue="2021-04-08" readOnly />
      <DateInput variant={variant} placeholder={t.disabled} defaultValue="2021-04-08" disabled />
      <DateInput
        variant={variant}
        placeholder={t.clearable}
        clearable
        value={clearableDate}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setClearableDate(next)
        }}
      />
      <DateInput variant={variant} placeholder={t.validate} errorMessage={t.requiredMessage} />
      <DateInput
        variant={variant}
        placeholder={t.displayIcon}
        value={iconDate}
        prefix={<Icon name="calendar-month-outline" className="mr-1.5" />}
        suffix={<Icon name="heart-outline" className="ml-1.5" />}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setIconDate(next)
        }}
      />
      <DateInput
        variant={variant}
        multiple
        placeholder={t.multiplePlaceholder}
        value={multiple}
        onValueChange={(next) => {
          if (Array.isArray(next)) setMultiple(next)
        }}
      />
      <DateInput
        variant={variant}
        range
        placeholder={t.rangePlaceholder}
        value={range}
        onValueChange={(next) => {
          if (Array.isArray(next)) setRange(next)
        }}
      />
      <DateInput
        variant={variant}
        type="month"
        range
        placeholder={t.monthRangePlaceholder}
        value={monthRange}
        onValueChange={(next) => {
          if (Array.isArray(next)) setMonthRange(next)
        }}
      />
      <DateInput
        variant={variant}
        type="year"
        range
        placeholder={t.yearRangePlaceholder}
        value={yearRange}
        onValueChange={(next) => {
          if (Array.isArray(next)) setYearRange(next)
        }}
      />
      <DateInput
        variant={variant}
        min="2021-04-05"
        max="2021-04-20"
        placeholder={t.minMax}
        value={minMaxDate}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setMinMaxDate(next)
        }}
      />
      <DateInput
        variant={variant}
        allowedDates={allowedDates}
        placeholder={t.allowedDates}
        value={allowedDate}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setAllowedDate(next)
        }}
      />
      <DateInput
        variant={variant}
        size="small"
        placeholder={t.smallSize}
        value={smallDate}
        onValueChange={(next) => {
          if (!Array.isArray(next)) setSmallDate(next)
        }}
      />
    </Space>
  )
}

export default function DateInputBasicDemo(): ReactNode {
  const t = useDemoLocale(ZH, EN)

  return (
    <div className="space-y-8">
      <section className="demo-section">
        <h3 className="demo-title">{t.standard}</h3>
        <DateInputVariantGroup variant="standard" t={t} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.outlined}</h3>
        <DateInputVariantGroup variant="outlined" t={t} />
      </section>

      <section className="demo-section">
        <h3 className="demo-title">{t.filled}</h3>
        <DateInputVariantGroup variant="filled" t={t} />
      </section>
    </div>
  )
}
