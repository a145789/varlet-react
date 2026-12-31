import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Checkbox, CheckboxGroup, Divider, Field, Form } from '@clencat/varlet-react'
import type { FormHandle } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ALL_KEYS = ['0', '1']

const ZH = {
  checkboxGroup: '复选框组',
  eat: '吃饭',
  sleep: '睡觉',
  checkAll: '全选',
  inverseAll: '反选',
  currentValue: '当前的值:',
  vertical: '垂直布局',
  validate: '复选框组字段校验',
  validateMessage: '请全选',
  validateBtn: '校验',
}

const EN = {
  checkboxGroup: 'CheckboxGroup',
  eat: 'Eat',
  sleep: 'Sleep',
  checkAll: 'Check All',
  inverseAll: 'Inverse All',
  currentValue: 'Current value:',
  vertical: 'Vertical Direction',
  validate: 'CheckboxGroup Validate',
  validateMessage: 'Please check all',
  validateBtn: 'Validate',
}

export default function CheckboxGroupDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [value, setValue] = useState<string[]>([])
  const [verticalVal, setVerticalVal] = useState<string[]>([])
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.checkboxGroup}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field
          name="group"
          value={value}
          rules={(val) => (Array.isArray(val) && val.length === 2 ? true : t.validateMessage)}
        >
          <CheckboxGroup value={value} onValueChange={setValue}>
            <Checkbox value="0">{t.eat}</Checkbox>
            <Checkbox value="1">{t.sleep}</Checkbox>
          </CheckboxGroup>
        </Field>
        <div className="text-sm text-on-surface-variant">
          {t.currentValue} [{value.join(', ')}]
        </div>
        <Divider />
        <div className="demo-row">
          <Button type="button" color="primary" size="small" onClick={() => setValue(ALL_KEYS)}>
            {t.checkAll}
          </Button>
          <Button
            type="button"
            color="primary"
            size="small"
            onClick={() => setValue((prev) => ALL_KEYS.filter((item) => !prev.includes(item)))}
          >
            {t.inverseAll}
          </Button>
          <Button
            type="button"
            variant="outlined"
            size="small"
            onClick={() => {
              void formRef.current?.validate()
            }}
          >
            {t.validateBtn}
          </Button>
        </div>
      </Form>

      <h3 className="demo-title">{t.vertical}</h3>
      <CheckboxGroup value={verticalVal} onValueChange={setVerticalVal} direction="vertical">
        <Checkbox value="0">{t.eat}</Checkbox>
        <Checkbox value="1">{t.sleep}</Checkbox>
      </CheckboxGroup>
      <div className="text-sm text-on-surface-variant">
        {t.currentValue} [{verticalVal.join(', ')}]
      </div>
    </section>
  )
}
