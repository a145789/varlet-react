import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Counter, Field, Form } from 'varlet-react'
import type { FormHandle, StandardSchemaV1 } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

function makeMinSixSchema(msg: string): StandardSchemaV1<number> {
  return {
    '~standard': {
      version: 1,
      vendor: 'inline-example',
      validate(value) {
        if (typeof value === 'number' && value >= 6) {
          return { value }
        }
        return { issues: [{ message: msg }] }
      },
    },
  }
}

export default function CounterStatesDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [lazyVal, setLazyVal] = useState<number | null>(0)
  const [ruleVal, setRuleVal] = useState<number | null>(0)
  const [schemaVal, setSchemaVal] = useState<number | null>(0)
  const t = useDemoLocale(
    {
      states: '禁用与只读',
      noInput: '禁止直接输入与单独禁用按钮',
      lazyTitle: '异步变更（beforeChange）',
      lazyHint: '模拟 500ms 异步确认',
      validateTitle: '值校验（需大于 5）',
      schemaTitle: 'Standard Schema 校验（~standard）',
      validateError: '请设置大于 5 的值',
      validateBtn: '校验',
    },
    {
      states: 'Disabled & ReadOnly',
      noInput: 'Disable Input & Individual Buttons',
      lazyTitle: 'Lazy Change (beforeChange)',
      lazyHint: 'Simulates a 500ms async confirmation',
      validateTitle: 'Validation (must be > 5)',
      schemaTitle: 'Standard Schema Validation (~standard)',
      validateError: 'Value must be greater than 5',
      validateBtn: 'Validate',
    },
  )

  function handleBeforeChange(): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true)
      }, 500)
    })
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.states}</h3>
      <div className="demo-row gap-3">
        <Counter defaultValue={3} disabled />
        <Counter defaultValue={4} readOnly />
      </div>

      <h3 className="demo-title">{t.noInput}</h3>
      <div className="demo-row flex-wrap gap-3">
        <Counter defaultValue={5} min={1} max={10} allowInput={false} />
        <Counter defaultValue={3} disableDecrement />
        <Counter defaultValue={3} disableIncrement />
      </div>

      <h3 className="demo-title">{t.lazyTitle}</h3>
      <div className="demo-row gap-3">
        <Counter value={lazyVal} onValueChange={setLazyVal} beforeChange={handleBeforeChange} />
        <span className="text-xs text-on-surface-variant">{t.lazyHint}</span>
      </div>

      <h3 className="demo-title">{t.validateTitle}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field name="quantity" value={ruleVal} rules={(val) => Number(val) > 5 || t.validateError}>
          <Counter
            value={ruleVal}
            onValueChange={setRuleVal}
            min={0}
            max={20}
            errorMessage={ruleVal !== null && ruleVal <= 5 ? t.validateError : undefined}
          />
        </Field>
        <h3 className="demo-title">{t.schemaTitle}</h3>
        <Field name="schemaQuantity" value={schemaVal} rules={makeMinSixSchema(t.validateError)}>
          <Counter value={schemaVal} onValueChange={setSchemaVal} min={0} max={20} />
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
