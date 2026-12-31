import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Field, Form, Switch } from '@clencat/varlet-react'
import type { FormHandle, StandardSchemaV1 } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

function makeMustBeOnSchema(msg: string): StandardSchemaV1<boolean> {
  return {
    '~standard': {
      version: 1,
      vendor: 'inline-example',
      validate(value) {
        if (value === true) {
          return { value: true }
        }
        return { issues: [{ message: msg }] }
      },
    },
  }
}

const ZH = {
  disabled: '禁用',
  readonly: '只读',
  loading: '加载状态',
  validateValue: '值的校验',
  validateWithZod: 'Schema 校验',
  state: '错误！',
  validateBtn: '校验',
}

const EN = {
  disabled: 'Disabled',
  readonly: 'Readonly',
  loading: 'Loading',
  validateValue: 'Validate Value',
  validateWithZod: 'Schema Validation',
  state: 'Error!',
  validateBtn: 'Validate',
}

export default function SwitchStatesDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [ruleValue, setRuleValue] = useState(true)
  const [schemaValue, setSchemaValue] = useState(true)
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.disabled}</h3>
      <Switch defaultChecked disabled />

      <h3 className="demo-title">{t.readonly}</h3>
      <Switch defaultChecked readOnly />

      <h3 className="demo-title">{t.loading}</h3>
      <Switch defaultChecked loading />

      <h3 className="demo-title">{t.validateValue}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field name="enabled" value={ruleValue} rules={(val) => val === true || t.state}>
          <Switch checked={ruleValue} onCheckedChange={setRuleValue} />
        </Field>
        <h3 className="demo-title">{t.validateWithZod}</h3>
        <Field name="schemaEnabled" value={schemaValue} rules={makeMustBeOnSchema(t.state)}>
          <Switch checked={schemaValue} onCheckedChange={setSchemaValue} />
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
    </section>
  )
}
