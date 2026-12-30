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

const ZH = {
  title: '校验、禁用与只读',
  validate: '单选值校验',
  multipleValidate: '多选值校验',
  eat: '吃饭',
  sleep: '睡觉',
  rest: '摸鱼',
  coding: '写代码',
  mustSelectRest: '您一定得选择摸鱼',
  mustSelectMoreThan: '您至少选择两个选项',
  validateBtn: '校验',
  disabled: '禁用',
  readonly: '只读',
}

const EN = {
  title: 'Validate, Disabled & Readonly',
  validate: 'Validate',
  multipleValidate: 'Multiple Validate',
  eat: 'Eat',
  sleep: 'Sleep',
  rest: 'Rest',
  coding: 'Coding',
  mustSelectRest: 'You must choose to rest',
  mustSelectMoreThan: 'You select at least two options',
  validateBtn: 'Validate',
  disabled: 'Disabled',
  readonly: 'Readonly',
}

export default function SelectStatesDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [activity, setActivity] = useState<string>('')
  const [schemaList, setSchemaList] = useState<string[]>([])
  const t = useDemoLocale(ZH, EN)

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
        <Field name="activity" value={activity} rules={(val) => val === 'rest' || t.mustSelectRest}>
          <Select
            variant="outlined"
            placeholder={t.validate}
            options={sampleOptions}
            value={activity}
            onValueChange={(next) => {
              if (typeof next === 'string') setActivity(next)
            }}
          />
        </Field>
        <Field
          name="schemaList"
          value={schemaList}
          rules={makeMultiMinTwoSchema(t.mustSelectMoreThan)}
        >
          <Select
            variant="outlined"
            multiple
            chip
            placeholder={t.multipleValidate}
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
            color="primary"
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
        <Select variant="standard" placeholder={t.disabled} options={sampleOptions} disabled />
        <Select variant="outlined" placeholder={t.readonly} options={sampleOptions} readOnly />
      </div>
    </section>
  )
}
