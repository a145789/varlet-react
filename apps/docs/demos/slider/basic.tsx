import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Field, Form, Slider } from 'varlet-react'
import type { FormHandle } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function SliderBasicDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [value, setValue] = useState<number>(36)
  const [ruleValue, setRuleValue] = useState<number>(20)
  const t = useDemoLocale(
    {
      basic: '基础用法',
      status: '当前值',
      states: '禁用与只读',
      validateTitle: '值校验（需大于 35）',
      validateError: '需要大于 35',
      validateBtn: '校验',
    },
    {
      basic: 'Basic Usage',
      status: 'Value',
      states: 'Disabled & ReadOnly',
      validateTitle: 'Validation (must be > 35)',
      validateError: 'Value must be greater than 35',
      validateBtn: 'Validate',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basic}</h3>
      <Slider
        value={value}
        onValueChange={(next) => {
          if (typeof next === 'number') setValue(next)
        }}
      />
      <p className="demo-status">
        {t.status}: {value}
      </p>

      <h3 className="demo-title">{t.states}</h3>
      <div className="flex flex-col gap-3">
        <Slider defaultValue={55} disabled />
        <Slider defaultValue={75} readOnly />
      </div>

      <h3 className="demo-title">{t.validateTitle}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field
          name="threshold"
          value={ruleValue}
          rules={(val) => Number(val) > 35 || t.validateError}
        >
          <Slider
            value={ruleValue}
            onValueChange={(next) => {
              if (typeof next === 'number') setRuleValue(next)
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
    </section>
  )
}
