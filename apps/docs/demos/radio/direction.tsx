import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Button, Field, Form, Radio, RadioGroup } from 'varlet-react'
import type { FormHandle } from 'varlet-react'
import { useDemoLocale } from '../_shared/use-demo-locale'

export default function RadioDirectionDemo(): ReactNode {
  const formRef = useRef<FormHandle>(null)
  const [plan, setPlan] = useState<string | number>('pro')
  const [choice, setChoice] = useState<string | number>(1)
  const t = useDemoLocale(
    {
      horizontal: '水平排列',
      vertical: '垂直排列',
      light: '浅色',
      dark: '深色',
      system: '跟随系统',
      free: '入门版 — 免费',
      pro: '专业版 — ¥79 / 月',
      team: '团队版 — ¥249 / 月',
      currentPlan: '当前方案',
      validateTitle: '单选框组校验',
      eat: '吃饭',
      sleep: '睡觉',
      mustEat: '必须勾选吃饭',
      validateBtn: '校验',
    },
    {
      horizontal: 'Horizontal',
      vertical: 'Vertical',
      light: 'Light',
      dark: 'Dark',
      system: 'System',
      free: 'Starter — Free',
      pro: 'Pro — $12 / mo',
      team: 'Team — $39 / mo',
      currentPlan: 'Plan',
      validateTitle: 'RadioGroup Validation',
      eat: 'Eat',
      sleep: 'Sleep',
      mustEat: 'Please select Eat',
      validateBtn: 'Validate',
    },
  )

  return (
    <section className="demo-section">
      <h3 className="demo-title">{t.horizontal}</h3>
      <RadioGroup defaultValue="light" direction="horizontal">
        <Radio value="light">{t.light}</Radio>
        <Radio value="dark">{t.dark}</Radio>
        <Radio value="system">{t.system}</Radio>
      </RadioGroup>

      <h3 className="demo-title">{t.vertical}</h3>
      <RadioGroup value={plan} onValueChange={setPlan} direction="vertical">
        <Radio value="free">{t.free}</Radio>
        <Radio value="pro">{t.pro}</Radio>
        <Radio value="team">{t.team}</Radio>
      </RadioGroup>
      <p className="demo-status">
        {t.currentPlan}: {plan}
      </p>

      <h3 className="demo-title">{t.validateTitle}</h3>
      <Form ref={formRef} className="flex flex-col gap-3">
        <Field name="activity" value={choice} rules={(val) => (val === 0 ? true : t.mustEat)}>
          <RadioGroup value={choice} onValueChange={setChoice}>
            <Radio value={0}>{t.eat}</Radio>
            <Radio value={1}>{t.sleep}</Radio>
          </RadioGroup>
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
