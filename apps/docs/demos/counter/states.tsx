import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Counter, Field, Form } from 'varlet-react'
import type { FormHandle } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function CounterStatesDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [ruleVal, setRuleVal] = useState<number | null>(2)
  const t = useDemoLocale(
    {
      states: '禁用与只读',
      noInput: '禁止直接输入与单独禁用按钮',
      validateTitle: '值校验（需大于 5）',
      validateError: '请设置大于 5 的值',
      validateBtn: '校验',
    },
    {
      states: 'Disabled & ReadOnly',
      noInput: 'Disable Input & Individual Buttons',
      validateTitle: 'Validation (must be > 5)',
      validateError: 'Value must be greater than 5',
      validateBtn: 'Validate',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.states}</h3>
      <div className="demo-row gap-4">
        <Counter defaultValue={3} disabled />
        <Counter defaultValue={4} readOnly />
      </div>

      <h3 className="demo-title">{t.noInput}</h3>
      <div className="demo-row gap-4">
        <Counter defaultValue={5} min={1} max={10} allowInput={false} />
        <Counter defaultValue={3} disableDecrement />
        <Counter defaultValue={3} disableIncrement />
      </div>

      <h3 className="demo-title">{t.validateTitle}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field name="quantity" value={ruleVal} rules={(val) => Number(val) > 5 || t.validateError}>
          <Counter value={ruleVal} onValueChange={setRuleVal} min={0} max={20} />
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
