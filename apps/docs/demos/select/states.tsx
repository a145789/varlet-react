import { useState } from 'react'
import type { ReactNode } from 'react'
import { Select } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SelectStatesDemo(): ReactNode {
  const [activity, setActivity] = useState<string>('eat')
  const t = useDemoLocale(
    {
      title: '校验、空状态、禁用与只读',
      activity: '值校验（必须选择“休息”）',
      activityPlaceholder: '请选择',
      eat: '吃饭',
      sleep: '睡觉',
      rest: '休息',
      mustRest: '必须选择休息',
      empty: '空选项',
      emptyPlaceholder: '暂无可选项',
      emptyText: '暂时没有可展示的内容',
      disabled: '禁用',
      readonly: '只读',
    },
    {
      title: 'Error, Empty, Disabled & ReadOnly',
      activity: 'Validation (must select Rest)',
      activityPlaceholder: 'Select an option',
      eat: 'Eat',
      sleep: 'Sleep',
      rest: 'Rest',
      mustRest: 'You must select Rest',
      empty: 'Empty Options',
      emptyPlaceholder: 'No items available',
      emptyText: 'Nothing to display yet',
      disabled: 'Disabled',
      readonly: 'ReadOnly',
    },
  )

  const sampleOptions = [
    { label: t.eat, value: 'eat' },
    { label: t.sleep, value: 'sleep' },
    { label: t.rest, value: 'rest' },
  ]

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="flex flex-col gap-4">
        <Select
          variant="outlined"
          label={t.activity}
          placeholder={t.activityPlaceholder}
          options={sampleOptions}
          value={activity}
          onValueChange={(next) => {
            if (typeof next === 'string') setActivity(next)
          }}
          errorMessage={activity !== 'rest' ? t.mustRest : undefined}
        />
        <Select
          variant="outlined"
          label={t.empty}
          placeholder={t.emptyPlaceholder}
          options={[]}
          emptyText={t.emptyText}
        />
        <Select
          variant="standard"
          label={t.disabled}
          defaultValue="eat"
          options={sampleOptions}
          disabled
        />
        <Select
          variant="outlined"
          label={t.readonly}
          defaultValue="sleep"
          options={sampleOptions}
          readOnly
        />
      </div>
    </section>
  )
}
