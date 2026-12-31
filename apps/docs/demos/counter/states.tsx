import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Counter, Field, Form } from '@clencat/varlet-react'
import type { FormHandle, StandardSchemaV1 } from '@clencat/varlet-react'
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

const ZH = {
  disabled: '禁用',
  readonly: '只读',
  noInput: '禁止输入与禁用按钮',
  lazyChange: '异步变更',
  validate: '字段校验',
  validateWithZod: 'Schema 校验',
  validateMessage: '请设置大于5的值',
  validateBtn: '校验',
}

const EN = {
  disabled: 'Disabled',
  readonly: 'Readonly',
  noInput: 'Disable Input & Buttons',
  lazyChange: 'Asynchronous Change',
  validate: 'Validate',
  validateWithZod: 'Schema Validation',
  validateMessage: 'Please set a value greater than 5',
  validateBtn: 'Validate',
}

export default function CounterStatesDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [lazyVal, setLazyVal] = useState<number | null>(0)
  const [ruleVal, setRuleVal] = useState<number | null>(0)
  const [schemaVal, setSchemaVal] = useState<number | null>(0)
  const t = useDemoLocale(ZH, EN)

  function handleBeforeChange(): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true)
      }, 500)
    })
  }

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.disabled}</h3>
      <Counter defaultValue={0} disabled />

      <h3 className="demo-title">{t.readonly}</h3>
      <Counter defaultValue={0} readOnly />

      <h3 className="demo-title">{t.noInput}</h3>
      <div className="demo-row flex-wrap gap-3">
        <Counter defaultValue={5} min={1} max={10} allowInput={false} />
        <Counter defaultValue={3} disableDecrement />
        <Counter defaultValue={3} disableIncrement />
      </div>

      <h3 className="demo-title">{t.lazyChange}</h3>
      <Counter value={lazyVal} onValueChange={setLazyVal} beforeChange={handleBeforeChange} />

      <h3 className="demo-title">{t.validate}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field
          name="quantity"
          value={ruleVal}
          rules={(val) => Number(val) > 5 || t.validateMessage}
        >
          <Counter value={ruleVal} onValueChange={setRuleVal} min={0} max={20} />
        </Field>
        <h3 className="demo-title">{t.validateWithZod}</h3>
        <Field name="schemaQuantity" value={schemaVal} rules={makeMinSixSchema(t.validateMessage)}>
          <Counter value={schemaVal} onValueChange={setSchemaVal} min={0} max={20} />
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
