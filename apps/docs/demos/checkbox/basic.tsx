import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Checkbox, Field, Form } from '@clencat/varlet-react'
import type { FormHandle } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  basicUsage: '基本使用',
  currentValue: '当前的值:',
  disabled: '禁用',
  readonly: '只读',
  checkboxValidate: '复选框字段校验',
  checkboxValidateMessage: '请勾选',
  validateBtn: '校验',
}

const EN = {
  basicUsage: 'Basic Usage',
  currentValue: 'Current value:',
  disabled: 'Disabled',
  readonly: 'Readonly',
  checkboxValidate: 'Checkbox Validation',
  checkboxValidateMessage: 'Please check your choices',
  validateBtn: 'Validate',
}

export default function CheckboxBasicDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [checked, setChecked] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basicUsage}</h3>
      <Checkbox checked={checked} onCheckedChange={setChecked}>
        {t.currentValue} {String(checked)}
      </Checkbox>

      <h3 className="demo-title">{t.disabled}</h3>
      <Checkbox defaultChecked={false} disabled>
        {t.currentValue} false
      </Checkbox>

      <h3 className="demo-title">{t.readonly}</h3>
      <Checkbox defaultChecked={false} readOnly>
        {t.currentValue} false
      </Checkbox>

      <h3 className="demo-title">{t.checkboxValidate}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field
          name="agreed"
          value={agreed}
          rules={(val) => (val === true ? true : t.checkboxValidateMessage)}
        >
          <Checkbox checked={agreed} onCheckedChange={setAgreed}>
            {t.currentValue} {String(agreed)}
          </Checkbox>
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
