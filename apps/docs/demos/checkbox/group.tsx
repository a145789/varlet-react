import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Checkbox, CheckboxGroup, Divider, Field, Form } from 'varlet-react'
import type { FormHandle } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ALL_KEYS = ['react', 'base-ui', 'tailwind']

export default function CheckboxGroupDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [value, setValue] = useState<string[]>(['react', 'tailwind'])
  const t = useDemoLocale(
    {
      title: '复选框组（全选 / 反选与校验）',
      checkAll: '全选',
      inverseAll: '反选',
      validate: '校验（需全选 3 项）',
      mustAll: '请勾选全部选项',
      status: '当前值',
    },
    {
      title: 'Checkbox Group (Check All / Inverse & Validation)',
      checkAll: 'Check All',
      inverseAll: 'Inverse All',
      validate: 'Validate (need all 3)',
      mustAll: 'Please select all 3 options',
      status: 'Value',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.title}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field
          name="stack"
          value={value}
          rules={(val) => (Array.isArray(val) && val.length === ALL_KEYS.length ? true : t.mustAll)}
        >
          <CheckboxGroup value={value} onValueChange={setValue} direction="vertical">
            <Checkbox value="react" color="primary">
              React 19
            </Checkbox>
            <Checkbox value="base-ui" color="info">
              Base UI
            </Checkbox>
            <Checkbox value="tailwind" color="success">
              Tailwind CSS v4
            </Checkbox>
          </CheckboxGroup>
        </Field>
        <p className="demo-status">
          {t.status}: [{value.join(', ')}]
        </p>
        <Divider />
        <div className="demo-row">
          <Button type="button" size="small" color="primary" onClick={() => setValue(ALL_KEYS)}>
            {t.checkAll}
          </Button>
          <Button
            type="button"
            size="small"
            variant="tonal"
            onClick={() => setValue((prev) => ALL_KEYS.filter((item) => !prev.includes(item)))}
          >
            {t.inverseAll}
          </Button>
          <Button
            type="button"
            size="small"
            variant="outlined"
            onClick={() => {
              void formRef.current?.validate()
            }}
          >
            {t.validate}
          </Button>
        </div>
      </Form>
    </section>
  )
}
