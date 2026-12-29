import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Checkbox, Field, Form } from 'varlet-react'
import type { FormHandle } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function CheckboxBasicDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [checked, setChecked] = useState(true)
  const [agreed, setAgreed] = useState(false)
  const t = useDemoLocale(
    {
      basic: '基础用法、禁用与只读',
      accept: '同意条款',
      disabled: '禁用',
      readonly: '只读',
      status: '当前值',
      validateTitle: '单选值校验',
      mustAgree: '请先勾选同意协议',
      validateBtn: '校验',
    },
    {
      basic: 'Basic, Disabled & ReadOnly',
      accept: 'Accept terms',
      disabled: 'Disabled',
      readonly: 'ReadOnly',
      status: 'Checked',
      validateTitle: 'Checkbox Validation',
      mustAgree: 'Please agree to continue',
      validateBtn: 'Validate',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.basic}</h3>
      <div className="demo-row gap-5">
        <Checkbox checked={checked} onCheckedChange={setChecked}>
          {t.accept}
        </Checkbox>
        <Checkbox defaultChecked disabled>
          {t.disabled}
        </Checkbox>
        <Checkbox defaultChecked readOnly>
          {t.readonly}
        </Checkbox>
      </div>
      <p className="demo-status">
        {t.status}: {checked ? 'true' : 'false'}
      </p>

      <h3 className="demo-title">{t.validateTitle}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field name="agreed" value={agreed} rules={(val) => (val === true ? true : t.mustAgree)}>
          <Checkbox checked={agreed} onCheckedChange={setAgreed}>
            {t.accept}
          </Checkbox>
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
