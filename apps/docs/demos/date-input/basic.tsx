import { useState } from 'react'
import type { ReactNode } from 'react'
import { DateInput, Space } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const zh = {
  variants: '输入框变体',
  modes: '范围与多选',
  states: '状态与校验',
  standard: '标准模式',
  outlined: '描边模式',
  filled: '填充模式',
  placeholder: '请选择日期',
  range: '行程日期',
  multiple: '多个日期',
  month: '选择月份',
  error: '此项为必填',
  disabled: '禁用状态',
  hint: '点击打开日历选择器',
}

const en = {
  variants: 'Variants',
  modes: 'Range & Multiple',
  states: 'States & Validation',
  standard: 'Standard Date',
  outlined: 'Outlined Date',
  filled: 'Filled Date',
  placeholder: 'Pick a date',
  range: 'Trip Range',
  multiple: 'Multiple Dates',
  month: 'Select Month',
  error: 'This field is required',
  disabled: 'Disabled',
  hint: 'Click to open calendar',
}

export default function DateInputBasicDemo(): ReactNode {
  const t = useDemoLocale(zh, en)
  const [date, setDate] = useState('2025-05-10')
  const [range, setRange] = useState<string[]>(['2025-05-01', '2025-05-08'])
  const [multi, setMulti] = useState<string[]>(['2025-05-04', '2025-05-11'])
  const [month, setMonth] = useState('2025-05')

  return (
    <section className="demo-section space-y-6">
      <div>
        <h3 className="demo-title">{t.variants}</h3>
        <Space direction="column" size={16}>
          <DateInput
            label={t.standard}
            placeholder={t.placeholder}
            value={date}
            clearable
            hint={t.hint}
            onValueChange={(next) => setDate(next as string)}
          />
          <DateInput
            variant="outlined"
            label={t.outlined}
            placeholder={t.placeholder}
            value={date}
            clearable
            onValueChange={(next) => setDate(next as string)}
          />
          <DateInput
            variant="filled"
            size="small"
            label={t.filled}
            placeholder={t.placeholder}
            value={date}
            clearable
            onValueChange={(next) => setDate(next as string)}
          />
        </Space>
      </div>

      <div>
        <h3 className="demo-title">{t.modes}</h3>
        <Space direction="column" size={16}>
          <DateInput
            variant="outlined"
            label={t.range}
            range
            value={range}
            clearable
            onValueChange={(next) => setRange(next as string[])}
          />
          <DateInput
            variant="outlined"
            label={t.multiple}
            multiple
            value={multi}
            clearable
            onValueChange={(next) => setMulti(next as string[])}
          />
          <DateInput
            variant="filled"
            label={t.month}
            type="month"
            value={month}
            onValueChange={(next) => setMonth(next as string)}
          />
        </Space>
      </div>

      <div>
        <h3 className="demo-title">{t.states}</h3>
        <Space direction="column" size={16}>
          <DateInput variant="outlined" label={t.standard} errorMessage={t.error} required />
          <DateInput variant="outlined" label={t.disabled} defaultValue="2025-05-10" disabled />
        </Space>
      </div>
    </section>
  )
}
