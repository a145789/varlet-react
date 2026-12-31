import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Field, Form, Slider } from '@clencat/varlet-react'
import type { FormHandle } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  disable: '禁用',
  readonly: '只读',
  validateValue: '值的校验',
  errMsg: '错误信息',
  validateBtn: '校验',
}

const EN = {
  basicUsage: 'Basic Usage',
  disable: 'Disable',
  readonly: 'Readonly',
  validateValue: 'Validate Value',
  errMsg: 'Value must be greater than 35',
  validateBtn: 'Validate',
}

export default function SliderBasicDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [value, setValue] = useState<number>(36)
  const [ruleValue, setRuleValue] = useState<number>(20)
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basicUsage}</h3>
      <Slider
        value={value}
        onValueChange={(next) => {
          if (typeof next === 'number') setValue(next)
        }}
      />

      <h3 className="demo-title">{t.disable}</h3>
      <Slider defaultValue={40} disabled />

      <h3 className="demo-title">{t.readonly}</h3>
      <Slider defaultValue={40} readOnly />

      <h3 className="demo-title">{t.validateValue}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field name="threshold" value={ruleValue} rules={(val) => Number(val) > 35 || t.errMsg}>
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
