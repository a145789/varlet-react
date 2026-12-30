import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Field, Form, Select } from 'varlet-react'
import type { FormHandle, StandardSchemaV1 } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

function makeMultiMinTwoSchema(msg: string): StandardSchemaV1<string[]> {
  return {
    '~standard': {
      version: 1,
      vendor: 'inline-example',
      validate(value) {
        if (Array.isArray(value) && value.length >= 2) {
          return { value: value as string[] }
        }
        return { issues: [{ message: msg }] }
      },
    },
  }
}

export default function SelectStatesDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [activity, setActivity] = useState<string>('eat')
  const [schemaList, setSchemaList] = useState<string[]>(['eat'])
  const t = useDemoLocale(
    {
      title: '校验、空状态、禁用与只读',
      activity: '值校验（必须选择“休息”）',
      schemaLabel: 'Standard Schema 多选校验（至少 2 项）',
      placeholder: '请选择',
      eat: '吃饭',
      sleep: '睡觉',
      rest: '休息',
      coding: '写代码',
      mustRest: '必须选择休息',
      mustTwo: '至少选择两项',
      validateBtn: '校验',
      empty: '空选项',
      emptyPlaceholder: '暂无可选项',
      emptyText: '暂时没有可展示的内容',
      disabled: '禁用',
      readonly: '只读',
    },
    {
      title: 'Validation, Empty, Disabled & ReadOnly',
      activity: 'Validation (must select Rest)',
      schemaLabel: 'Standard Schema Multi-Select (min 2)',
      placeholder: 'Select an option',
      eat: 'Eat',
      sleep: 'Sleep',
      rest: 'Rest',
      coding: 'Coding',
      mustRest: 'You must select Rest',
      mustTwo: 'Select at least 2 items',
      validateBtn: 'Validate',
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
    { label: t.coding, value: 'coding' },
  ]

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Form ref={formRef} className="flex flex-col gap-4">
        <Field name="activity" value={activity} rules={(val) => val === 'rest' || t.mustRest}>
          <Select
            variant="outlined"
            label={t.activity}
            placeholder={t.placeholder}
            options={sampleOptions}
            value={activity}
            onValueChange={(next) => {
              if (typeof next === 'string') setActivity(next)
            }}
            errorMessage={activity !== 'rest' ? t.mustRest : undefined}
          />
        </Field>
        <Field name="schemaList" value={schemaList} rules={makeMultiMinTwoSchema(t.mustTwo)}>
          <Select
            variant="outlined"
            multiple
            chip
            label={t.schemaLabel}
            placeholder={t.placeholder}
            options={sampleOptions}
            value={schemaList}
            onValueChange={(next) => {
              if (Array.isArray(next)) setSchemaList(next)
            }}
          />
        </Field>
        <div className="demo-row">
          <Button
            type="button"
            variant="tonal"
            size="small"
            onClick={() => {
              void formRef.current?.validate()
            }}
          >
            {t.validateBtn}
          </Button>
        </div>
      </Form>

      <div className="mt-4 flex flex-col gap-4">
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
