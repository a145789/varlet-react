import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Field, Form, Switch } from 'varlet-react'
import type { FormHandle, StandardSchemaV1 } from 'varlet-react'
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

export default function SwitchStatesDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [ruleValue, setRuleValue] = useState(false)
  const [schemaValue, setSchemaValue] = useState(true)
  const t = useDemoLocale(
    {
      title: '加载、禁用与只读',
      loading: '加载中',
      disabled: '禁用',
      disabledOff: '禁用关闭',
      readonly: '只读',
      errorTitle: '错误状态（errorMessage）',
      validateTitle: '值校验（必须开启）',
      schemaTitle: 'Standard Schema 校验（~standard）',
      validateError: '需要打开开关',
      validateBtn: '校验',
    },
    {
      title: 'Loading, Disabled & ReadOnly',
      loading: 'Loading',
      disabled: 'Disabled',
      disabledOff: 'Disabled Off',
      readonly: 'ReadOnly',
      errorTitle: 'Error State (errorMessage)',
      validateTitle: 'Validation (must be ON)',
      schemaTitle: 'Standard Schema Validation (~standard)',
      validateError: 'Switch must be turned on',
      validateBtn: 'Validate',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <div className="demo-row gap-4">
        <div className="flex flex-col items-center gap-1">
          <Switch defaultChecked loading />
          <span className="text-xs text-on-surface-variant">{t.loading}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Switch defaultChecked disabled />
          <span className="text-xs text-on-surface-variant">{t.disabled}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Switch defaultChecked={false} disabled />
          <span className="text-xs text-on-surface-variant">{t.disabledOff}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Switch defaultChecked readOnly />
          <span className="text-xs text-on-surface-variant">{t.readonly}</span>
        </div>
      </div>

      <h3 className="demo-title">{t.errorTitle}</h3>
      <Switch
        checked={ruleValue}
        onCheckedChange={setRuleValue}
        errorMessage={!ruleValue ? t.validateError : undefined}
      />

      <h3 className="demo-title">{t.validateTitle}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field name="enabled" value={ruleValue} rules={(val) => val === true || t.validateError}>
          <Switch checked={ruleValue} onCheckedChange={setRuleValue} />
        </Field>
        <h3 className="demo-title">{t.schemaTitle}</h3>
        <Field name="schemaEnabled" value={schemaValue} rules={makeMustBeOnSchema(t.validateError)}>
          <Switch checked={schemaValue} onCheckedChange={setSchemaValue} />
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
    </section>
  )
}
