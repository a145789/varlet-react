import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Field, Form, Radio, RadioGroup } from '@clencat/varlet-react'
import type { FormHandle } from '@clencat/varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

const ZH = {
  horizontal: '水平布局',
  vertical: '垂直布局',
  currentValue: '当前的值:',
  validateTitle: '单选框组字段校验',
  eat: '吃饭',
  sleep: '睡觉',
  mustEat: '必须选择吃饭',
  validateBtn: '校验',
}

const EN = {
  horizontal: 'Horizontal Direction',
  vertical: 'Vertical Direction',
  currentValue: 'Current value:',
  validateTitle: 'RadioGroup Validate',
  eat: 'Eat',
  sleep: 'Sleep',
  mustEat: 'Please check eat',
  validateBtn: 'Validate',
}

export default function RadioDirectionDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [verticalVal, setVerticalVal] = useState<string | number>(0)
  const [choice, setChoice] = useState<string | number>(1)
  const t = useDemoLocale(ZH, EN)

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.horizontal}</h3>
      <RadioGroup defaultValue={0} direction="horizontal">
        <Radio value={0}>{t.eat}</Radio>
        <Radio value={1}>{t.sleep}</Radio>
      </RadioGroup>

      <h3 className="demo-title">{t.vertical}</h3>
      <RadioGroup value={verticalVal} onValueChange={setVerticalVal} direction="vertical">
        <Radio value={0}>{t.eat}</Radio>
        <Radio value={1}>{t.sleep}</Radio>
      </RadioGroup>
      <div className="text-sm text-on-surface-variant">
        {t.currentValue} {verticalVal}
      </div>

      <h3 className="demo-title">{t.validateTitle}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field name="activity" value={choice} rules={(val) => (val === 0 ? true : t.mustEat)}>
          <RadioGroup value={choice} onValueChange={setChoice}>
            <Radio value={0}>{t.eat}</Radio>
            <Radio value={1}>{t.sleep}</Radio>
          </RadioGroup>
        </Field>
        <div className="text-sm text-on-surface-variant">
          {t.currentValue} {choice}
        </div>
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
